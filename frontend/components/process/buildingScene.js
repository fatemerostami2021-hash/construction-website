// صحنه‌ی Three.js: ساختمانی که مرحله‌به‌مرحله ساخته می‌شود.
// ماژول خالص (بدون React) تا کامپوننت React نازک بماند.
import * as THREE from 'three';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const seg = (p, a, b) => clamp((p - a) / (b - a));

const GOLD = 0xd4af37;
const BROWN = 0x6b4226;
const DARK_BROWN = 0x2a1b10;
const CONCRETE = 0x8a7f72;

export function createBuildingScene(container, { reducedMotion = false, lowPower = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = !lowPower;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0a09, 16, 34);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);

  // ── نورپردازی: کلید گرم + پرکننده + نور طلایی از پایین
  scene.add(new THREE.HemisphereLight(0xffe9c4, 0x1b140e, 0.9));
  const key = new THREE.DirectionalLight(0xfff0d6, 2.2);
  key.position.set(7, 11, 6);
  key.castShadow = !lowPower;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
  scene.add(key);
  const glow = new THREE.PointLight(GOLD, 0, 14, 2);
  glow.position.set(0, 1.2, 0);
  scene.add(glow);

  // ── مصالح (به‌اشتراک)
  const mats = {
    ground: new THREE.MeshStandardMaterial({ color: 0x14100c, roughness: 0.95 }),
    concrete: new THREE.MeshStandardMaterial({ color: CONCRETE, roughness: 0.9, metalness: 0.05 }),
    slab: new THREE.MeshStandardMaterial({ color: 0xb8aa96, roughness: 0.8 }),
    column: new THREE.MeshStandardMaterial({ color: 0x9a8f80, roughness: 0.85 }),
    wall: new THREE.MeshStandardMaterial({ color: 0xe8dcc6, roughness: 0.7, transparent: true }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x1a2430, roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0, envMapIntensity: 1 }),
    gold: new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.28, metalness: 0.9, emissive: 0x3a2a05, emissiveIntensity: 0.2 }),
    brown: new THREE.MeshStandardMaterial({ color: BROWN, roughness: 0.6, metalness: 0.2 }),
    dark: new THREE.MeshStandardMaterial({ color: DARK_BROWN, roughness: 0.7 }),
    craneYellow: new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.5, metalness: 0.5, transparent: true }),
  };
  const geos = [];
  const box = (w, h, d, atBottom = false) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (atBottom) g.translate(0, h / 2, 0);
    geos.push(g);
    return g;
  };

  const root = new THREE.Group();
  scene.add(root);

  // زمین + شبکه‌ی طلایی
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 0.2, 64), mats.ground);
  ground.position.y = -0.1;
  ground.receiveShadow = true;
  geos.push(ground.geometry);
  root.add(ground);
  const grid = new THREE.GridHelper(14, 28, GOLD, 0x4e2f1b);
  grid.position.y = 0.01;
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  root.add(grid);

  // ── ابعاد ساختمان
  const W = 3.2, D = 2.6, FLOORS = 5, FH = 0.92, SLAB = 0.1, BASE = 0.28;

  // پی (فونداسیون)
  const foundation = new THREE.Mesh(box(W + 0.5, BASE, D + 0.5, true), mats.concrete);
  foundation.castShadow = foundation.receiveShadow = true;
  root.add(foundation);

  // ستون‌ها + سقف هر طبقه
  const floors = [];
  const colPos = [[-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2], [0, -D / 2], [0, D / 2]];
  for (let i = 0; i < FLOORS; i++) {
    const g = new THREE.Group();
    g.position.y = BASE + i * FH;
    const cols = colPos.map(([x, z]) => {
      const m = new THREE.Mesh(box(0.16, FH - SLAB, 0.16, true), mats.column);
      m.position.set(x, 0, z);
      m.castShadow = true;
      g.add(m);
      return m;
    });
    const slab = new THREE.Mesh(box(W + 0.3, SLAB, D + 0.3, true), mats.slab);
    slab.position.y = FH - SLAB;
    slab.castShadow = slab.receiveShadow = true;
    g.add(slab);
    // دیوارها (چهار وجه) + پنجره‌ی شیشه‌ای
    const wallsGrp = new THREE.Group();
    const wallH = FH - SLAB - 0.04;
    [[0, D / 2, W, 0.06], [0, -D / 2, W, 0.06], [W / 2, 0, 0.06, D], [-W / 2, 0, 0.06, D]].forEach(([x, z, w, d]) => {
      const wall = new THREE.Mesh(box(w, wallH, d, true), mats.wall.clone());
      wall.position.set(x, 0, z);
      wall.castShadow = true;
      wallsGrp.add(wall);
    });
    const glassBand = new THREE.Mesh(box(W + 0.02, wallH * 0.5, D + 0.02, true), mats.glass.clone());
    glassBand.position.y = wallH * 0.22;
    wallsGrp.add(glassBand);
    g.add(wallsGrp);
    root.add(g);
    floors.push({ g, cols, slab, walls: wallsGrp });
  }

  // سقف + لبه‌ی طلایی
  const topY = BASE + FLOORS * FH;
  const roof = new THREE.Group();
  roof.position.y = topY;
  const parapet = new THREE.Mesh(box(W + 0.45, 0.14, D + 0.45, true), mats.gold);
  parapet.castShadow = true;
  roof.add(parapet);
  const pent = new THREE.Mesh(box(1.1, 0.42, 0.9, true), mats.brown);
  pent.position.set(0.5, 0.14, 0);
  pent.castShadow = true;
  roof.add(pent);
  root.add(roof);

  // ── جرثقیل برجی (تا پایان اسکلت دیده می‌شود)
  const crane = new THREE.Group();
  crane.position.set(W / 2 + 1.0, 0, -D / 2 - 0.9);
  const mast = new THREE.Mesh(box(0.18, 5.6, 0.18, true), mats.craneYellow);
  mast.castShadow = true;
  crane.add(mast);
  const jibPivot = new THREE.Group();
  jibPivot.position.y = 5.6;
  const jib = new THREE.Mesh(box(4.2, 0.12, 0.14), mats.craneYellow);
  jib.position.x = -1.2;
  const counter = new THREE.Mesh(box(0.7, 0.3, 0.3), mats.dark);
  counter.position.x = 1.0;
  const cable = new THREE.Mesh(box(0.02, 1.4, 0.02, true), mats.dark);
  cable.position.set(-2.4, -1.4, 0);
  const hook = new THREE.Mesh(box(0.28, 0.2, 0.28), mats.brown);
  hook.position.set(-2.4, -1.5, 0);
  jibPivot.add(jib, counter, cable, hook);
  crane.add(jibPivot);
  root.add(crane);

  // ── حصار و سنگ‌های محوطه (مرحله‌ی آماده‌سازی)
  const site = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const post = new THREE.Mesh(box(0.06, 0.5, 0.06, true), mats.gold);
    post.position.set(Math.cos(a) * 3.9, 0, Math.sin(a) * 3.3);
    site.add(post);
  }
  root.add(site);

  // خطوط طلایی لبه‌ها (حس نقشه‌ی مهندسی) — روی کل بدنه
  const edgeMat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.0 });
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.3, FLOORS * FH, D + 0.3)), edgeMat);
  edges.position.y = BASE + (FLOORS * FH) / 2;
  geos.push(edges.geometry);
  root.add(edges);

  // ── اعمال پیشرفت p ∈ [0,1]
  const state = { p: 0 };
  function apply(p) {
    // ۰–۰.۱۲ آماده‌سازی، ۰.۱۲–۰.۲۸ پی، ۰.۲۸–۰.۶۵ اسکلت، ۰.۶۵–۰.۸۵ نما، ۰.۸۵–۱ نازک‌کاری و تحویل
    site.children.forEach((c, i) => { c.scale.y = easeOut(seg(p, i * 0.006, 0.12)); });
    const fp = easeOut(seg(p, 0.1, 0.28));
    foundation.scale.set(1, Math.max(fp, 0.001), 1);
    foundation.visible = fp > 0.002;

    const framing = seg(p, 0.28, 0.65) * FLOORS;
    const facade = seg(p, 0.65, 0.85) * FLOORS;
    floors.forEach((f, i) => {
      const t = clamp(framing - i);
      const ct = easeOut(clamp(t / 0.7));
      const st = easeOut(clamp((t - 0.6) / 0.4));
      f.cols.forEach((c) => { c.scale.y = Math.max(ct, 0.001); });
      f.slab.scale.y = Math.max(st, 0.001);
      f.g.visible = t > 0.001;
      const wt = easeOut(clamp(facade - i * 0.8));
      f.walls.visible = wt > 0.01;
      f.walls.children.forEach((w, k) => {
        w.scale.y = Math.max(wt, 0.001);
        if (w.material.opacity !== undefined) w.material.opacity = k === 4 ? wt * 0.85 : 1;
      });
    });

    const rp = easeOut(seg(p, 0.83, 0.93));
    roof.visible = rp > 0.01;
    roof.scale.set(1, Math.max(rp, 0.001), 1);
    roof.position.y = topY;

    const craneVis = 1 - seg(p, 0.66, 0.78);
    crane.visible = craneVis > 0.01;
    crane.scale.setScalar(Math.max(0.001, craneVis > 0.99 ? 1 : 0.6 + craneVis * 0.4));
    mats.craneYellow.opacity = craneVis;
    // ارتفاع جرثقیل با رشد اسکلت هماهنگ می‌شود
    hook.position.y = -1.5 + Math.sin(p * 18) * 0.25;
    cable.scale.y = 1 + Math.sin(p * 18) * 0.15;

    const done = seg(p, 0.9, 1);
    glow.intensity = done * 18;
    mats.gold.emissiveIntensity = 0.2 + done * 1.1;
    edgeMat.opacity = done * 0.9;
    grid.material.opacity = 0.3 + done * 0.25;
  }

  // ── دوربین: قوس آرام به دور ساختمان + پارالاکس ملایم موس
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    const r = container.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  if (!lowPower) container.addEventListener('pointermove', onMove, { passive: true });

  const look = new THREE.Vector3();
  const lookTarget = new THREE.Vector3(0, 2, 0);
  let yaw = 0.6;
  function frame(dt, time) {
    // p را نرم به مقدار هدف نزدیک می‌کنیم
    state.p += (state.target - state.p) * (reducedMotion ? 1 : 1 - Math.pow(0.001, dt));
    apply(state.p);
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    if (!reducedMotion) yaw += dt * (0.12 + state.p * 0.08);
    const radius = 11.5 - state.p * 1.2;
    const height = 4.2 + state.p * 1.4 + pointer.y * -0.5;
    camera.position.set(Math.sin(yaw + pointer.x * 0.25) * radius, height, Math.cos(yaw + pointer.x * 0.25) * radius);
    lookTarget.y = 1.4 + state.p * 1.1;
    look.lerp(lookTarget, 0.1);
    camera.lookAt(look);
    jibPivot.rotation.y = reducedMotion ? 0.6 : Math.sin(time * 0.35) * 1.1 + 0.5;
  }
  state.target = 0;
  look.copy(lookTarget);

  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // در قاب‌های باریک (موبایل) کمی دورتر می‌رویم تا ساختمان بریده نشود
    camera.fov = w / h < 1 ? 46 : 36;
    camera.updateProjectionMatrix();
  }
  resize();

  function render() {
    renderer.render(scene, camera);
  }

  function dispose() {
    container.removeEventListener('pointermove', onMove);
    geos.forEach((g) => g.dispose());
    Object.values(mats).forEach((m) => m.dispose());
    floors.forEach((f) => f.walls.children.forEach((w) => w.material.dispose()));
    edgeMat.dispose();
    grid.geometry.dispose();
    grid.material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  }

  return {
    setProgress: (p) => { state.target = clamp(p); },
    jumpTo: (p) => { state.p = state.target = clamp(p); },
    getProgress: () => state.p,
    frame, render, resize, dispose, canvas: renderer.domElement,
  };
}
