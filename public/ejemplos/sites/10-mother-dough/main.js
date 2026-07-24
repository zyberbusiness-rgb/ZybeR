// MOTHER DOUGH — flour dust, Agatha's vitals, bake clock
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Agatha's vitals ---------- */
  var BORN = new Date(1958, 3, 12); // April 1958, Nan Iris's kitchen
  var age = document.getElementById("agatha-age");
  var fed = document.getElementById("agatha-fed");
  var mood = document.getElementById("agatha-mood");

  function vitals() {
    var now = new Date();
    var years = now.getFullYear() - BORN.getFullYear();
    var anniversary = new Date(now.getFullYear(), BORN.getMonth(), BORN.getDate());
    if (now < anniversary) years--;
    var msDay = 24 * 60 * 60 * 1000;
    var lastAnnis = new Date(now.getFullYear() - (now < anniversary ? 1 : 0), BORN.getMonth(), BORN.getDate());
    var days = Math.floor((now - lastAnnis) / msDay);
    if (age) age.textContent = years + " years, " + days + " days";

    // fed at 06:00 and 18:00, like clockwork
    var h = now.getHours();
    var sinceFeed = h >= 18 ? h - 18 : h >= 6 ? h - 6 : h + 6;
    if (fed) fed.textContent = sinceFeed === 0 ? "just now" : sinceFeed + (sinceFeed === 1 ? " hour ago" : " hours ago");
    if (mood) {
      mood.textContent =
        sinceFeed < 2 ? "rising to the occasion" :
        sinceFeed < 6 ? "bubbling nicely" :
        sinceFeed < 10 ? "peckish, dramatic about it" :
        "hangry — feed her, Wren";
    }
  }
  vitals();
  window.setInterval(vitals, 60000);

  /* ---------- bake clock: mark past bakes gone ---------- */
  var chip = document.getElementById("bake-status");
  function bakeClock() {
    var h = new Date().getHours() + new Date().getMinutes() / 60;
    var bakes = [7, 11.5, 15];
    var labels = ["07:00", "11:30", "15:00"];
    var next = -1;
    for (var i = 0; i < bakes.length; i++) {
      if (h < bakes[i]) { next = i; break; }
    }
    if (chip) {
      chip.textContent = next === -1
        ? "that's the oven done for today — first bake 07:00"
        : "next bake out at " + labels[next];
    }
    Array.prototype.forEach.call(document.querySelectorAll(".loaf"), function (l) {
      var bakeHour = parseFloat(l.dataset.bake === "11" ? "11.5" : l.dataset.bake);
      l.classList.toggle("gone", h > bakeHour + 2.5); // a bake lasts ~2.5h before selling out
    });
  }
  bakeClock();
  window.setInterval(bakeClock, 60000);

  /* ---------- flour dust ---------- */
  var canvas = document.getElementById("flour");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d");
    var motes = [];
    var resize = function () {
      canvas.width = Math.max(window.innerWidth, 320);
      canvas.height = Math.max(window.innerHeight, 320);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    for (var i = 0; i < 46; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.8 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.00016,
        vy: 0.00006 + Math.random() * 0.00018,
        ph: Math.random() * Math.PI * 2
      });
    }
    var tick = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var t = performance.now() / 1000;
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.x += m.vx + Math.sin(t * 0.4 + m.ph) * 0.00008;
        m.y += m.vy;
        if (m.y > 1.02) { m.y = -0.02; m.x = Math.random(); }
        if (m.x > 1.02) m.x = -0.02;
        if (m.x < -0.02) m.x = 1.02;
        var a = 0.1 + 0.12 * Math.abs(Math.sin(t * 0.7 + m.ph));
        ctx.beginPath();
        ctx.arc(m.x * canvas.width, m.y * canvas.height, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(138, 90, 53, " + a + ")";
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
})();
