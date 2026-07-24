// VERRE — scroll orchestration
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var revealables = Array.prototype.slice.call(document.querySelectorAll(".reveal, .course"));
  var menuBody = document.querySelector(".menu__body");
  var progress = document.querySelector(".menu__line-progress");
  var indicator = document.getElementById("course-current");
  var courses = Array.prototype.slice.call(document.querySelectorAll(".course"));

  function revealCheck() {
    var vh = window.innerHeight;
    for (var i = revealables.length - 1; i >= 0; i--) {
      var el = revealables[i];
      if (el.getBoundingClientRect().top < vh * 0.88) {
        el.classList.add("is-visible");
        revealables.splice(i, 1);
      }
    }
  }

  function menuProgress() {
    if (!menuBody || !progress) return;
    var rect = menuBody.getBoundingClientRect();
    var total = rect.height;
    var vh = window.innerHeight;
    var passed = Math.min(Math.max(vh * 0.55 - rect.top, 0), total);
    progress.style.height = (passed / total) * 100 + "%";

    if (indicator && courses.length) {
      var current = courses[0].dataset.numeral;
      for (var i = 0; i < courses.length; i++) {
        if (courses[i].getBoundingClientRect().top < vh * 0.55) {
          current = courses[i].dataset.numeral;
        }
      }
      if (indicator.textContent !== current) indicator.textContent = current;
    }
  }

  function onScroll() {
    revealCheck();
    menuProgress();
  }

  if (reduced) {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
    revealables = [];
  }

  // IntersectionObserver as enhancement (fires between scroll events);
  // direct scroll checks remain the source of truth so content can
  // never be stranded invisible.
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          var idx = revealables.indexOf(e.target);
          if (idx !== -1) revealables.splice(idx, 1);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- reservation request ---------- */
  var form = document.getElementById("rform");
  var done = document.getElementById("rform-done");
  var errBox = document.getElementById("rform-error");
  if (form && done) {
    var dateInput = document.getElementById("rf-date");
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("rf-name").value.trim();
      var email = document.getElementById("rf-email").value.trim();
      var date = dateInput ? dateInput.value : "";
      var guests = document.getElementById("rf-guests").value;
      if (!name || !email || !date || !guests) {
        errBox.textContent = "Un détail manque — nom, email, date et couverts, s'il vous plaît.";
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        errBox.textContent = "Cet email ne semble pas complet.";
        return;
      }
      errBox.textContent = "";
      form.hidden = true;
      done.hidden = false;
    });
  }
})();
