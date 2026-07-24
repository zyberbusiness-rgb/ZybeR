// SPECTRA — immersive WebGL sugar-glass laboratory
// THREE is provided by vendor/three.min.js (classic global build), so this runs
// under file:// (double-click) as well as over a server.
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= HUD clock ================= */
  var clock = document.getElementById("hud-clock");
  function tickClock() {
    if (!clock) return;
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    clock.textContent = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }
  tickClock();
  window.setInterval(tickClock, 1000);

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

  /* ================= three.js scene ================= */
  var canvas = document.getElementById("lab");
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch (e) {
    document.body.classList.add("no-webgl");
    return;
  }
  if (!renderer.getContext()) {
    document.body.classList.add("no-webgl");
    return;
  }

  var W = Math.max(window.innerWidth, 320);
  var H = Math.max(window.innerHeight, 320);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  if ("sRGBEncoding" in THREE) renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setSize(W, H, false);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 60);
  camera.position.set(0, 0, 7.5);

  /* ---------- the sugar-glass blob ---------- */
  var uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.42 },
    uPulse: { value: 0 },
    uLight: { value: new THREE.Vector3(4, 5, 6).normalize() }
  };

  var vert = [
    "uniform float uTime;",
    "uniform float uAmp;",
    "uniform float uPulse;",
    "varying vec3 vN;",
    "varying vec3 vView;",
    "varying float vDisp;",
    // ---- simplex noise (Ashima) ----
    "vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}",
    "vec4 mod289(vec4 x){return x - floor(x*(1.0/289.0))*289.0;}",
    "vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}",
    "vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314*r;}",
    "float snoise(vec3 v){",
    "  const vec2 C = vec2(1.0/6.0, 1.0/3.0);",
    "  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);",
    "  vec3 i = floor(v + dot(v, C.yyy));",
    "  vec3 x0 = v - i + dot(i, C.xxx);",
    "  vec3 g = step(x0.yzx, x0.xyz);",
    "  vec3 l = 1.0 - g;",
    "  vec3 i1 = min(g.xyz, l.zxy);",
    "  vec3 i2 = max(g.xyz, l.zxy);",
    "  vec3 x1 = x0 - i1 + C.xxx;",
    "  vec3 x2 = x0 - i2 + C.yyy;",
    "  vec3 x3 = x0 - D.yyy;",
    "  i = mod289(i);",
    "  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));",
    "  float n_ = 0.142857142857;",
    "  vec3 ns = n_ * D.wyz - D.xzx;",
    "  vec4 j = p - 49.0*floor(p*ns.z*ns.z);",
    "  vec4 x_ = floor(j*ns.z);",
    "  vec4 y_ = floor(j - 7.0*x_);",
    "  vec4 x = x_*ns.x + ns.yyyy;",
    "  vec4 y = y_*ns.x + ns.yyyy;",
    "  vec4 h = 1.0 - abs(x) - abs(y);",
    "  vec4 b0 = vec4(x.xy, y.xy);",
    "  vec4 b1 = vec4(x.zw, y.zw);",
    "  vec4 s0 = floor(b0)*2.0 + 1.0;",
    "  vec4 s1 = floor(b1)*2.0 + 1.0;",
    "  vec4 sh = -step(h, vec4(0.0));",
    "  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;",
    "  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;",
    "  vec3 p0 = vec3(a0.xy, h.x);",
    "  vec3 p1 = vec3(a0.zw, h.y);",
    "  vec3 p2 = vec3(a1.xy, h.z);",
    "  vec3 p3 = vec3(a1.zw, h.w);",
    "  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));",
    "  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;",
    "  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);",
    "  m = m*m;",
    "  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));",
    "}",
    "void main(){",
    "  float amp = uAmp + uPulse;",
    "  float n = snoise(normal * 1.35 + vec3(uTime * 0.22));",
    "  float n2 = snoise(normal * 3.1 - vec3(uTime * 0.13));",
    "  float disp = n * amp + n2 * amp * 0.28;",
    "  vec3 pos = position + normal * disp;",
    "  vDisp = disp;",
    "  vec4 mv = modelViewMatrix * vec4(pos, 1.0);",
    "  vN = normalize(normalMatrix * normal);",
    "  vView = normalize(-mv.xyz);",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");

  var frag = [
    "uniform float uTime;",
    "uniform vec3 uLight;",
    "varying vec3 vN;",
    "varying vec3 vView;",
    "varying float vDisp;",
    "vec3 pal(float t){",
    "  return vec3(0.62) + vec3(0.38) * cos(6.28318 * (vec3(1.0, 1.0, 1.0) * t + vec3(0.0, 0.33, 0.67)));",
    "}",
    "void main(){",
    "  vec3 N = normalize(vN);",
    "  vec3 V = normalize(vView);",
    "  float fres = pow(1.0 - max(dot(N, V), 0.0), 1.6);",
    "  float film = fres * 2.2 + vDisp * 1.4 + uTime * 0.045;",
    "  vec3 spectral = pal(film);",
    "  vec3 base = mix(vec3(0.97, 0.975, 0.985), spectral, 0.62 * fres + 0.22);",
    "  float diff = max(dot(N, normalize(uLight)), 0.0);",
    "  vec3 col = base * (0.62 + 0.38 * diff);",
    "  vec3 Hv = normalize(normalize(uLight) + V);",
    "  float spec = pow(max(dot(N, Hv), 0.0), 60.0);",
    "  col += vec3(spec) * 0.85;",
    "  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.5);",
    "  col += pal(film + 0.4) * rim * 0.55;",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  var blobGeo = new THREE.IcosahedronGeometry(1.75, 56);
  var blobMat = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: vert,
    fragmentShader: frag
  });
  var blob = new THREE.Mesh(blobGeo, blobMat);
  scene.add(blob);

  /* ---------- orbit ring of micro-specimens ---------- */
  var ringGroup = new THREE.Group();
  var ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  var palette = [0xff9ee0, 0x9ee8ff, 0xc2ffd4, 0xffe29e, 0xd9c7ff];
  for (var i = 0; i < 14; i++) {
    var g = new THREE.SphereGeometry(0.045 + Math.random() * 0.05, 16, 16);
    var m = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      transparent: true,
      opacity: 0.85
    });
    var s = new THREE.Mesh(g, m);
    var a = (i / 14) * Math.PI * 2;
    var r = 3.1 + Math.random() * 0.7;
    s.position.set(Math.cos(a) * r, (Math.random() - 0.5) * 1.6, Math.sin(a) * r);
    s.userData = { a: a, r: r, y: s.position.y, sp: 0.12 + Math.random() * 0.18 };
    ringGroup.add(s);
  }
  scene.add(ringGroup);

  /* ---------- dust points ---------- */
  var dustGeo = new THREE.BufferGeometry();
  var COUNT = 260;
  var positions = new Float32Array(COUNT * 3);
  for (var d = 0; d < COUNT; d++) {
    positions[d * 3] = (Math.random() - 0.5) * 18;
    positions[d * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[d * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  var dustMat = new THREE.PointsMaterial({
    color: 0xb9c2d4,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
    depthWrite: false
  });
  var dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ---------- interaction ---------- */
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", function (e) {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener("pointerdown", function () {
    uniforms.uPulse.value = 0.55; // sugar shockwave
  });

  function onResize() {
    W = Math.max(window.innerWidth, 320);
    H = Math.max(window.innerHeight, 320);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
  }
  window.addEventListener("resize", onResize, { passive: true });

  /* ---------- render loop ---------- */
  var t0 = performance.now();
  function frame() {
    var t = (performance.now() - t0) / 1000;
    uniforms.uTime.value = reduced ? 1.5 : t;
    uniforms.uPulse.value *= 0.94;

    // pointer parallax
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;
    camera.position.x = pointer.x * 0.9;
    camera.position.y = pointer.y * 0.55;

    // scroll: blob recedes as the lab report scrolls over it
    var sc = window.scrollY / Math.max(window.innerHeight, 1);
    var k = Math.max(1 - sc * 0.55, 0.45);
    blob.scale.setScalar(k);
    blob.position.y = sc * 1.4;
    camera.lookAt(0, blob.position.y * 0.4, 0);

    if (!reduced) {
      blob.rotation.y = t * 0.16;
      blob.rotation.z = t * 0.05;
      ringGroup.children.forEach(function (s) {
        var u = s.userData;
        var a = u.a + t * u.sp;
        s.position.x = Math.cos(a) * u.r;
        s.position.z = Math.sin(a) * u.r;
        s.position.y = u.y + Math.sin(t * 0.7 + u.a * 3.0) * 0.22;
      });
      dust.rotation.y = t * 0.012;
    }

    renderer.render(scene, camera);
    if (!reduced) requestAnimationFrame(frame);
  }
  frame();
  if (reduced) renderer.render(scene, camera);

  // expose for diagnostics
  window.__spectra = { renderer: renderer, scene: scene, camera: camera, uniforms: uniforms };
})();
