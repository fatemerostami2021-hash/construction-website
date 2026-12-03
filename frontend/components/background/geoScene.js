// صحنه‌ی پس‌زمینه: اسکلت سه‌بعدی برج‌ها با خطوط طلایی + گریدِ پرسپکتیو + امواج نور چشمک‌زن.
// ماژول ساده‌ی Three.js (بدون وابستگی اضافه). فقط خط می‌کشد، پس بسیار سبک است.
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, Float32BufferAttribute,
  LineSegments, ShaderMaterial, AdditiveBlending, NormalBlending, Color,
} from 'three';

const VERT = /* glsl */ `
  attribute float aH; attribute float aSeed;
  varying float vH; varying float vSeed; varying float vFog;
  void main(){
    vH = aH; vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFog = clamp(1.15 - (-mv.z - 8.0) / 55.0, 0.12, 1.0);
    gl_Position = projectionMatrix * mv;
  }`;
const FRAG = /* glsl */ `
  uniform float uTime; uniform vec3 uColor; uniform float uBase; uniform float uWave; uniform float uTwinkle;
  varying float vH; varying float vSeed; varying float vFog;
  void main(){
    float band = fract(vH - uTime * 0.07);
    float wave = exp(-pow((band - 0.5) * 6.5, 2.0));
    float tw = 0.5 + 0.5 * sin(uTime * 2.2 + vSeed * 40.0);
    tw = pow(tw, 6.0);
    float a = (uBase + uWave * wave + uTwinkle * tw) * vFog;
    gl_FragColor = vec4(uColor * (1.0 + 0.6 * wave), clamp(a, 0.0, 1.0));
  }`;
const GRID_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uBase; uniform float uTime;
  varying float vH; varying float vSeed; varying float vFog;
  void main(){
    float pulse = 0.5 + 0.5 * sin(uTime * 1.4 - vH * 18.0);
    gl_FragColor = vec4(uColor, uBase * vFog * (0.55 + 0.6 * pulse));
  }`;

function buildTower(P, H, S, { x = 0, z = 0, w = 3, d = 3, floors = 20, fh = 0.55, setbacks = true }) {
  const seg = (a, b, c, e, f, g) => {
    P.push(a, b, c, e, f, g);
    const h1 = b / 14, h2 = f / 14, s = Math.random();
    H.push(h1, h2); S.push(s, s);
  };
  const levels = [{ n: Math.round(floors * 0.35), k: 1 }];
  if (setbacks) { levels.push({ n: Math.round(floors * 0.4), k: 0.78 }, { n: floors - Math.round(floors * 0.35) - Math.round(floors * 0.4), k: 0.56 }); }
  else levels[0].n = floors;
  let y = 0;
  levels.forEach((lv, li) => {
    const hw = (w * lv.k) / 2, hd = (d * lv.k) / 2;
    for (let i = 0; i <= lv.n; i++) {
      const yy = y + i * fh;
      seg(x - hw, yy, z - hd, x + hw, yy, z - hd); seg(x + hw, yy, z - hd, x + hw, yy, z + hd);
      seg(x + hw, yy, z + hd, x - hw, yy, z + hd); seg(x - hw, yy, z + hd, x - hw, yy, z - hd);
      if (i < lv.n && i % 2 === li % 2) { // مهاربند ضربدری
        const y2 = yy + fh;
        seg(x - hw, yy, z + hd, x + hw, y2, z + hd); seg(x + hw, yy, z + hd, x - hw, y2, z + hd);
        seg(x + hw, yy, z - hd, x + hw, y2, z + hd); seg(x + hw, yy, z + hd, x + hw, y2, z - hd);
      }
    }
    const top = y + lv.n * fh;
    const cols = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]];
    cols.forEach(([cx, cz]) => seg(x + cx * hw, y, z + cz * hd, x + cx * hw, top, z + cz * hd));
    y = top;
  });
  // تاج و دکل
  seg(x, y, z, x, y + fh * 4, z);
  seg(x - w * 0.18, y, z, x, y + fh * 2.4, z); seg(x + w * 0.18, y, z, x, y + fh * 2.4, z);
  return y;
}

function buildCrane(P, H, S, x, y0, z) {
  const seg = (a, b, c, e, f, g) => { P.push(a, b, c, e, f, g); const s = Math.random(); H.push(b / 14, f / 14); S.push(s, s); };
  const mast = 3.2;
  seg(x, y0, z, x, y0 + mast, z);
  seg(x - 0.15, y0, z, x - 0.15, y0 + mast, z); seg(x + 0.15, y0, z, x + 0.15, y0 + mast, z);
  for (let i = 0; i < 8; i++) { const a = y0 + (i * mast) / 8, b = y0 + ((i + 1) * mast) / 8; seg(x - 0.15, a, z, x + 0.15, b, z); seg(x + 0.15, a, z, x - 0.15, b, z); }
  const jy = y0 + mast;
  seg(x - 2.6, jy, z, x + 3.8, jy, z); seg(x - 2.6, jy + 0.25, z, x + 3.8, jy + 0.25, z);
  for (let i = 0; i < 12; i++) { const a = x - 2.6 + i * 0.53; seg(a, jy, z, a + 0.27, jy + 0.25, z); seg(a + 0.27, jy + 0.25, z, a + 0.53, jy, z); }
  seg(x, jy + 0.25, z, x, jy + 1.0, z); seg(x, jy + 1.0, z, x + 3.8, jy + 0.25, z); seg(x, jy + 1.0, z, x - 2.6, jy + 0.25, z);
  seg(x + 3.4, jy, z, x + 3.4, jy - 1.6, z);
}

export function createGeoScene(canvas, { low = false, dark = true, reduce = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: !low, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1 : 1.5));
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 200);
  const colorDark = new Color('#D9B24A'); const colorLight = new Color('#7A4F2B');

  // برج‌ها
  const P = [], H = [], S = [];
  const topMain = buildTower(P, H, S, { x: 0, z: 0, w: 3.4, d: 3.4, floors: 24, fh: 0.55 });
  buildCrane(P, H, S, 1.1, topMain + fh4(), 0);
  function fh4() { return 0.55 * 4; }
  const side = low
    ? [{ x: -8, z: -4, w: 2.4, d: 2.4, floors: 15 }, { x: 8.5, z: -6, w: 2.6, d: 2.6, floors: 17 }]
    : [{ x: -8, z: -4, w: 2.4, d: 2.4, floors: 15 }, { x: 8.5, z: -6, w: 2.6, d: 2.6, floors: 17 },
       { x: -14, z: -12, w: 3, d: 3, floors: 19 }, { x: 14.5, z: -14, w: 3, d: 3, floors: 21 }, { x: 0, z: -22, w: 4, d: 4, floors: 26 }];
  side.forEach((t) => buildTower(P, H, S, { ...t, fh: 0.55 }));
  const tg = new BufferGeometry();
  tg.setAttribute('position', new Float32BufferAttribute(P, 3));
  tg.setAttribute('aH', new Float32BufferAttribute(H, 1));
  tg.setAttribute('aSeed', new Float32BufferAttribute(S, 1));
  const tm = new ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uColor: { value: colorDark.clone() }, uBase: { value: 0.2 }, uWave: { value: 0.65 }, uTwinkle: { value: 0.35 } },
  });
  const towers = new LineSegments(tg, tm);
  scene.add(towers);

  // گریدِ کف با پرسپکتیو
  const GP = [], GH = [], GS = [];
  const step = 2, ext = 44;
  for (let x = -ext; x <= ext; x += step) { GP.push(x, 0, 24, x, 0, -70); GH.push(0, 1); GS.push(0, 0); }
  for (let z = 24; z >= -70; z -= step) { GP.push(-ext, 0, z, ext, 0, z); GH.push(z / -70, z / -70); GS.push(0, 0); }
  const gg = new BufferGeometry();
  gg.setAttribute('position', new Float32BufferAttribute(GP, 3));
  gg.setAttribute('aH', new Float32BufferAttribute(GH, 1));
  gg.setAttribute('aSeed', new Float32BufferAttribute(GS, 1));
  const gm = new ShaderMaterial({
    vertexShader: VERT, fragmentShader: GRID_FRAG, transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uColor: { value: colorDark.clone() }, uBase: { value: 0.22 } },
  });
  const grid = new LineSegments(gg, gm);
  scene.add(grid);

  function applyTheme(isDark) {
    const col = isDark ? colorDark : colorLight;
    tm.uniforms.uColor.value.copy(col); gm.uniforms.uColor.value.copy(col);
    tm.blending = gm.blending = isDark ? AdditiveBlending : NormalBlending;
    tm.uniforms.uBase.value = isDark ? 0.2 : 0.34; tm.uniforms.uWave.value = isDark ? 0.65 : 0.5;
    gm.uniforms.uBase.value = isDark ? 0.22 : 0.3;
    tm.needsUpdate = gm.needsUpdate = true;
  }
  applyTheme(dark);

  let scrollY = 0, raf = 0, running = false, last = 0, time = 0, w = 1, h = 1;
  function resize() {
    w = canvas.clientWidth || window.innerWidth; h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w < 700 ? 52 : 38; camera.updateProjectionMatrix();
  }
  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    if (low && now - last < 33) return; // ۳۰ فریم روی موبایل
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; time += dt;
    tm.uniforms.uTime.value = time; gm.uniforms.uTime.value = time;
    grid.position.z = (time * 0.9) % step;
    const a = 0.45 * Math.sin(scrollY * 0.0007 + time * 0.05);
    const R = w < 700 ? 24 : 19;
    camera.position.set(Math.sin(a) * R * 0.55, 5.2 + Math.sin(scrollY * 0.0004) * 1.2, Math.cos(a) * R);
    camera.lookAt(0, 6.2, -3);
    renderer.render(scene, camera);
  }
  const api = {
    resize, setTheme: applyTheme, setScroll: (y) => { scrollY = y; if (!running && reduce) { resize(); doStatic(); } },
    start() { if (reduce) { resize(); doStatic(); return; } if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); },
    dispose() {
      api.stop(); tg.dispose(); gg.dispose(); tm.dispose(); gm.dispose();
      renderer.dispose(); renderer.forceContextLoss?.();
    },
  };
  function doStatic() { running = true; frame(performance.now()); running = false; cancelAnimationFrame(raf); }
  resize();
  return api;
}
