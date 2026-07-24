// CALA AZUL — the sun knows what time it is
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sun dial: place the sun on its real arc ---------- */
  var sun = document.getElementById("sun");
  var sunLabel = document.getElementById("sun-label");
  var heroNow = document.getElementById("hero-now");

  var MOODS = [
    { until: 7, label: "before the light", now: "The cove is asleep — come back when the coffee machine wakes at ten." },
    { until: 11, label: "morning glass", now: "The water is glass right now — the pool crew is setting umbrellas." },
    { until: 15, label: "high sun", now: "High sun over the pool — cold plates and colder gin are moving." },
    { until: 18, label: "vermut hour", now: "It's vermut hour — the olives are out and the ice is loud." },
    { until: 21, label: "golden hour", now: "The terrace is golden right now — dinner is being set." },
    { until: 24, label: "embers", now: "The grill is embers and someone found the guitar. Come down." }
  ];

  function placeSun() {
    var h = new Date().getHours() + new Date().getMinutes() / 60;
    // arc spans 06:00 → 24:00
    var t = Math.min(Math.max((h - 6) / 18, 0), 1);
    if (sun) {
      sun.style.left = (t * 100).toFixed(1) + "%";
      // follow the arc: apex at solar noon, dipping at the ends
      sun.style.top = ((1 - Math.sin(t * Math.PI)) * 90).toFixed(1) + "%";
      sun.style.opacity = h < 6 ? "0.25" : "1";
    }
    var mood = MOODS[MOODS.length - 1];
    for (var i = 0; i < MOODS.length; i++) {
      if (h < MOODS[i].until) { mood = MOODS[i]; break; }
    }
    if (sunLabel) sunLabel.textContent = mood.label;
    if (heroNow) heroNow.textContent = mood.now;

    // mark the current block of the day
    var blocks = document.querySelectorAll(".hour");
    var hh = new Date().getHours();
    var currentKey = hh >= 22 || hh < 6 ? "24" : hh >= 19 ? "20" : hh >= 16 ? "17" : "12";
    Array.prototype.forEach.call(blocks, function (b) {
      b.classList.toggle("now", b.dataset.hour === currentKey);
    });

    // pretend-live water temperature (seasonal-ish, deterministic per day)
    var temp = document.getElementById("water-temp");
    if (temp) {
      var day = new Date().getMonth() * 30 + new Date().getDate();
      // peaks mid-August (~27°), bottoms out in February (~13°)
      var t26 = 20 + Math.round(7 * Math.sin((day - 115) / 365 * Math.PI * 2));
      temp.textContent = Math.max(t26, 14) + "°";
    }
  }
  placeSun();
  window.setInterval(placeSun, 60000);

  /* ---------- reveals ---------- */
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

  /* ---------- booking ---------- */
  var form = document.getElementById("bform");
  var done = document.getElementById("bform-done");
  var errBox = document.getElementById("bform-error");
  if (form && done) {
    var dateInput = document.getElementById("bf-date");
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var type = document.getElementById("bf-type").value;
      var date = dateInput ? dateInput.value : "";
      var guests = document.getElementById("bf-guests").value;
      var name = document.getElementById("bf-name").value.trim();
      var email = document.getElementById("bf-email").value.trim();
      if (!type || !date || !guests || !name || !email) {
        errBox.textContent = "Missing a detail — we need all five to hold your spot.";
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        errBox.textContent = "That email doesn't look quite finished.";
        return;
      }
      errBox.textContent = "";
      form.hidden = true;
      done.hidden = false;
    });
  }
})();
