// HEARTH & FURROW — seasonal wheel + reveals
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- seasonal data ---------- */
  var SEASONS = [
    { m: "January", short: "Jan", word: "the quiet", mood: "The quiet month — roots, stores, and the smokehouse doing the talking.", crops: ["Jerusalem artichokes", "Cavolo nero", "Stored apples", "Celeriac", "Preserved lemons"] },
    { m: "February", short: "Feb", word: "forcing time", mood: "Forcing time — rhubarb under pots, the first brave leaves in the cold frame.", crops: ["Forced rhubarb", "Purple sprouting broccoli", "Leeks", "Last of the quinces", "Chervil"] },
    { m: "March", short: "Mar", word: "first green", mood: "First green — nettles for soup, wild garlic carpeting the copse.", crops: ["Wild garlic", "Nettles", "Spring greens", "Radishes", "Hen eggs, properly yellow"] },
    { m: "April", short: "Apr", word: "the gamble", mood: "The gamble — everything sown, frost still possible, asparagus worth the risk.", crops: ["Asparagus", "Sorrel", "Spring onions", "Baby spinach", "Goat curd from the kids"] },
    { m: "May", short: "May", word: "green rush", mood: "The green rush — peas eaten in the row, elderflower on every hedge.", crops: ["Peas & pea shoots", "Elderflower", "Broad beans", "New potatoes", "Strawberries under cloches"] },
    { m: "June", short: "Jun", word: "long light", mood: "Long light — supper outside, courgettes arriving faster than sense.", crops: ["Courgettes & flowers", "Strawberries", "Cherries", "Little gems", "Herbs at full tilt"] },
    { m: "July", short: "Jul", word: "high summer", mood: "High summer — the rows outrun the kitchen and we pickle what we can't chase.", crops: ["Heirloom tomatoes", "Raspberries", "French beans", "Cucumbers", "Basil by the armful"] },
    { m: "August", short: "Aug", word: "the glut", mood: "The glut — tomatoes on every surface, plums splitting on the bough.", crops: ["Tomato glut", "Sweetcorn", "Plums & greengages", "Chillies", "Discovery apples"] },
    { m: "September", short: "Sep", word: "harvest", mood: "Harvest proper — orchard ladders out, the press running all week.", crops: ["Apples & pears", "Squash", "Blackberries", "Fennel", "Walnuts, wet and new"] },
    { m: "October", short: "Oct", word: "amber month", mood: "The amber month — mushrooms after rain, the yard starting to flood.", crops: ["Field mushrooms", "Pumpkins", "Kale", "Medlars", "Cobnuts"] },
    { m: "November", short: "Nov", word: "smoke & stores", mood: "Smoke and stores — the larder full, game from the estate next door.", crops: ["Stored squash", "Brussels tops", "Quince", "Salsify", "Smoked ham hocks"] },
    { m: "December", short: "Dec", word: "feast month", mood: "Feast month — sprouts on stalks, the good cheese, candles by four.", crops: ["Sprouts on the stalk", "Red cabbage", "Stilton from the dairy", "Clementine peel", "Sloe gin, last year's"] }
  ];

  var COLORS = ["#4a5568", "#546073", "#6b7a3f", "#77883f", "#87973f", "#a5a03b", "#d9a441", "#d98f2e", "#c2482b", "#a2542f", "#8a6f4d", "#5d5340"];

  /* ---------- build wheel ---------- */
  var svg = document.getElementById("wheel");
  var hubMonth = document.getElementById("hub-month");
  var hubWord = document.getElementById("hub-word");
  var panelMonth = document.getElementById("panel-month");
  var panelMood = document.getElementById("panel-mood");
  var panelList = document.getElementById("panel-list");
  var NS = "http://www.w3.org/2000/svg";
  var current = 6; // July

  function polar(r, angleDeg) {
    var a = (angleDeg - 90) * Math.PI / 180;
    return [r * Math.cos(a), r * Math.sin(a)];
  }

  function segPath(i) {
    var a0 = i * 30, a1 = a0 + 30;
    var r0 = 42, r1 = 100;
    var p0 = polar(r0, a0), p1 = polar(r1, a0), p2 = polar(r1, a1), p3 = polar(r0, a1);
    return "M" + p0[0] + "," + p0[1] +
      " L" + p1[0] + "," + p1[1] +
      " A" + r1 + "," + r1 + " 0 0 1 " + p2[0] + "," + p2[1] +
      " L" + p3[0] + "," + p3[1] +
      " A" + r0 + "," + r0 + " 0 0 0 " + p0[0] + "," + p0[1] + " Z";
  }

  function select(i, animate) {
    current = i;
    var d = SEASONS[i];
    Array.prototype.forEach.call(svg.querySelectorAll("path.seg"), function (p, j) {
      p.classList.toggle("active", j === i);
      p.setAttribute("opacity", j === i ? "1" : "0.82");
    });
    if (pointer) {
      pointer.style.transform = "rotate(" + (i * 30 + 15) + "deg)";
    }
    hubMonth.textContent = d.short;
    hubWord.textContent = d.word;
    panelMonth.textContent = d.m;
    panelMood.textContent = d.mood;
    panelList.innerHTML = "";
    d.crops.forEach(function (c) {
      var li = document.createElement("li");
      li.textContent = c;
      panelList.appendChild(li);
    });
  }

  var pointer = null;
  if (svg) {
    SEASONS.forEach(function (d, i) {
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", segPath(i));
      path.setAttribute("fill", COLORS[i]);
      path.setAttribute("class", "seg");
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", d.m + " — show what is in season");
      path.addEventListener("click", function () { select(i, true); });
      path.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i, true); }
      });
      svg.appendChild(path);

      // label
      var mid = i * 30 + 15;
      var pos = polar(72, mid);
      var text = document.createElementNS(NS, "text");
      text.setAttribute("x", pos[0]);
      text.setAttribute("y", pos[1]);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "central");
      text.setAttribute("transform", "rotate(" + (mid > 180 ? mid + 90 : mid - 90) + " " + pos[0] + " " + pos[1] + ")");
      text.textContent = d.short;
      svg.appendChild(text);
    });

    // rim pointer — a little leaf that swings to the chosen month
    pointer = document.createElementNS(NS, "path");
    pointer.setAttribute("d", "M0,-108 C4,-102 3,-96 0,-92 C-3,-96 -4,-102 0,-108 Z");
    pointer.setAttribute("fill", "#c2482b");
    pointer.setAttribute("class", "wheel-pointer");
    svg.appendChild(pointer);

    select(current, false);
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

  /* ---------- long table booking ---------- */
  var form = document.getElementById("tform");
  var done = document.getElementById("tform-done");
  var errBox = document.getElementById("tform-error");
  if (form && done) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("tf-name").value.trim();
      var email = document.getElementById("tf-email").value.trim();
      var friday = document.getElementById("tf-friday").value;
      var chairs = document.getElementById("tf-chairs").value;
      if (!name || !email || !friday || !chairs) {
        errBox.textContent = "We need the lot — name, email, a Friday and your chairs.";
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        errBox.textContent = "That email looks half-grown — check it?";
        return;
      }
      errBox.textContent = "";
      form.hidden = true;
      done.hidden = false;
    });
  }
})();
