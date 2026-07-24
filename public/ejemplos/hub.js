// TEN TABLES — seating logic
(function () {
  "use strict";

  var slats = Array.prototype.slice.call(document.querySelectorAll(".slat"));

  // stagger the rise
  slats.forEach(function (s, i) {
    s.style.setProperty("--i", i);
  });

  // touch devices in accordion layout: first tap opens, second tap enters
  var hoverless = window.matchMedia("(hover: none)").matches;
  var stacked = function () {
    return window.matchMedia("(max-width: 860px), (max-height: 540px)").matches;
  };
  if (hoverless) {
    slats.forEach(function (s) {
      s.addEventListener("click", function (e) {
        if (stacked()) return; // stacked cards navigate immediately
        if (!s.classList.contains("open")) {
          e.preventDefault();
          slats.forEach(function (o) { o.classList.remove("open"); });
          s.classList.add("open");
        }
      });
    });
  }

  // arrow-key stroll along the hall
  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var focused = document.activeElement;
    var idx = slats.indexOf(focused);
    if (idx === -1) return;
    e.preventDefault();
    var next = e.key === "ArrowRight" ? Math.min(idx + 1, slats.length - 1) : Math.max(idx - 1, 0);
    slats[next].focus();
  });

  // the hint knows the hour
  var hint = document.getElementById("hint");
  if (hint) {
    var h = new Date().getHours();
    if (h >= 22 || h < 5) hint.textContent = "open late — the ramen bar certainly is";
    else if (h < 11) hint.textContent = "early? the bakery has been up since four";
  }
})();
