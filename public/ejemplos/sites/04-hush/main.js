// HUSH — the door, the knock, the reveals
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;
  var gate = document.getElementById("gate");
  var knock = document.getElementById("knock");
  var status = document.getElementById("knock-status");
  var skip = document.getElementById("skip");

  var WHISPERS = [
    "the doorman is listening…",
    "he heard that.",
    "one more, with feeling.",
    "…the bolt is sliding."
  ];

  function openDoor() {
    if (!gate || gate.classList.contains("open")) return;
    gate.classList.add("open");
    body.classList.remove("gated");
    body.classList.add("lit");
    window.setTimeout(function () {
      gate.style.display = "none";
      revealCheck();
    }, reduced ? 0 : 1700);
  }

  if (reduced) {
    // no theatrics — straight to the bar
    if (gate) gate.style.display = "none";
    body.classList.remove("gated");
  } else if (knock) {
    var holdStart = null;
    var raf = null;
    var HOLD_MS = 1400;
    var lastStage = -1;

    var step = function () {
      if (holdStart === null) return;
      var t = Math.min((Date.now() - holdStart) / HOLD_MS, 1);
      knock.style.setProperty("--p", (t * 100).toFixed(1));
      var stage = Math.min(Math.floor(t * 4), 3);
      if (stage !== lastStage) {
        lastStage = stage;
        if (status) status.textContent = WHISPERS[stage];
        knock.classList.remove("thump");
        void knock.offsetWidth; // restart thump animation
        knock.classList.add("thump");
      }
      if (t >= 1) {
        release(true);
        return;
      }
      raf = window.setTimeout(step, 50);
    };

    var press = function (e) {
      e.preventDefault();
      if (gate.classList.contains("open")) return;
      holdStart = Date.now();
      lastStage = -1;
      step();
    };

    var release = function (done) {
      if (holdStart === null) return;
      holdStart = null;
      if (raf) { clearTimeout(raf); raf = null; }
      if (done === true) {
        if (status) status.textContent = "welcome back.";
        openDoor();
      } else {
        knock.style.setProperty("--p", "0");
        if (status) status.textContent = WHISPERS[0];
      }
    };

    knock.addEventListener("mousedown", press);
    knock.addEventListener("touchstart", press, { passive: false });
    window.addEventListener("mouseup", release);
    window.addEventListener("touchend", release);
    knock.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && !e.repeat) press(e);
    });
    knock.addEventListener("keyup", release);
  }

  if (skip) skip.addEventListener("click", openDoor);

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
})();
