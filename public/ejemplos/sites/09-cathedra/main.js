// CATHEDRA — carry the candle
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- candle follows the pointer ---------- */
  var light = document.getElementById("candlelight");
  if (light && !reduced) {
    var cx = 50, cy = 38, tx = 50, ty = 38;
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = (e.clientY / window.innerHeight) * 100;
      // direct set keeps it responsive even without rAF; slight lag via CSS could jitter
      cx += (tx - cx) * 0.35;
      cy += (ty - cy) * 0.35;
      light.style.setProperty("--cx", cx.toFixed(1) + "%");
      light.style.setProperty("--cy", cy.toFixed(1) + "%");
    }, { passive: true });
  }

  /* ---------- embers rising through the nave ---------- */
  var canvas = document.getElementById("embers");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d");
    var embers = [];
    var sizeCanvas = function () {
      var r = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(r.width, 320);
      canvas.height = Math.max(r.height, 320);
    };
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas, { passive: true });

    for (var i = 0; i < 42; i++) {
      embers.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.7,
        sp: 0.0004 + Math.random() * 0.0012,
        sway: Math.random() * Math.PI * 2,
        warm: Math.random()
      });
    }
    var tick = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var t = performance.now() / 1000;
      for (var i = 0; i < embers.length; i++) {
        var e = embers[i];
        e.y -= e.sp;
        if (e.y < -0.02) { e.y = 1.02; e.x = Math.random(); }
        var x = (e.x + Math.sin(t * 0.6 + e.sway) * 0.012) * canvas.width;
        var y = e.y * canvas.height;
        var a = 0.25 + 0.35 * Math.abs(Math.sin(t * 1.3 + e.sway));
        ctx.beginPath();
        ctx.arc(x, y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = e.warm > 0.5
          ? "rgba(255, 158, 74, " + a + ")"
          : "rgba(196, 84, 59, " + a + ")";
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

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

  /* ---------- pew request ---------- */
  var form = document.getElementById("pform");
  var done = document.getElementById("pform-done");
  var errBox = document.getElementById("pform-error");
  if (form && done) {
    var dateInput = document.getElementById("pf-date");
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("pf-name").value.trim();
      var email = document.getElementById("pf-email").value.trim();
      var date = dateInput ? dateInput.value : "";
      var seating = document.getElementById("pf-seating").value;
      var party = document.getElementById("pf-party").value;
      if (!name || !email || !date || !seating || !party) {
        errBox.textContent = "The order requires every field. Even invented names.";
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        errBox.textContent = "That address will not reach the sacristy — check it.";
        return;
      }
      errBox.textContent = "";
      form.hidden = true;
      done.hidden = false;
    });
  }
})();
