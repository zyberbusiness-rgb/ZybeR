// MERIDIAN — the villa lifts into its floor plan on scroll.
// Pure scroll-scrubbed CSS; no modules, no WebGL — runs under file:// too.
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function map(v, inMin, inMax) { return clamp((v - inMin) / (inMax - inMin), 0, 1); }

  /* ---------- the morph ---------- */
  var tour = document.getElementById("tour");
  var sticky = tour ? tour.querySelector(".tour__sticky") : null;
  var intro = document.getElementById("tour-intro");
  var info = document.getElementById("tour-info");
  var bar = document.getElementById("tour-bar");
  var stepEl = document.getElementById("tour-step");
  var capEl = document.getElementById("tour-caption");
  var nav = document.querySelector(".nav");
  var rooms = Array.prototype.slice.call(document.querySelectorAll(".tour__rooms li"));

  var STEPS = [
    { at: 0.00, step: "01 / The arrival", cap: "The villa, as it stands on the plot." },
    { at: 0.34, step: "02 / Lifting off", cap: "The roof lifts away — the layout appears." },
    { at: 0.66, step: "03 / The floor plan", cap: "Every room, to scale, read from above." }
  ];
  var lastStep = -1;

  function onScroll() {
    if (!tour || !sticky) return;
    var rect = tour.getBoundingClientRect();
    var total = tour.offsetHeight - window.innerHeight;
    var p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;

    // drive the visual
    sticky.style.setProperty("--photo", map(p, 0.02, 0.44).toFixed(3));
    sticky.style.setProperty("--plan-show", map(p, 0.20, 0.36).toFixed(3));
    sticky.style.setProperty("--draw", map(p, 0.24, 0.70).toFixed(3));
    sticky.style.setProperty("--labels", map(p, 0.62, 0.90).toFixed(3));
    sticky.style.setProperty("--info", map(p, 0.16, 0.30).toFixed(3));
    if (intro) intro.style.opacity = (1 - map(p, 0.0, 0.12)).toFixed(3);
    if (bar) bar.style.width = (p * 100).toFixed(1) + "%";

    // nav turns solid once we leave the photo
    if (nav) nav.classList.toggle("solid", p > 0.16 || window.scrollY > window.innerHeight);

    // step copy
    var si = 0;
    for (var i = 0; i < STEPS.length; i++) { if (p >= STEPS[i].at) si = i; }
    if (si !== lastStep) {
      lastStep = si;
      if (stepEl) stepEl.textContent = STEPS[si].step;
      if (capEl) capEl.textContent = STEPS[si].cap;
    }

    // room checklist
    for (var r = 0; r < rooms.length; r++) {
      rooms[r].classList.toggle("on", p >= parseFloat(rooms[r].dataset.at));
    }
  }

  if (reduced && sticky) {
    // no scrubbing — present the finished plan
    sticky.style.setProperty("--photo", "1");
    sticky.style.setProperty("--plan-show", "1");
    sticky.style.setProperty("--draw", "1");
    sticky.style.setProperty("--labels", "1");
    sticky.style.setProperty("--info", "1");
    if (intro) intro.style.opacity = "0";
    if (nav) nav.classList.add("solid");
    rooms.forEach(function (li) { li.classList.add("on"); });
    if (stepEl) stepEl.textContent = STEPS[2].step;
    if (capEl) capEl.textContent = STEPS[2].cap;
  } else {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- reveals (scroll-driven, IO as enhancement) ---------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function revealCheck() {
    var vh = window.innerHeight;
    for (var i = revealables.length - 1; i >= 0; i--) {
      if (revealables[i].getBoundingClientRect().top < vh * 0.9) {
        revealables[i].classList.add("is-visible");
        revealables.splice(i, 1);
      }
    }
  }
  if (reduced) {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
    revealables = [];
  }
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
  window.addEventListener("scroll", revealCheck, { passive: true });
  revealCheck();

  /* ---------- enquiry ---------- */
  var form = document.getElementById("qform");
  var done = document.getElementById("qform-done");
  var errBox = document.getElementById("qform-error");
  if (form && done) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("qf-name").value.trim();
      var email = document.getElementById("qf-email").value.trim();
      var when = document.getElementById("qf-when").value;
      if (!name || !email || !when) {
        errBox.textContent = "Please leave your name, email and a rough timeframe.";
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        errBox.textContent = "That email address looks incomplete.";
        return;
      }
      errBox.textContent = "";
      form.hidden = true;
      done.hidden = false;
    });
  }
})();
