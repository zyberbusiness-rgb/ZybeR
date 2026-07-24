// DENRYŪ — boot sequence, katakana rain, bowl reveals, mod loadout
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- boot sequence ---------- */
  var boot = document.getElementById("boot");
  var bootText = document.getElementById("boot-text");
  var bootLines = [
    "DENRYŪ NIGHT KITCHEN v4.2",
    "> mounting /broth/tonkotsu ......... OK",
    "> heating noodles.sys .............. OK",
    "> neon driver ...................... OK",
    "> hunger detected. opening doors."
  ];
  if (boot && bootText && !reduced) {
    var li = 0;
    var typeLine = function () {
      if (li < bootLines.length) {
        bootText.textContent += (li ? "\n" : "") + bootLines[li];
        li++;
        setTimeout(typeLine, 170);
      } else {
        setTimeout(function () { boot.classList.add("done"); }, 320);
      }
    };
    typeLine();
    // hard cap so the page is never gated
    setTimeout(function () { boot.classList.add("done"); }, 2200);
    boot.addEventListener("click", function () { boot.classList.add("done"); });
  } else if (boot) {
    boot.classList.add("done");
  }

  /* ---------- katakana rain (canvas) ---------- */
  var canvas = document.getElementById("rain");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d");
    var chars = "ラーメンデンリュウ電流麺豚骨01ノナイトキッチン";
    var drops = [];
    var fontSize = 14;

    var resize = function () {
      canvas.width = Math.max(window.innerWidth, 320);
      canvas.height = Math.max(window.innerHeight, 320);
      var cols = Math.floor(canvas.width / (fontSize * 2.2));
      drops = [];
      for (var i = 0; i < cols; i++) {
        drops.push({
          x: i * fontSize * 2.2 + Math.random() * 6,
          y: Math.random() * canvas.height,
          speed: 0.4 + Math.random() * 1.1,
          char: chars[Math.floor(Math.random() * chars.length)],
          cyan: Math.random() < 0.5
        });
      }
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    var frame = function () {
      ctx.fillStyle = "rgba(5, 7, 14, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = fontSize + "px 'Noto Sans JP', monospace";
      for (var i = 0; i < drops.length; i++) {
        var d = drops[i];
        ctx.fillStyle = d.cyan ? "rgba(0,229,255,0.30)" : "rgba(255,45,149,0.30)";
        ctx.fillText(d.char, d.x, d.y);
        d.y += d.speed;
        if (d.y > canvas.height + 20) {
          d.y = -20;
          d.char = chars[Math.floor(Math.random() * chars.length)];
        }
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- scroll reveals (scroll-driven, IO as enhancement) ---------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll(".bowl"));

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
    }, { threshold: 0.15 });
    revealables.forEach(function (el) { io.observe(el); });
  }
  window.addEventListener("scroll", revealCheck, { passive: true });
  revealCheck();

  /* ---------- mods loadout ---------- */
  var keys = Array.prototype.slice.call(document.querySelectorAll(".key"));
  var readout = document.getElementById("mods-readout");
  function updateLoadout() {
    var total = 0;
    var fatal = false;
    var count = 0;
    keys.forEach(function (k) {
      if (!k.classList.contains("on")) return;
      count++;
      var m = k.textContent.match(/¥([\d,]+)/);
      if (m) total += parseInt(m[1].replace(",", ""), 10);
      if (k.classList.contains("key--danger")) fatal = true;
    });
    if (!readout) return;
    if (count === 0) {
      readout.textContent = "▸ SELECT MODULES TO PREVIEW LOADOUT COST";
      readout.style.color = "";
    } else {
      readout.textContent =
        "▸ LOADOUT: " + count + " MOD" + (count > 1 ? "S" : "") +
        " INSTALLED — +¥" + total.toLocaleString() +
        (fatal ? "  ⚠ HEAT×10 ACCEPTED. GOOD LUCK." : "");
      readout.style.color = fatal ? "#ff2d95" : "#f5e94e";
    }
  }
  keys.forEach(function (k) {
    k.addEventListener("click", function () {
      k.classList.toggle("on");
      updateLoadout();
    });
  });

  /* ---------- bowl lock-in (arcade select) ---------- */
  var bowls = Array.prototype.slice.call(document.querySelectorAll(".bowl"));
  bowls.forEach(function (b) {
    var toggle = function () {
      var wasLocked = b.classList.contains("locked");
      bowls.forEach(function (o) { o.classList.remove("locked"); });
      if (!wasLocked) b.classList.add("locked");
    };
    b.addEventListener("click", toggle);
    b.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });
})();
