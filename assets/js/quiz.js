/* ============================================================
   CyberPath — quiz.js
   Multiple-choice quiz per path with scoring and a pointer to
   weak topics. Reads window.CYBER_QUIZ and window.CYBER_ROOMS.
   Mount: CyberQuiz.mount(el, pathNumber)
   ============================================================ */
(function (global) {
  "use strict";
  var BASE = document.documentElement.getAttribute("data-base") || "";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function roomById(id) {
    var rooms = global.CYBER_ROOMS || [];
    for (var i = 0; i < rooms.length; i++) if (rooms[i].id === String(id)) return rooms[i];
    return null;
  }

  function mount(el, pathNum) {
    if (typeof el === "string") el = document.querySelector(el);
    var data = (global.CYBER_QUIZ || {})[pathNum];
    if (!el || !data) return;
    var qs = data.questions;

    var html = '<form class="quiz">';
    qs.forEach(function (q, i) {
      html += '<fieldset class="quiz-q" data-i="' + i + '"><legend><span class="quiz-qnum">Frage ' + (i + 1) + '</span> ' + esc(q.q) + "</legend>";
      q.options.forEach(function (opt, j) {
        var id = "q" + i + "o" + j;
        html += '<label class="quiz-opt" for="' + id + '"><input type="radio" id="' + id + '" name="q' + i + '" value="' + j + '"> <span>' + esc(opt) + "</span></label>";
      });
      html += "</fieldset>";
    });
    html += '<div class="quiz-actions"><button type="submit" class="btn btn--signal">Quiz auswerten</button><button type="button" class="btn btn--ghost" data-reset>Zurücksetzen</button></div>';
    html += '<div class="quiz-result" role="status" aria-live="polite" hidden></div>';
    html += "</form>";
    el.innerHTML = html;

    var form = el.querySelector(".quiz");
    var result = el.querySelector(".quiz-result");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var correct = 0, missedRooms = {};
      qs.forEach(function (q, i) {
        var fs = form.querySelector('.quiz-q[data-i="' + i + '"]');
        var chosen = form.querySelector('input[name="q' + i + '"]:checked');
        fs.classList.remove("is-correct", "is-wrong");
        // mark options
        fs.querySelectorAll(".quiz-opt").forEach(function (lab, j) {
          lab.classList.remove("is-answer", "is-chosen-wrong");
          if (j === q.correct) lab.classList.add("is-answer");
        });
        if (chosen && Number(chosen.value) === q.correct) { correct++; fs.classList.add("is-correct"); }
        else {
          fs.classList.add("is-wrong");
          if (chosen) fs.querySelectorAll(".quiz-opt")[Number(chosen.value)].classList.add("is-chosen-wrong");
          missedRooms[q.room] = true;
        }
      });
      var total = qs.length, pct = Math.round(correct / total * 100);
      var msg = '<div class="quiz-score"><b class="tnum">' + correct + " / " + total + "</b><span>" + pct + " % richtig</span></div>";
      var missed = Object.keys(missedRooms);
      if (!missed.length) {
        msg += "<p>Alles richtig. Du hast diesen Pfad sicher drauf.</p>";
      } else {
        msg += "<p>Diese Themen lohnt es, noch einmal anzusehen:</p><ul class=\"quiz-weak\">";
        missed.forEach(function (rid) {
          var r = roomById(rid);
          if (r) msg += '<li><a href="' + BASE + r.path + '">' + r.offset + " · " + esc(r.title) + "</a></li>";
        });
        msg += "</ul>";
      }
      result.innerHTML = msg;
      result.hidden = false;
      result.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });

    form.querySelector("[data-reset]").addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".quiz-q").forEach(function (fs) { fs.classList.remove("is-correct", "is-wrong"); });
      form.querySelectorAll(".quiz-opt").forEach(function (l) { l.classList.remove("is-answer", "is-chosen-wrong"); });
      result.hidden = true; result.innerHTML = "";
    });
  }

  global.CyberQuiz = { mount: mount };
})(window);
