/* ============================================================
   CyberPath — room.js
   Answer checking (SHA-256, Web Crypto + JS fallback), staged
   hints, per-room progress in localStorage, completion badge,
   copy-to-clipboard. Answers never appear in the source: only
   their SHA-256 hash lives in data-answer.
   ============================================================ */
(function (global) {
  "use strict";

  var STORE_KEY = "cyberpath:v1:progress";

  /* ---- Progress store (shared shape with main.js) ---------- */
  var Progress = {
    read: function () {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { rooms: {} }; }
      catch (e) { return { rooms: {} }; }
    },
    write: function (data) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) {}
    },
    markSolved: function (roomId, qId, total) {
      var d = this.read();
      var r = d.rooms[roomId] || { solved: [], total: total, done: false };
      r.total = total;
      if (r.solved.indexOf(qId) === -1) r.solved.push(qId);
      r.done = r.solved.length >= total;
      d.rooms[roomId] = r;
      this.write(d);
      return r;
    },
    room: function (roomId) { return this.read().rooms[roomId] || null; }
  };
  global.CyberProgress = Progress;

  /* ---- SHA-256 (uses Web Crypto, falls back to pure JS) ---- */
  function sha256Hex(str) {
    if (global.crypto && global.crypto.subtle && global.isSecureContext) {
      var bytes = new TextEncoder().encode(str);
      return global.crypto.subtle.digest("SHA-256", bytes).then(function (buf) {
        var arr = Array.prototype.slice.call(new Uint8Array(buf));
        return arr.map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      });
    }
    return Promise.resolve(sha256Fallback(str));
  }

  // Compact pure-JS SHA-256 (used only when Web Crypto is absent).
  function sha256Fallback(ascii) {
    function rotr(n, x) { return (x >>> n) | (x << (32 - n)); }
    var mathPow = Math.pow, maxWord = mathPow(2, 32), result = "";
    var words = [], asciiBitLength = ascii.length * 8;
    var hash = sha256Fallback.h = sha256Fallback.h || [];
    var k = sha256Fallback.k = sha256Fallback.k || [];
    var primeCounter = k.length, isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii = unescape(encodeURIComponent(ascii));
    asciiBitLength = ascii.length * 8;
    ascii += "\x80";
    while (ascii.length % 64 - 56) ascii += "\x00";
    for (i = 0; i < ascii.length; i++) {
      var j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 = hash[7] + (rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rotr(7, w15) ^ rotr(18, w15) ^ (w15 >>> 3)) + w[i - 7] + (rotr(17, w2) ^ rotr(19, w2) ^ (w2 >>> 10))) | 0);
        var temp2 = (rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++)
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? 0 : "") + b.toString(16);
      }
    return result;
  }

  /* ---- Icons ---- */
  var ICON_CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.5"/></svg>';
  var ICON_COPY = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1"/><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/></svg>';

  /* ---- Toast ---- */
  function toast(msg) {
    var stack = document.querySelector(".toast-stack");
    if (!stack) { stack = document.createElement("div"); stack.className = "toast-stack"; document.body.appendChild(stack); }
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    stack.appendChild(t);
    setTimeout(function () { t.style.transition = "opacity .3s"; t.style.opacity = "0"; setTimeout(function () { t.remove(); }, 320); }, 3600);
  }

  /* ---- Room wiring ----------------------------------------- */
  function initRoom() {
    var root = document.querySelector("[data-room]");
    if (!root) return;
    var roomId = root.getAttribute("data-room");
    var questions = Array.prototype.slice.call(document.querySelectorAll(".question[data-answer]"));
    var total = questions.length;

    // restore previously solved questions
    var stored = Progress.room(roomId);
    var solvedSet = {};
    if (stored) stored.solved.forEach(function (id) { solvedSet[id] = true; });

    function refreshProgress() {
      var solved = Object.keys(solvedSet).length;
      var bar = document.querySelector(".progress__fill");
      var count = document.querySelector(".progress__count");
      if (bar) bar.style.width = total ? (solved / total * 100) + "%" : "0%";
      if (count) count.textContent = solved + " / " + total;
      if (solved >= total && total > 0) showBadge();
    }

    var badgeShown = false;
    function showBadge() {
      var badge = document.querySelector(".badge-earned");
      if (badge) badge.classList.add("is-shown");
      if (!badgeShown) { badgeShown = true; if (stored && stored.done) {} else toast("Room abgeschlossen. Badge freigeschaltet."); }
    }

    questions.forEach(function (q, idx) {
      var qId = q.getAttribute("data-qid") || ("q" + (idx + 1));
      var form = q.querySelector(".question__form");
      var input = q.querySelector(".question__input");
      var status = q.querySelector(".question__status");
      var expected = (q.getAttribute("data-answer") || "").toLowerCase();
      var mode = q.getAttribute("data-normalize") || "loose";

      function setSolved(silent) {
        q.classList.add("is-correct"); q.classList.remove("is-wrong");
        if (input) { input.setAttribute("readonly", ""); }
        if (status) status.innerHTML = ICON_CHECK + "<span>Richtig. " + (q.getAttribute("data-praise") || "Sitzt.") + "</span>";
        if (!solvedSet[qId]) {
          solvedSet[qId] = true;
          Progress.markSolved(roomId, qId, total);
        }
        refreshProgress();
      }

      if (solvedSet[qId]) { if (input) input.value = "•••••"; setSolved(true); }

      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          if (q.classList.contains("is-correct")) return;
          var val = input ? input.value : "";
          var norm = mode === "exact" ? val.trim() : val.trim().toLowerCase().replace(/\s+/g, " ");
          if (!norm) {
            if (status) status.innerHTML = "<span>Gib eine Antwort ein, dann prüfe sie.</span>";
            q.classList.remove("is-wrong"); void q.offsetWidth; q.classList.add("is-wrong");
            return;
          }
          sha256Hex(norm).then(function (hex) {
            if (hex === expected) { setSolved(false); }
            else {
              q.classList.remove("is-wrong"); void q.offsetWidth; q.classList.add("is-wrong");
              if (status) status.innerHTML = "<span>Noch nicht. Prüf Schreibweise und Format, dann sieh dir den Hinweis an.</span>";
            }
          });
        });
      }
    });

    refreshProgress();
  }

  /* ---- Copy buttons ---------------------------------------- */
  function initCopy() {
    document.querySelectorAll(".code").forEach(function (block) {
      var bar = block.querySelector(".code__bar");
      if (!bar) return;
      var btn = bar.querySelector(".code__copy");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button"; btn.className = "code__copy";
        bar.appendChild(btn);
      }
      btn.innerHTML = ICON_COPY + "<span>Kopieren</span>";
      btn.addEventListener("click", function () {
        var codeEl = block.querySelector("pre code") || block.querySelector("pre");
        var text = codeEl ? codeEl.textContent : "";
        var done = function () {
          btn.classList.add("is-done");
          btn.innerHTML = ICON_CHECK + "<span>Kopiert</span>";
          setTimeout(function () { btn.classList.remove("is-done"); btn.innerHTML = ICON_COPY + "<span>Kopieren</span>"; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
        } else { fallbackCopy(text, done); }
      });
    });
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    ta.remove();
  }

  function init() { initRoom(); initCopy(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  global.CyberRoom = { sha256Hex: sha256Hex, toast: toast };
})(window);
