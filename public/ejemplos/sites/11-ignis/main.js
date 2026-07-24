// IGNIS — a living flame in WebGL
// THREE is provided by vendor/three.min.js (classic global build), so this runs
// under file:// (double-click) as well as over a server.
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= HUD temperature flicker ================= */
  var tempEl = document.getElementById("hud-temp");
  function tempTick() {
    if (!tempEl) return;
    var t = 520 + Math.round(Math.random() * 60);
    tempEl.textContent = "HEARTH " + t + "°C";
  }
  window.setInterval(tempTick, 1400);

  /* ================= reveals ================= */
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

  /* ================= reservation ================= */
  var form = document.getElementById("fform");
  var done = document.getElementById("fform-done");
  var errBox = document.getElementById("fform-error");
  if (form && done) {
    var dateInput = document.getElementById("ff-date");
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("ff-name").value.trim();
      var email = document.getElementById("ff-email").value.trim();
      var date = dateInput ? dateInput.value : "";
      var guests = document.getElementById("ff-guests").value;
      if (!name || !email || !date || !guests) {
        errBox.textContent = "The fire needs your name, email, a date and how many stools.";
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        errBox.textContent = "That email won't reach us — check it?";
        return;
      }
      errBox.textContent = "";
      form.hidden = true;
      done.hidden = false;
    });
  }

  /* ================= WebGL flame ================= */
  var canvas = document.getElementById("hearth");
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch (e) {
    document.body.classList.add("no-webgl");
    return;
  }
  if (!renderer.getContext()) { document.body.classList.add("no-webgl"); return; }

  var W = Math.max(window.innerWidth, 320);
  var H = Math.max(window.innerHeight, 320);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H, false);
  if ("sRGBEncoding" in THREE) renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.autoClear = false;

  var uniforms = {
    uTime: { value: 0 },
    uFlare: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uRes: { value: new THREE.Vector2(W, H) }
  };

  /* ---------- fullscreen flame pass ---------- */
  var NOISE = [
    "float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }",
    "float vnoise(vec2 p){",
    "  vec2 i=floor(p), f=fract(p);",
    "  float a=hash(i), b=hash(i+vec2(1.0,0.0)), c=hash(i+vec2(0.0,1.0)), d=hash(i+vec2(1.0,1.0));",
    "  vec2 u=f*f*(3.0-2.0*f);",
    "  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);",
    "}",
    "float fbm(vec2 p){",
    "  float v=0.0, a=0.5;",
    "  for(int i=0;i<5;i++){ v+=a*vnoise(p); p*=2.02; a*=0.5; }",
    "  return v;",
    "}"
  ].join("\n");

  var fireVert = [
    "varying vec2 vUv;",
    "void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }"
  ].join("\n");

  var fireFrag = [
    "precision highp float;",
    "uniform float uTime;",
    "uniform float uFlare;",
    "uniform vec2 uPointer;",
    "uniform vec2 uRes;",
    "varying vec2 vUv;",
    NOISE,
    "void main(){",
    "  vec2 uv = vUv;",
    "  float aspect = uRes.x / uRes.y;",
    "  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);",
    "  p.x -= uPointer.x * 0.20 * uv.y;",                 // lean toward the cursor
    "  float t = uTime;",
    "  vec2 q = vec2(p.x * 3.0, p.y * 3.2 - t * 1.5);",   // scroll noise upward
    "  float warp = fbm(q * 0.6 + vec2(0.0, t * 0.7));",
    "  float n = fbm(q + warp * 1.25);",
    "  float dx = abs(p.x);",
    "  float body = smoothstep(0.62, 0.0, dx);",          // horizontal width of the fire
    "  float base = pow(1.0 - uv.y, 1.6);",               // hotter toward the bottom, calmer up top
    "  float flame = body * base * (0.55 + 0.95 * n) + uFlare * 0.28;",
    "  flame -= smoothstep(0.22, 1.0, uv.y) * (0.55 - 0.72 * n);", // break the top into tongues
    "  flame = max(flame, 0.0) * 1.75;",
    "  vec3 col = vec3(0.0);",
    "  col += vec3(0.85, 0.10, 0.02) * smoothstep(0.05, 0.45, flame);",  // deep red
    "  col += vec3(1.00, 0.42, 0.06) * smoothstep(0.30, 0.85, flame);",  // orange
    "  col += vec3(1.00, 0.80, 0.30) * smoothstep(0.65, 1.15, flame);",  // gold
    "  col += vec3(1.00, 0.97, 0.88) * smoothstep(1.12, 1.55, flame);",  // white hot
    "  float smoke = smoothstep(0.30, 0.92, uv.y) * smoothstep(0.18, 0.0, flame) * n;",
    "  col += vec3(0.10, 0.09, 0.09) * smoke * 0.7;",     // faint smoke above
    "  col += vec3(0.26, 0.08, 0.02) * base * body * 0.45;", // warm ambient pool at the base
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  var fireScene = new THREE.Scene();
  var fireCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  var fireMat = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: fireVert,
    fragmentShader: fireFrag,
    depthTest: false,
    depthWrite: false
  });
  var fireQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), fireMat);
  fireQuad.frustumCulled = false;
  fireScene.add(fireQuad);

  /* ---------- rising embers (perspective pass) ---------- */
  var emberScene = new THREE.Scene();
  var emberCam = new THREE.PerspectiveCamera(52, W / H, 0.1, 60);
  emberCam.position.set(0, 2.4, 6.4);
  emberCam.lookAt(0, 2.8, 0);

  var EMB = 260;
  var embGeo = new THREE.BufferGeometry();
  var pos = new Float32Array(EMB * 3);
  var seed = new Float32Array(EMB);
  for (var e = 0; e < EMB; e++) {
    var a2 = Math.random() * Math.PI * 2;
    var r2 = Math.pow(Math.random(), 0.7) * 2.6;
    pos[e * 3] = Math.cos(a2) * r2;
    pos[e * 3 + 1] = Math.random() * 6.5;
    pos[e * 3 + 2] = Math.sin(a2) * r2 * 0.5 - 0.5;
    seed[e] = Math.random();
  }
  embGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  embGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  var embMat = new THREE.ShaderMaterial({
    uniforms: uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: [
      "uniform float uTime;",
      "uniform float uFlare;",
      "attribute float aSeed;",
      "varying float vLife;",
      "void main(){",
      "  vec3 pp = position;",
      "  float sp = 0.55 + aSeed * 1.0;",
      "  float y = mod(pp.y + uTime * sp, 6.5);",
      "  vLife = 1.0 - y / 6.5;",
      "  pp.y = y;",
      "  pp.x += sin(uTime * (0.7 + aSeed) + aSeed * 6.28) * 0.4 * (y * 0.14);",
      "  pp.z += cos(uTime * (0.5 + aSeed) + aSeed * 6.28) * 0.3 * (y * 0.14);",
      "  vec4 mv = modelViewMatrix * vec4(pp, 1.0);",
      "  gl_PointSize = (13.0 + aSeed * 18.0) * (0.45 + uFlare * 0.6) / max(-mv.z, 0.1);",
      "  gl_Position = projectionMatrix * mv;",
      "}"
    ].join("\n"),
    fragmentShader: [
      "varying float vLife;",
      "void main(){",
      "  float d = distance(gl_PointCoord, vec2(0.5));",
      "  float a = smoothstep(0.5, 0.0, d) * vLife;",
      "  vec3 c = mix(vec3(1.0,0.25,0.05), vec3(1.0,0.80,0.38), vLife);",
      "  gl_FragColor = vec4(c, a);",
      "}"
    ].join("\n")
  });
  var embers = new THREE.Points(embGeo, embMat);
  embers.frustumCulled = false;
  emberScene.add(embers);

  /* ---------- interaction ---------- */
  var targetFlare = 0;
  var px = 0;
  window.addEventListener("pointermove", function (ev) {
    px = (ev.clientX / window.innerWidth) * 2 - 1;
    targetFlare = Math.max(targetFlare, 0.4);
  }, { passive: true });
  window.addEventListener("pointerdown", function () { targetFlare = 1.0; });

  function onResize() {
    W = Math.max(window.innerWidth, 320);
    H = Math.max(window.innerHeight, 320);
    renderer.setSize(W, H, false);
    uniforms.uRes.value.set(W, H);
    emberCam.aspect = W / H;
    emberCam.updateProjectionMatrix();
  }
  window.addEventListener("resize", onResize, { passive: true });

  /* ---------- loop ---------- */
  var t0 = performance.now();
  function frame() {
    var t = (performance.now() - t0) / 1000;
    uniforms.uTime.value = reduced ? 2.0 : t;
    targetFlare *= 0.94;
    uniforms.uFlare.value += (targetFlare - uniforms.uFlare.value) * 0.08;
    uniforms.uPointer.value.x += (px - uniforms.uPointer.value.x) * 0.05;

    renderer.clear();
    renderer.render(fireScene, fireCam);
    renderer.render(emberScene, emberCam);

    if (!reduced) requestAnimationFrame(frame);
  }
  frame();

  window.__ignis = { renderer: renderer, fireScene: fireScene, fireCam: fireCam, emberScene: emberScene, emberCam: emberCam, uniforms: uniforms };
})();
