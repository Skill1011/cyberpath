/* ============================================================
   CyberPath — main.js
   Global behaviour on every page: navigation, "/" search over
   the room index, hero inspector, glossary tooltips, scroll
   reveal, progress roll-up, progress export/import.
   Data loads from window.CYBER_ROOMS / window.CYBER_GLOSSARY
   (bundled as <script> so the site also works via file://).
   ============================================================ */
(function (global) {
  "use strict";

  var BASE = document.documentElement.getAttribute("data-base") || "";
  var STORE_KEY = "cyberpath:v1:progress";
  var ROOMS = global.CYBER_ROOMS || [];
  var GLOSS = global.CYBER_GLOSSARY || {};

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { rooms: {} }; }
    catch (e) { return { rooms: {} }; }
  }

  /* ---- Mobile nav ------------------------------------------ */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---- Global search ("/" to open) ------------------------- */
  var ICON_SEARCH = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L17 17"/></svg>';
  function initSearch() {
    var dlg = document.createElement("div");
    dlg.className = "searchdlg"; dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true"); dlg.setAttribute("aria-label", "Rooms durchsuchen");
    dlg.innerHTML =
      '<div class="searchdlg__scrim" data-close></div>' +
      '<div class="searchdlg__box">' +
        '<div class="searchdlg__field">' + ICON_SEARCH +
          '<input class="searchdlg__input" type="text" placeholder="Rooms, Themen, Befehle suchen…" aria-label="Suchbegriff" autocomplete="off">' +
        "</div>" +
        '<div class="searchdlg__results" role="listbox"></div>' +
        '<div class="searchdlg__hint"><span><kbd>↑</kbd><kbd>↓</kbd> wählen</span><span><kbd>↵</kbd> öffnen</span><span><kbd>Esc</kbd> schließen</span></div>' +
      "</div>";
    document.body.appendChild(dlg);

    var input = dlg.querySelector(".searchdlg__input");
    var results = dlg.querySelector(".searchdlg__results");
    var active = -1, current = [];

    function open() { dlg.classList.add("is-open"); input.value = ""; render(""); input.focus(); }
    function close() { dlg.classList.remove("is-open"); active = -1; }

    function score(room, q) {
      var hay = (room.title + " " + (room.summary || "") + " " + (room.keywords || []).join(" ") + " pfad " + room.pfad).toLowerCase();
      if (room.title.toLowerCase().indexOf(q) === 0) return 3;
      if (hay.indexOf(q) > -1) return room.title.toLowerCase().indexOf(q) > -1 ? 2 : 1;
      return 0;
    }
    function render(q) {
      q = q.trim().toLowerCase();
      current = !q ? ROOMS.slice(0, 8)
        : ROOMS.map(function (r) { return { r: r, s: score(r, q) }; })
               .filter(function (x) { return x.s > 0; })
               .sort(function (a, b) { return b.s - a.s; })
               .map(function (x) { return x.r; });
      active = current.length ? 0 : -1;
      if (!current.length) { results.innerHTML = '<div class="searchdlg__empty">Kein Treffer. Andere Schreibweise probieren.</div>'; return; }
      results.innerHTML = current.map(function (r, i) {
        var href = BASE + (r.ready ? r.path : "soon.html");
        var tag = r.ready ? "" : ' <span class="sr-off" style="color:var(--muted)">· in Arbeit</span>';
        return '<a href="' + href + '" role="option" data-i="' + i + '" class="' + (i === 0 ? "is-active" : "") + '">' +
          '<span class="sr-off">' + r.offset + "</span> " +
          '<span class="sr-title">' + escapeHtml(r.title) + "</span>" + tag +
          '<div class="sr-path">Pfad ' + r.pfad + " · " + (r.difficulty || "") + "</div></a>";
      }).join("");
    }
    function move(delta) {
      var links = results.querySelectorAll("a");
      if (!links.length) return;
      links[active] && links[active].classList.remove("is-active");
      active = (active + delta + links.length) % links.length;
      links[active].classList.add("is-active");
      links[active].scrollIntoView({ block: "nearest" });
    }

    input.addEventListener("input", function () { render(input.value); });
    dlg.addEventListener("click", function (e) { if (e.target.hasAttribute("data-close")) close(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { var l = results.querySelectorAll("a")[active]; if (l) location.href = l.href; }
      else if (e.key === "Escape") { close(); }
    });

    document.addEventListener("keydown", function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      var typing = tag === "INPUT" || tag === "TEXTAREA" || (document.activeElement && document.activeElement.isContentEditable);
      if (e.key === "/" && !typing && !dlg.classList.contains("is-open")) { e.preventDefault(); open(); }
      else if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); open(); }
      else if (e.key === "Escape" && dlg.classList.contains("is-open")) { close(); }
    });

    document.querySelectorAll("[data-open-search]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); open(); });
    });
  }

  /* ---- Hero inspector: step one region at a time ----------- */
  function initInspector() {
    document.querySelectorAll(".inspector[data-auto]").forEach(function (insp) {
      var order = (insp.getAttribute("data-regions") || "eth,ip,tcp,http").split(",");
      var i = 0;
      function set(n) { insp.setAttribute("data-active", order[n]); }
      set(0);
      // clicking a legend row focuses that region
      insp.querySelectorAll(".layer[data-r]").forEach(function (layer) {
        layer.setAttribute("tabindex", "0"); layer.setAttribute("role", "button");
        function pick() { i = order.indexOf(layer.getAttribute("data-r")); if (i < 0) i = 0; set(i); }
        layer.addEventListener("click", pick);
        layer.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      var timer = setInterval(function () { i = (i + 1) % order.length; set(i); }, 2000);
      insp.addEventListener("mouseenter", function () { clearInterval(timer); });
      insp.addEventListener("focusin", function () { clearInterval(timer); });
    });
  }

  /* ---- Glossary tooltips ----------------------------------- */
  function initGlossary() {
    var pop = null;
    function hide() { if (pop) { pop.remove(); pop = null; } }
    function show(el) {
      var key = el.getAttribute("data-term");
      var def = GLOSS[key] || GLOSS[key && key.toLowerCase()];
      if (!def) return;
      hide();
      pop = document.createElement("span");
      pop.className = "glosspop"; pop.setAttribute("role", "tooltip");
      pop.innerHTML = '<span class="glosspop__term">' + escapeHtml(def.term || key) + "</span>" + escapeHtml(def.def || def);
      document.body.appendChild(pop);
      var r = el.getBoundingClientRect();
      var top = r.bottom + window.scrollY + 8;
      var left = Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12);
      pop.style.top = top + "px"; pop.style.left = Math.max(12, left) + "px";
    }
    document.querySelectorAll("abbr[data-term]").forEach(function (el) {
      el.setAttribute("tabindex", "0");
      el.addEventListener("mouseenter", function () { show(el); });
      el.addEventListener("mouseleave", hide);
      el.addEventListener("focus", function () { show(el); });
      el.addEventListener("blur", hide);
      el.addEventListener("click", function (e) { e.preventDefault(); location.href = BASE + "glossar.html#" + encodeURIComponent(el.getAttribute("data-term")); });
    });
    window.addEventListener("scroll", hide, { passive: true });
  }

  /* ---- Scroll reveal --------------------------------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in global) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-in"); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- Progress roll-up (landing / path pages) ------------- */
  function initProgressRollup() {
    var prog = readProgress();

    document.querySelectorAll(".rc[data-room-id]").forEach(function (card) {
      var id = card.getAttribute("data-room-id");
      if (prog.rooms[id] && prog.rooms[id].done) card.classList.add("is-done");
    });

    var totalEl = document.querySelector("[data-progress-total]");
    if (totalEl) {
      var totalRooms = parseInt(totalEl.getAttribute("data-progress-total"), 10) || ROOMS.length;
      var done = Object.keys(prog.rooms).filter(function (k) { return prog.rooms[k].done; }).length;
      var fill = document.querySelector("[data-progress-bar]");
      var label = document.querySelector("[data-progress-label]");
      if (fill) fill.style.width = totalRooms ? (done / totalRooms * 100) + "%" : "0%";
      if (label) label.textContent = done + " / " + totalRooms + " Rooms";
    }

    document.querySelectorAll("[data-path-progress]").forEach(function (el) {
      var ids = (el.getAttribute("data-path-progress") || "").split(",").filter(Boolean);
      var done = ids.filter(function (id) { return prog.rooms[id] && prog.rooms[id].done; }).length;
      el.textContent = done + "/" + ids.length;
      if (done === ids.length && ids.length) el.classList.add("is-complete");
    });

    document.querySelectorAll("[data-path-fill]").forEach(function (el) {
      var ids = (el.getAttribute("data-path-fill") || "").split(",").filter(Boolean);
      var done = ids.filter(function (id) { return prog.rooms[id] && prog.rooms[id].done; }).length;
      el.style.width = ids.length ? (done / ids.length * 100) + "%" : "0%";
    });
  }

  /* ---- Progress export / import ---------------------------- */
  function initProgressIO() {
    document.querySelectorAll("[data-action='export-progress']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var blob = new Blob([JSON.stringify(readProgress(), null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "cyberpath-fortschritt.json";
        a.click(); URL.revokeObjectURL(a.href);
      });
    });
    document.querySelectorAll("[data-action='import-progress']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var inp = document.createElement("input");
        inp.type = "file"; inp.accept = "application/json,.json";
        inp.addEventListener("change", function () {
          var file = inp.files[0]; if (!file) return;
          var reader = new FileReader();
          reader.onload = function () {
            try {
              var data = JSON.parse(reader.result);
              if (!data || !data.rooms) throw new Error("bad");
              localStorage.setItem(STORE_KEY, JSON.stringify(data));
              location.reload();
            } catch (e) { alert("Diese Datei ließ sich nicht lesen. Erwartet wird ein zuvor exportierter CyberPath-Fortschritt (JSON)."); }
          };
          reader.readAsText(file);
        });
        inp.click();
      });
    });
  }

  function escapeHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function init() {
    initNav(); initSearch(); initInspector(); initGlossary();
    initReveal(); initProgressRollup(); initProgressIO();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
