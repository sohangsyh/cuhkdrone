import * as THREE from "three";
import { buildingGeometry, buildingMaterial, rooftopClutter } from "./cuhk/buildings.js";
import { animateWater, buildPitchDecals, buildStreets, decodeStreets, paintGround, terrainMaterial, waterMaterial } from "./cuhk/ground.js";
import { buildForest } from "./cuhk/trees.js";
import { buildStudents } from "./cuhk/people.js";
import { buildBuses, stopSites } from "./cuhk/bus.js";
import { buildPavilions, buildProps } from "./cuhk/props.js";
import { buildSports } from "./cuhk/sports.js";
import { buildCars } from "./cuhk/cars.js";
import { makeCanvas } from "./cuhk/textures.js";

const $ = (id) => document.getElementById(id);
const canvas = $("world");
const loaderEl = $("loader");
const loaderText = $("loader-text");
const geo = window.CUHK_GEO;
const tick = () => new Promise((r) => setTimeout(r, 0));

async function gunzip(b64) {
  const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
const asType = (u8, T) => new T(u8.buffer, u8.byteOffset, u8.byteLength / T.BYTES_PER_ELEMENT);

/* ---------- RENDERER / SCENE ---------- */
// Reversed depth keeps early-z (log depth writes gl_FragDepth and disables it); log depth is the fallback.
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, reversedDepthBuffer: true, logarithmicDepthBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const maxAniso = renderer.capabilities.getMaxAnisotropy();

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfdde8, 900, 3800);
const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 9000);

const hemi = new THREE.HemisphereLight(0xdbe8ff, 0x5a6048, 1.1);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1dc, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -200, right: 200, top: 200, bottom: -200, near: 10, far: 1600 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.5;
scene.add(sun, sun.target);
const SUN_OFFSET = new THREE.Vector3(-300, 520, 260);

const skyUniforms = { top: { value: new THREE.Color(0x5e9bd6) }, bottom: { value: new THREE.Color(0xcfdde8) } };
scene.add(new THREE.Mesh(
  new THREE.SphereGeometry(8000, 32, 16),
  new THREE.ShaderMaterial({
    uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 2.5, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, h), 1.0); }",
  })
));
const night = { value: 0 };

/* ---------- HEIGHT QUERIES ---------- */
const tiles = [];
const tileGrid = new Map();
const [AX0, AZ0, AX1, AZ1] = geo.area;
let roof = null, deck = null;

function tileFor(x, z) {
  const t = tileGrid.get(`${Math.floor((x - AX0) / 750)},${Math.floor((z - AZ0) / 600)}`);
  if (t) return t;
  for (const s of tiles) if (x >= s.x0 && z >= s.z0 && x <= s.x0 + 750 && z <= s.z0 + 600) return s;
  return null;
}
// Matches the terrain mesh triangulation exactly (quads split along the b–c diagonal).
function terrainAt(x, z) {
  const t = tileFor(x, z);
  if (!t) return 0;
  const fx = Math.min(Math.max((x - t.x0) / t.step, 0), t.nx - 1.0001), fz = Math.min(Math.max((z - t.z0) / t.step, 0), t.nz - 1.0001);
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, H = t.heights, n = t.nx;
  const a = H[j * n + i], b = H[j * n + i + 1], c = H[(j + 1) * n + i], d = H[(j + 1) * n + i + 1];
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
function gridAt(G, x, z) {
  if (!G) return 0;
  const i = Math.floor((x - G.x0) / G.cell), j = Math.floor((z - G.z0) / G.cell);
  if (i < 0 || j < 0 || i >= G.nx || j >= G.nz) return 0;
  return G.h[j * G.nx + i] / 10;
}
const roofAt = (x, z) => gridAt(roof, x, z);
const deckAt = (x, z) => gridAt(deck, x, z);
const world = { terrainAt, roofAt, deckAt, maxAniso, roads: [], areas: [] };

/* ---------- TERRAIN + GROUND + BUILDINGS PER SHEET ---------- */
async function decodeTerrain(t) {
  const { nx, nz, step } = t.terrain;
  const hq = asType(await gunzip(t.terrain.h), Uint16Array);
  const heights = new Float32Array(nx * nz);
  for (let k = 0; k < hq.length; k++) heights[k] = hq[k] / 50 - 20;
  const tile = { name: t.name, src: t, x0: t.cx - 375, z0: t.cz - 300, nx, nz, step, heights };
  tiles.push(tile);
  tileGrid.set(`${Math.round((tile.x0 - AX0) / 750)},${Math.round((tile.z0 - AZ0) / 600)}`, tile);
  return tile;
}

let bmat = null;
const buildingGeos = [];
async function buildTile(tile) {
  const { nx, nz, step, heights, x0, z0 } = tile;
  const pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i;
    pos.set([x0 + i * step, heights[k], z0 + j * step], k * 3);
    uv.set([(i * step) / 750, 1 - (j * step) / 600], k * 2);
  }
  const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  let p = 0;
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    idx.set([a, c, b, b, c, d], p);
    p += 6;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  const { tex, canvas: groundCanvas } = paintGround(tile, geo, world, roof);
  tile.groundCanvas = groundCanvas;
  const terrain = new THREE.Mesh(g, terrainMaterial(tex));
  terrain.receiveShadow = true;
  scene.add(terrain);

  const t = tile.src;
  if (t.bld) {
    const q = asType(await gunzip(t.bld.pos), Int16Array);
    const ii = asType(await gunzip(t.bld.idx), Uint32Array);
    const bg = buildingGeometry(t, q, ii);
    buildingGeos.push(bg);
    const m = new THREE.Mesh(bg, bmat || (bmat = buildingMaterial(night, maxAniso)));
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
}

/* ---------- SEA + DISTANT HILLS ---------- */
(() => {
  const g = new THREE.PlaneGeometry(20000, 20000);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k), -p.getY(k));
  const sea = new THREE.Mesh(g, waterMaterial(0x3f6f86));
  sea.material.side = THREE.FrontSide;
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = 0.3;
  sea.receiveShadow = true;
  scene.add(sea);
})();

(() => {
  const cx = (AX0 + AX1) / 2, cz = (AZ0 + AZ1) / 2;
  const g = new THREE.PlaneGeometry(14000, 14000, 160, 160);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  const noise = (x, z) => Math.sin(x * 0.0021) * Math.cos(z * 0.0017) + 0.5 * Math.sin(x * 0.0053 + z * 0.0041) + 0.25 * Math.cos(x * 0.011 - z * 0.009);
  for (let k = 0; k < p.count; k++) {
    const x = p.getX(k) + cx, z = p.getZ(k) + cz;
    const dx = Math.max(AX0 - x, 0, x - AX1), dz = Math.max(AZ0 - z, 0, z - AZ1);
    const d = Math.hypot(dx, dz);
    const ang = Math.atan2(-(z - cz), x - cx);
    const seaSide = Math.max(0, Math.cos(ang - 0.35));
    const land = Math.min(1, d / 600) * (1 - Math.pow(seaSide, 3) * 0.95);
    const h = d < 30 ? -30 : land * (140 + 260 * (0.6 + 0.4 * noise(x, z))) - 6;
    p.setXYZ(k, x, h, z);
  }
  g.computeVertexNormals();
  scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x5f7a4c, roughness: 1, flatShading: true })));
})();

/* ---------- LABELS (pooled, nearest places) ---------- */
const CAT = {
  landmark: { color: "#ffb547", zh: "地標", en: "Landmarks" },
  college: { color: "#ff7ad9", zh: "書院", en: "Colleges" },
  library: { color: "#7fe9ff", zh: "圖書館", en: "Libraries" },
  academic: { color: "#9fc8ff", zh: "教學樓", en: "Academic" },
  hostel: { color: "#b8f27a", zh: "宿舍", en: "Hostels" },
  sports: { color: "#3dffa2", zh: "運動", en: "Sports" },
  food: { color: "#ffd36b", zh: "飯堂", en: "Food" },
  transport: { color: "#ff9f6b", zh: "交通", en: "Transport" },
  bus: { color: "#f5c518", zh: "校巴站", en: "Bus stop" },
};
const LABEL_W = 15, LABEL_H = 4.1;
const labelPool = [];
for (let i = 0; i < 24; i++) {
  const [c, g] = makeCanvas(512, 140);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.scale.set(LABEL_W, LABEL_H, 1);
  s.renderOrder = 10;
  s.visible = false;
  s.userData = { c, g, tex, key: null };
  scene.add(s);
  labelPool.push(s);
}
function paintLabel(s, l) {
  const { c, g, tex } = s.userData;
  const color = (CAT[l.c] || CAT.landmark).color;
  g.clearRect(0, 0, c.width, c.height);
  g.textAlign = "center";
  g.shadowColor = "rgba(0,0,0,.85)";
  g.shadowBlur = 10;
  g.font = "bold 27px 'PingFang HK','Microsoft JhengHei',sans-serif";
  g.fillStyle = "#fff";
  g.fillText(l.zh || l.en, 256, 82, 500);
  g.font = "600 24px 'Segoe UI',sans-serif";
  g.fillStyle = color;
  if (l.zh && l.en) g.fillText(l.en, 256, 112, 500);
  tex.needsUpdate = true;
  s.userData.key = l;
}
const staticLabels = (geo.stations || []).map((s) => ({ ...s, c: "transport", station: true }));
let labelT = 0;
function updateLabels(dt, center) {
  labelT -= dt;
  if (labelT > 0) return;
  labelT = 0.3;
  const pilot = state.mode !== "attract";
  const R = pilot ? 340 : 900;
  const cand = [];
  for (const l of labels) {
    if (!(l.zh || l.en)) continue;
    const d = Math.hypot(l.x - center.x, l.z - center.z);
    if (l.c === "bus" && (!pilot || d > 110)) continue;
    if (d < R && (pilot || (l.a > 1500 && l.campus))) cand.push([d / Math.sqrt(Math.max(l.a, 100)), l]);
  }
  for (const l of staticLabels) cand.push([0, l]);
  cand.sort((a, b) => a[0] - b[0]);
  const chosen = [];
  for (const [, l] of cand) {
    if (chosen.length >= labelPool.length) break;
    if (chosen.some((o) => o.zh === l.zh && o.en === l.en && Math.hypot(o.x - l.x, o.z - l.z) < 250)) continue;
    chosen.push(l);
  }
  for (const s of labelPool) if (s.userData.key && !chosen.includes(s.userData.key)) { s.visible = false; s.userData.key = null; }
  for (const l of chosen) {
    if (labelPool.some((s) => s.userData.key === l)) continue;
    const s = labelPool.find((x) => !x.userData.key);
    if (!s) break;
    paintLabel(s, l);
    s.position.set(l.x, l.top + (l.station ? 14 : l.c === "bus" ? 3 : 8), l.z);
    s.visible = true;
  }
  const scale = pilot ? 1 : 2.4;
  for (const s of labelPool) {
    const k = s.userData.key?.c === "bus" ? 0.45 : 1;
    s.scale.set(LABEL_W * scale * k, LABEL_H * scale * k, 1);
  }
}

/* ---------- EAST RAIL TRAIN ---------- */
let train = null;
function buildTrain() {
  if (!geo.rails?.length) return;
  const lines = geo.rails.map((r) => r.slice());
  const close = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]) < 2;
  let best = [];
  const used = new Set();
  for (let s = 0; s < lines.length; s++) {
    if (used.has(s)) continue;
    used.add(s);
    let line = lines[s].slice();
    for (let grew = true; grew;) {
      grew = false;
      for (let i = 0; i < lines.length; i++) {
        if (used.has(i)) continue;
        const l = lines[i];
        if (close(line.at(-1), l[0])) line = line.concat(l.slice(1));
        else if (close(line.at(-1), l.at(-1))) line = line.concat(l.slice(0, -1).reverse());
        else if (close(line[0], l.at(-1))) line = l.slice(0, -1).concat(line);
        else if (close(line[0], l[0])) line = l.slice(1).reverse().concat(line);
        else continue;
        used.add(i);
        grew = true;
      }
    }
    const len = line.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - line[i - 1][0], p[2] - line[i - 1][2]) : 0), 0);
    if (len > (best.len || 0)) { best = line; best.len = len; }
  }
  if (best.len < 200) return;
  const curve = new THREE.CatmullRomCurve3(best.map(([x, y, z]) => new THREE.Vector3(x, Math.max(y, 1) + 0.5, z)), false, "centripetal");
  const group = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: 0xe9ecef, metalness: 0.4, roughness: 0.35 });
  const stripe = new THREE.MeshStandardMaterial({ color: 0x1f5fae });
  const glass = new THREE.MeshStandardMaterial({ color: 0x1b2630, metalness: 0.6, roughness: 0.15, emissive: 0xfff2d0, emissiveIntensity: 0 });
  const cars = [];
  for (let i = 0; i < 6; i++) {
    const car = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(3.1, 3.6, 23.5), body);
    b.position.y = 2.4;
    b.castShadow = true;
    const s = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.4, 23.55), stripe);
    s.position.y = 1.5;
    const w = new THREE.Mesh(new THREE.BoxGeometry(3.15, 1.1, 21), glass);
    w.position.y = 2.9;
    car.add(b, s, w);
    group.add(car);
    cars.push(car);
  }
  scene.add(group);
  train = { curve, len: curve.getLength(), s: 30, dir: 1, cars, glass };
}
function updateTrain(dt) {
  if (!train) return;
  train.s += train.dir * 22 * dt;
  if (train.s > train.len - 30) { train.s = train.len - 30; train.dir = -1; }
  if (train.s < 150) { train.s = 150; train.dir = 1; }
  train.cars.forEach((car, i) => {
    const s = THREE.MathUtils.clamp(train.s - train.dir * i * 24, 1, train.len - 2);
    const p = train.curve.getPointAt(s / train.len), q = train.curve.getPointAt((s + 1) / train.len);
    car.position.copy(p);
    car.lookAt(q.x, p.y, q.z);
  });
}

/* ---------- CHECKPOINT RINGS ---------- */
const ringGeo = new THREE.TorusGeometry(9, 0.7, 10, 40);
const rings = geo.checkpoints.map((cp, i, arr) => {
  const mat = new THREE.MeshStandardMaterial({ color: 0x3dffa2, emissive: 0x3dffa2, emissiveIntensity: 0.8, transparent: true, opacity: 0.35 });
  if (i === arr.length - 1) { mat.color.set(0xff3d8b); mat.emissive.set(0xff3d8b); }
  const r = new THREE.Mesh(ringGeo, mat);
  r.position.set(...cp);
  const next = arr[Math.min(i + 1, arr.length - 1)], prev = arr[Math.max(i - 1, 0)];
  r.rotation.y = Math.atan2(next[0] - prev[0], next[2] - prev[2]);
  scene.add(r);
  return r;
});

/* ---------- DRONE (same craft as Tin Yiu) ---------- */
const drone = new THREE.Group();
const dBody = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.7), new THREE.MeshStandardMaterial({ color: 0x1b2233, metalness: 0.4, roughness: 0.4 }));
const dCam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.12), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
dCam.position.set(0, -0.05, -0.4);
drone.add(dBody, dCam);
const rotors = [], ledMats = [];
for (const [x, z, col] of [[-0.55, -0.55, 0x00e5ff], [0.55, -0.55, 0x00e5ff], [-0.55, 0.55, 0xff3d8b], [0.55, 0.55, 0xff3d8b]]) {
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.8), dBody.material);
  arm.position.set(x / 2, 0, z / 2);
  arm.rotation.y = Math.atan2(x, z);
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0x444b55, metalness: 0.7 }));
  motor.position.set(x, 0.05, z);
  const prop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.01, 0.06), new THREE.MeshStandardMaterial({ color: 0xdddddd, transparent: true, opacity: 0.7 }));
  prop.position.set(x, 0.12, z);
  const ledMat = new THREE.MeshBasicMaterial({ color: col });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), ledMat);
  led.position.set(x, -0.02, z);
  ledMats.push(ledMat);
  drone.add(arm, motor, prop, led);
  rotors.push(prop);
}
drone.traverse((o) => { if (o.isMesh) o.castShadow = true; });
drone.scale.setScalar(1.6);
scene.add(drone);

// Only campus spots; University Station and its piazza sit at the campus gate, just outside the boundary.
const GATE = new Set(["University Station", "University Station Piazza", "University"]);
// The station concourse shops (banks, bakeries…) fall inside the campus polygon but aren't campus spots.
const station = (geo.stations || []).find((s) => s.en === "University");
const inConcourse = (o) => station && Math.hypot(o.x - station.x, o.z - station.z) < 60;
const onCampus = (o) => GATE.has(o.en) || ((geo.campus ? pip(o.x, o.z, geo.campus) : true) && (o.c === "bus" || !inConcourse(o)));
const labels = geo.labels.filter(onCampus);
const places = geo.places.filter(onCampus);
{
  const i = places.findIndex((p) => p.en === "University Station Piazza");
  if (i > 0) places.unshift(...places.splice(i, 1));
}
const piazza = places.find((p) => p.en === "University Station Piazza");
const center = (() => {
  const lib = places.find((p) => p.en === "University Library") || places[0];
  return new THREE.Vector2(lib ? lib.x : 0, lib ? lib.z : 0);
})();
const state = {
  mode: "attract", pos: new THREE.Vector3(), vel: new THREE.Vector3(),
  yaw: 0, camPitch: 0.25, fpv: false, night: false, race: null, attractT: 0, follow: null,
};
let streets = null, forest = null, students = null, buses = null, props = null, sports = null;

/* ---------- INPUT ---------- */
const keys = {};
const joy = { lx: 0, ly: 0, rx: 0, ry: 0 };
addEventListener("keydown", (e) => {
  if (state.mode === "attract") return;
  if (e.target.tagName === "INPUT") {
    if (e.key === "Escape") closePicker();
    return;
  }
  if (e.key === "Escape" && !$("picker").hidden) { closePicker(); return; }
  if ([" ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) e.preventDefault();
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!keys[k]) {
    if (k === "c") toggleCam();
    if (k === "n") toggleNight();
    if (k === "r") startRace();
    if (k === "b") toggleFollow();
    if (k === "t") openPicker("spot");
    if (k === "Escape") exitPilot();
    if (state.mode === "follow" && "wasd ".includes(k) && k.length === 1) stopFollow();
  }
  keys[k] = true;
});
addEventListener("keyup", (e) => { keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = false; });
addEventListener("blur", () => { for (const k in keys) keys[k] = false; });

let drag = null;
canvas.addEventListener("pointerdown", (e) => {
  if (state.mode === "attract" || e.pointerType === "touch") return;
  drag = { x: e.clientX, y: e.clientY };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (!drag) return;
  state.yaw -= (e.clientX - drag.x) * 0.004;
  state.camPitch = THREE.MathUtils.clamp(state.camPitch + (e.clientY - drag.y) * 0.003, -0.3, 1.2);
  drag = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener("pointerup", () => { drag = null; });

function setupJoystick(el, onMove) {
  const knob = el.querySelector("i");
  let id = null, cx = 0, cy = 0;
  const move = (e) => {
    if (e.pointerId !== id) return;
    let dx = (e.clientX - cx) / 50, dy = (e.clientY - cy) / 50;
    const m = Math.hypot(dx, dy);
    if (m > 1) { dx /= m; dy /= m; }
    knob.style.transform = `translate(${dx * 40}px, ${dy * 40}px)`;
    onMove(dx, dy);
  };
  el.addEventListener("pointerdown", (e) => {
    id = e.pointerId;
    const r = el.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    el.setPointerCapture(id);
    move(e);
  });
  el.addEventListener("pointermove", move);
  const end = (e) => { if (e.pointerId !== id) return; id = null; knob.style.transform = ""; onMove(0, 0); };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}
setupJoystick($("joy-left"), (x, y) => { joy.lx = x; joy.ly = y; if (state.mode === "follow" && Math.hypot(x, y) > 0.3) stopFollow(); });
setupJoystick($("joy-right"), (x, y) => { joy.rx = x; joy.ry = y; });

/* ---------- PHYSICS ---------- */
function collides(p) {
  const ground = Math.max(terrainAt(p.x, p.z), deckAt(p.x, p.z), 0.3);
  if (p.y < ground + 0.6) return { ground };
  const top = roofAt(p.x, p.z);
  if (top > ground + 1 && p.y < top + 0.6) return { building: top };
  return null;
}

let bumpCooldown = 0;
function updatePilot(dt) {
  const k = keys;
  const fwdIn = (k.w ? 1 : 0) - (k.s ? 1 : 0) - joy.ly;
  const strafeIn = (k.d ? 1 : 0) - (k.a ? 1 : 0) + joy.lx;
  const upIn = (k[" "] || k.ArrowUp ? 1 : 0) - (k.Shift || k.ArrowDown ? 1 : 0) - joy.ry;
  const turnIn = (k.ArrowLeft || k.q ? 1 : 0) - (k.ArrowRight || k.e ? 1 : 0) - joy.rx;
  const boost = k.f ? 1.8 : 1;

  state.yaw += turnIn * 1.9 * dt;
  const fwd = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
  const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
  const acc = new THREE.Vector3().addScaledVector(fwd, fwdIn * 30 * boost).addScaledVector(right, strafeIn * 22 * boost);
  acc.y = upIn * 20;
  state.vel.addScaledVector(acc, dt);
  state.vel.multiplyScalar(Math.pow(0.35, dt));
  const maxH = 26 * boost;
  const hv = Math.hypot(state.vel.x, state.vel.z);
  if (hv > maxH) { state.vel.x *= maxH / hv; state.vel.z *= maxH / hv; }

  const next = state.pos.clone().addScaledVector(state.vel, dt);
  next.y = Math.min(next.y, 650);
  const hit = collides(next);
  if (hit?.ground !== undefined) {
    next.y = hit.ground + 0.6;
    state.vel.y = Math.max(0, state.vel.y);
    if (!collides(next)) state.pos.copy(next);
  } else if (hit) {
    state.vel.multiplyScalar(-0.35);
    if (bumpCooldown <= 0) {
      toast("💥 Bumped into a building");
      bumpCooldown = 1.2;
      if (state.race) state.race.penalty += 2;
    }
  } else state.pos.copy(next);
  bumpCooldown -= dt;

  const localV = new THREE.Vector3(state.vel.dot(right), 0, state.vel.dot(fwd));
  drone.rotation.set(0, state.yaw, 0);
  drone.rotateX(-localV.z * 0.012);
  drone.rotateZ(-localV.x * 0.012);
  if (state.race) updateRace();
}

function updateAttract(dt) {
  state.attractT += dt * 0.045;
  const R = 520, t = state.attractT;
  state.pos.set(center.x + Math.cos(t) * R, 270 + Math.sin(t * 2) * 25, center.y + Math.sin(t) * R);
  state.yaw = Math.PI - t;
  drone.rotation.set(0, state.yaw, 0);
  drone.rotateZ(0.12);
}

/* ---------- BUS FOLLOW ---------- */
function nearestBus(p) {
  let best = null, bd = Infinity;
  for (const b of buses.buses) {
    const d = b.pos.distanceToSquared(p);
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}
function followBus(b) {
  if (!b) return;
  if (state.mode === "attract") enterPilot();
  state.race = null;
  $("race").hidden = true;
  state.follow = b;
  state.mode = "follow";
  $("bus-info").hidden = false;
  toast(`🚌 Following route ${b.route.ref} · press B or move to fly again`, 2500);
}
function stopFollow() {
  if (state.mode !== "follow") return;
  state.mode = "pilot";
  state.follow = null;
  state.vel.set(0, 0, 0);
  $("bus-info").hidden = true;
}
function toggleFollow() {
  if (state.mode === "follow") stopFollow();
  else openPicker("bus");
}
function updateFollow(dt) {
  const b = state.follow;
  const fwd = new THREE.Vector3(Math.sin(b.yaw), 0, Math.cos(b.yaw));
  const target = b.pos.clone().addScaledVector(fwd, -3).add(new THREE.Vector3(0, 7, 0));
  state.pos.lerp(target, 1 - Math.pow(0.02, dt));
  let dy = Math.atan2(-fwd.x, -fwd.z) - state.yaw;
  dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
  state.yaw += dy * Math.min(1, dt * 3);
  drone.rotation.set(0, state.yaw, 0);
  drone.rotateX(-b.v * 0.012);
}

/* ---------- CAMERA ---------- */
const camTarget = new THREE.Vector3();
function updateCamera(dt) {
  const fwd = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
  if (state.mode === "attract") {
    const out = new THREE.Vector3(state.pos.x - center.x, 0, state.pos.z - center.y).normalize();
    const desired = state.pos.clone().addScaledVector(fwd, -18).addScaledVector(out, 14).add(new THREE.Vector3(0, 6, 0));
    camera.position.lerp(desired, 1 - Math.pow(0.02, dt));
    camTarget.lerp(state.pos.clone().lerp(new THREE.Vector3(center.x, 60, center.y), 0.3), 1 - Math.pow(0.02, dt));
    camera.lookAt(camTarget);
    return;
  }
  if (state.fpv) {
    camera.position.copy(state.pos).add(new THREE.Vector3(0, 0.1, 0)).addScaledVector(fwd, 0.6);
    camera.lookAt(camera.position.clone().addScaledVector(fwd, 10).add(new THREE.Vector3(0, -state.camPitch * 4 + 0.8, 0)));
    return;
  }
  const dist = state.mode === "follow" ? 15 : 9;
  const desired = state.pos.clone()
    .addScaledVector(fwd, -Math.cos(state.camPitch) * dist)
    .add(new THREE.Vector3(0, Math.sin(state.camPitch) * dist + 1.2, 0));
  desired.y = Math.max(desired.y, terrainAt(desired.x, desired.z) + 1, roofAt(desired.x, desired.z) + 1);
  camera.position.lerp(desired, 1 - Math.pow(0.0005, dt));
  const look = state.mode === "follow" ? state.follow.pos.clone().addScaledVector(fwd, 6) : state.pos.clone().addScaledVector(fwd, 4);
  camTarget.lerp(look, 1 - Math.pow(0.0001, dt));
  camera.lookAt(camTarget);
}

/* ---------- RACE ---------- */
function clearHeight(target, from) {
  let h = 0;
  for (let t = 0.3; t <= 1.35; t += 0.05) {
    const x = target.x + (from.x - target.x) * t, z = target.z + (from.z - target.z) * t;
    h = Math.max(h, terrainAt(x, z) + 15, roofAt(x, z) + 12);
  }
  return h;
}
function startRace() {
  stopFollow();
  const a = rings[0].position, b = rings[1]?.position || a;
  const dir = new THREE.Vector3().subVectors(a, b).setY(0).normalize();
  state.pos.copy(a).addScaledVector(dir, 70);
  state.pos.y = Math.max(a.y, clearHeight(a, state.pos));
  state.vel.set(0, 0, 0);
  state.yaw = Math.atan2(state.pos.x - a.x, state.pos.z - a.z);
  state.race = { idx: 0, start: performance.now(), penalty: 0 };
  $("race").hidden = false;
  toast("🏁 Race started! Fly uphill through the campus rings.");
  highlightRings();
}
function highlightRings() {
  rings.forEach((r, i) => {
    const active = state.race && i === state.race.idx;
    const next = state.race && i === state.race.idx + 1;
    r.material.opacity = active ? 0.95 : next ? 0.55 : state.race ? 0.12 : 0.35;
    r.material.emissiveIntensity = active ? 2.2 : 0.8;
    r.scale.setScalar(active ? 1.15 : 1);
  });
}
const fmt = (ms) => {
  const s = ms / 1000;
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${(s % 60).toFixed(1).padStart(4, "0")}`;
};
function updateRace() {
  const r = state.race;
  if (rings[r.idx].position.distanceTo(state.pos) < 10) {
    r.idx++;
    if (r.idx >= rings.length) {
      const total = performance.now() - r.start + r.penalty * 1000;
      const best = +localStorage.getItem("cuhk-race-best") || Infinity;
      if (total < best) localStorage.setItem("cuhk-race-best", total);
      toast(`🏆 Finished in ${fmt(total)}${total < best ? " — new record!" : ""}`, 5000);
      state.race = null;
      $("race").hidden = true;
      highlightRings();
      return;
    }
    toast(`✅ Checkpoint ${r.idx}/${rings.length}`, 1200);
    highlightRings();
  }
  const best = +localStorage.getItem("cuhk-race-best");
  $("race").innerHTML = `CP <b>${r.idx + 1}/${rings.length}</b> · <b>${fmt(performance.now() - r.start + r.penalty * 1000)}</b>${best ? ` · Best ${fmt(best)}` : ""}`;
}

/* ---------- HUD ---------- */
let toastTimer;
function toast(msg, ms = 2000) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), ms);
}

function pip(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, z1] = poly[i], [x2, z2] = poly[j];
    if ((z1 > z) !== (z2 > z) && x < ((x2 - x1) * (z - z1)) / (z2 - z1) + x1) inside = !inside;
  }
  return inside;
}
function locationName(p) {
  const nearGate = piazza && Math.hypot(p.x - piazza.x, p.z - piazza.z) < 120;
  if (geo.campus && !nearGate && !pip(p.x, p.z, geo.campus)) return "沙田 Sha Tin";
  let best = null, bd = 60;
  for (const l of labels) {
    if (!(l.zh || l.en) || l.c === "bus") continue;
    const d = Math.hypot(l.x - p.x, l.z - p.z) - l.r * 0.5;
    if (d < bd) { bd = d; best = l; }
  }
  if (best) return `${bd < 5 ? "Above" : "Near"} ${best.zh} ${best.en}`.trim();
  if (geo.campus && pip(p.x, p.z, geo.campus)) return "香港中文大學 CUHK campus";
  return "沙田 Sha Tin";
}

/* vector minimap: terrain shading, ground cover, roads, buildings */
const MINI = 0.5;
const [miniBase, miniG] = makeCanvas(Math.ceil((AX1 - AX0) * MINI), Math.ceil((AZ1 - AZ0) * MINI));
function drawMiniBase() {
  miniG.fillStyle = "#24485c";
  miniG.fillRect(0, 0, miniBase.width, miniBase.height);
  for (const t of tiles) {
    const [c, g] = makeCanvas(t.nx, t.nz);
    const img = g.createImageData(t.nx, t.nz);
    for (let k = 0; k < t.heights.length; k++) {
      const h = t.heights[k];
      const sea = h < 0.6;
      const l = Math.min(1, h / 300);
      img.data.set(sea ? [36, 72, 92, 255] : [48 + l * 60, 72 + l * 50, 46 + l * 30, 255], k * 4);
    }
    g.putImageData(img, 0, 0);
    miniG.drawImage(c, (t.x0 - AX0) * MINI, (t.z0 - AZ0) * MINI, 750 * MINI, 600 * MINI);
  }
  const P = (x, z) => [(x - AX0) * MINI, (z - AZ0) * MINI];
  const fills = { water: "#2d6f8a", pool: "#4fc3dd", lawn: "#5f8f45", stadium: "#5f8f45", track: "#b0473a", plaza: "#9c968c", parking: "#6b6d72", urban: "#6f6d66" };
  for (const a of world.areas) {
    const f = fills[a.k] || (a.k.startsWith("pitch") ? "#4f9a4a" : null);
    if (!f) continue;
    miniG.fillStyle = f;
    miniG.beginPath();
    a.pts.forEach(([x, z], i) => (i ? miniG.lineTo(...P(x, z)) : miniG.moveTo(...P(x, z))));
    miniG.fill();
  }
  miniG.lineCap = "round";
  for (const r of world.roads) {
    const big = ["main", "oneway", "motorway"].includes(r.mat);
    miniG.strokeStyle = big ? "#e8e2d0" : r.mat === "service" ? "#c9c4b6" : "rgba(220,170,150,.7)";
    miniG.lineWidth = Math.max(0.8, r.w * MINI);
    miniG.beginPath();
    r.pts.forEach(([x, z], i) => (i ? miniG.lineTo(...P(x, z)) : miniG.moveTo(...P(x, z))));
    miniG.stroke();
  }
  const [rc, rg] = makeCanvas(roof.nx, roof.nz);
  const img = rg.createImageData(roof.nx, roof.nz);
  for (let k = 0; k < roof.h.length; k++) if (roof.h[k] > 0) img.data.set([226, 222, 212, 255], k * 4);
  rg.putImageData(img, 0, 0);
  miniG.drawImage(rc, (roof.x0 - AX0) * MINI, (roof.z0 - AZ0) * MINI, roof.nx * roof.cell * MINI, roof.nz * roof.cell * MINI);
}
const mini = $("minimap").getContext("2d");
function drawMinimap() {
  const W = mini.canvas.width, view = 420 * MINI;
  mini.clearRect(0, 0, W, W);
  mini.save();
  mini.beginPath();
  mini.arc(W / 2, W / 2, W / 2, 0, Math.PI * 2);
  mini.clip();
  mini.fillStyle = "#24485c";
  mini.fillRect(0, 0, W, W);
  const mx = (state.pos.x - AX0) * MINI, mz = (state.pos.z - AZ0) * MINI;
  mini.drawImage(miniBase, mx - view / 2, mz - view / 2, view, view, 0, 0, W, W);
  const s = W / view;
  const toMini = (x, z) => [W / 2 + (x - state.pos.x) * MINI * s, W / 2 + (z - state.pos.z) * MINI * s];
  if (buses) for (const b of buses.buses) {
    const [x, y] = toMini(b.pos.x, b.pos.z);
    if (x < -10 || y < -10 || x > W + 10 || y > W + 10) continue;
    mini.fillStyle = b.route.colour;
    mini.strokeStyle = "#000";
    mini.lineWidth = 1.5;
    mini.beginPath();
    mini.arc(x, y, b === state.follow ? 6 : 4, 0, Math.PI * 2);
    mini.fill();
    mini.stroke();
  }
  if (state.race) {
    const r = rings[state.race.idx].position;
    mini.fillStyle = "#3dffa2";
    mini.beginPath();
    mini.arc(...toMini(r.x, r.z), 5, 0, Math.PI * 2);
    mini.fill();
  }
  mini.translate(W / 2, W / 2);
  mini.rotate(-state.yaw);
  mini.fillStyle = "#fff";
  mini.strokeStyle = "#000";
  mini.beginPath();
  mini.moveTo(0, -9); mini.lineTo(6, 7); mini.lineTo(0, 3); mini.lineTo(-6, 7);
  mini.closePath();
  mini.fill();
  mini.stroke();
  mini.restore();
}

let hudT = 0;
function updateHud(dt) {
  hudT -= dt;
  if (hudT > 0) return;
  hudT = 0.1;
  const g = Math.max(terrainAt(state.pos.x, state.pos.z), 0);
  const spd = state.mode === "follow" ? state.follow.v : state.vel.length();
  $("hud-alt").textContent = `${(state.pos.y - g).toFixed(0)} m AGL · ${state.pos.y.toFixed(0)} mPD`;
  $("hud-spd").textContent = (spd * 3.6).toFixed(0);
  $("hud-loc").textContent = locationName(state.pos);
  if (state.mode === "follow") {
    const b = state.follow;
    $("bus-info").innerHTML = `<span class="bus-ref" style="background:${b.route.colour};display:inline-grid;width:30px;height:30px;font-size:1rem;margin-right:8px;vertical-align:middle">${b.route.ref}</span><b>${b.route.short}</b><br>${buses.status(b)}`;
  }
  drawMinimap();
  if (picker.kind === "bus" && !$("picker").hidden && (pickerT = (pickerT + 1) % 15) === 0) renderPicker();
}
let pickerT = 0;

/* ---------- MODES ---------- */
function spawnAt(p) {
  const ang = Math.atan2(p.z - center.y, p.x - center.x) || Math.PI / 2;
  const r = Math.max(55, p.r + 45);
  const pos = new THREE.Vector3(p.x + Math.cos(ang) * r, 0, p.z + Math.sin(ang) * r);
  pos.y = Math.max(p.top + 22, clearHeight(p, pos));
  while (collides(pos)) pos.y += 6;
  return { pos, yaw: Math.atan2(pos.x - p.x, pos.z - p.z) };
}
// Campus front door: hover low over University Station Piazza, looking up into campus.
function spawnFrontDoor() {
  if (!piazza) return spawnAt(places[0]);
  const dir = new THREE.Vector2(center.x - piazza.x, center.y - piazza.z).normalize();
  const pos = new THREE.Vector3(piazza.x - dir.x * 30, 0, piazza.z - dir.y * 30);
  let y = terrainAt(pos.x, pos.z) + 14;
  for (let t = 0; t <= 60; t += 4) {
    const x = pos.x + dir.x * t, z = pos.z + dir.y * t;
    if (t <= 20) y = Math.max(y, roofAt(x, z) + 6);
  }
  pos.y = y;
  while (collides(pos)) pos.y += 3;
  return { pos, yaw: Math.atan2(-dir.x, -dir.y) };
}
function enterPilot(spawn) {
  state.mode = "pilot";
  state.follow = null;
  $("bus-info").hidden = true;
  document.body.classList.add("piloting");
  $("hud").hidden = false;
  const s = spawn || spawnFrontDoor();
  state.pos.copy(s.pos);
  state.yaw = s.yaw;
  state.vel.set(0, 0, 0);
  camera.position.copy(state.pos).add(new THREE.Vector3(Math.sin(state.yaw) * 9, 4, Math.cos(state.yaw) * 9));
  camTarget.copy(state.pos);
  labelT = 0;
  highlightRings();
  canvas.focus();
  resize();
}
function exitPilot() {
  state.mode = "attract";
  state.race = null;
  state.follow = null;
  $("race").hidden = true;
  $("bus-info").hidden = true;
  $("hud").hidden = true;
  document.body.classList.remove("piloting");
  highlightRings();
  labelT = 0;
  resize();
}
function toggleCam() { state.fpv = !state.fpv; drone.visible = !state.fpv; toast(state.fpv ? "🎥 FPV camera" : "🎥 Chase camera", 1000); }
function toggleNight() {
  state.night = !state.night;
  const n = state.night;
  skyUniforms.top.value.set(n ? 0x050a1c : 0x5e9bd6);
  skyUniforms.bottom.value.set(n ? 0x1d2342 : 0xcfdde8);
  scene.fog.color.set(n ? 0x141a33 : 0xcfdde8);
  hemi.intensity = n ? 0.22 : 1.1;
  sun.intensity = n ? 0.3 : 2.2;
  sun.color.set(n ? 0x8fa8ff : 0xfff1dc);
  night.value = n ? 1 : 0;
  if (train) train.glass.emissiveIntensity = n ? 0.9 : 0;
  streets?.setNight(n);
  buses?.setNight(n);
  renderer.toneMappingExposure = n ? 1.3 : 1;
  $("btn-night").textContent = n ? "☀️ Day" : "🌙 Night";
}

$("fly-btn").addEventListener("click", () => enterPilot());
$("btn-exit").addEventListener("click", exitPilot);
$("btn-race").addEventListener("click", startRace);
$("btn-cam").addEventListener("click", toggleCam);
$("btn-night").addEventListener("click", toggleNight);
$("btn-bus").addEventListener("click", () => buses && toggleFollow());
$("btn-teleport").addEventListener("click", () => openPicker("spot"));

/* ---------- PICKER: teleport to a spot / choose a bus to ride ---------- */
const picker = { kind: null, cat: "all" };
const distLabel = (x, z) => {
  const d = Math.hypot(x - state.pos.x, z - state.pos.z);
  return d < 1000 ? `${Math.round(d)} m` : `${(d / 1000).toFixed(1)} km`;
};
function openPicker(kind) {
  if (!buses) return;
  if (!$("picker").hidden && picker.kind === kind) return closePicker();
  if (state.mode === "attract") enterPilot();
  picker.kind = kind;
  picker.cat = "all";
  $("picker-title").textContent = kind === "spot" ? "📍 Teleport to a spot 傳送" : "🚌 Choose a bus to ride 揀巴士";
  $("picker-search").value = "";
  $("picker-search").placeholder = kind === "spot" ? "Search spots 搜尋地點… e.g. Library, 新亞" : "Search route or stop 搜尋路線 / 站…";
  $("picker-chips").innerHTML = kind === "spot"
    ? [`<button class="chip active" data-c="all">All 全部</button>`, ...Object.keys(CAT).filter((c) => counts[c]).map((c) => `<button class="chip" data-c="${c}">${CAT[c].zh} ${CAT[c].en}</button>`)].join("")
    : "";
  $("picker").hidden = false;
  renderPicker();
  $("picker-search").focus();
}
function closePicker() {
  $("picker").hidden = true;
  picker.kind = null;
  canvas.focus();
}
function renderPicker() {
  const q = $("picker-search").value.trim().toLowerCase();
  const list = $("picker-list");
  const top = list.scrollTop;
  if (picker.kind === "spot") {
    list.innerHTML = places.map((p, i) => [p, i])
      .filter(([p]) => (picker.cat === "all" || p.c === picker.cat) && (!q || `${p.zh} ${p.en}`.toLowerCase().includes(q)))
      .slice(0, 200)
      .map(([p, i]) => {
        const cat = CAT[p.c] || CAT.landmark;
        return `<button class="pick" data-i="${i}"><span class="dot" style="background:${cat.color}"></span>
          <span>${p.zh || p.en}<small>${p.zh ? p.en : ""}${p.zh && p.en ? " · " : ""}${cat.en} · ${distLabel(p.x, p.z)}</small></span></button>`;
      }).join("") || `<small class="pick">No spots match 找不到</small>`;
  } else if (picker.kind === "bus") {
    const all = buses.buses.slice().sort((a, b) => a.pos.distanceToSquared(state.pos) - b.pos.distanceToSquared(state.pos));
    const rows = all.filter((b) => !q || `${b.route.ref} ${b.route.short} ${b.route.en} ${buses.status(b)}`.toLowerCase().includes(q));
    list.innerHTML = (q ? "" : `<button class="pick" data-b="${all[0].id}"><span class="bus-ref" style="background:#00e5ff">⌖</span><span>Nearest bus 最近的巴士<small>Route ${all[0].route.ref} · ${distLabel(all[0].pos.x, all[0].pos.z)}</small></span></button>`)
      + rows.map((b) => `<button class="pick" data-b="${b.id}"><span class="bus-ref" style="background:${b.route.colour}">${b.route.ref}</span>
          <span>${b.route.short}<small>${buses.status(b)} · ${distLabel(b.pos.x, b.pos.z)}</small></span></button>`).join("");
  }
  list.scrollTop = top;
}
$("picker-search").addEventListener("input", renderPicker);
$("picker-close").addEventListener("click", closePicker);
$("picker-chips").addEventListener("click", (e) => {
  const c = e.target.closest(".chip");
  if (!c) return;
  picker.cat = c.dataset.c;
  $("picker-chips").querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === c));
  renderPicker();
});
$("picker-list").addEventListener("click", (e) => {
  const btn = e.target.closest(".pick");
  if (!btn) return;
  if (btn.dataset.i !== undefined) {
    const p = places[+btn.dataset.i];
    closePicker();
    stopFollow();
    enterPilot(spawnAt(p));
    toast(`📍 ${p.zh} ${p.en}`);
  } else if (btn.dataset.b !== undefined) {
    const b = buses.buses.find((x) => x.id === +btn.dataset.b);
    closePicker();
    followBus(b);
  }
});

/* ---------- PLACES (filter + search) ---------- */
const placesEl = $("places");
placesEl.innerHTML = places.map((p, i) => {
  const cat = CAT[p.c] || CAT.landmark;
  return `<button class="place" data-i="${i}" data-c="${p.c}">
    <span class="place-tag" style="background:${cat.color}">${cat.zh} ${cat.en}</span>
    <span class="place-zh">${p.zh || p.en}</span>
    <span class="place-en">${p.zh ? p.en : ""}</span>
    <span class="place-meta">…</span>
  </button>`;
}).join("");
let placeCat = "all";
const counts = places.reduce((m, p) => ((m[p.c] = (m[p.c] || 0) + 1), m), {});
$("place-filters").innerHTML = [`<button class="chip active" data-c="all">All 全部<i>${places.length}</i></button>`,
  ...Object.keys(CAT).filter((c) => counts[c]).map((c) => `<button class="chip" data-c="${c}">${CAT[c].en} ${CAT[c].zh}<i>${counts[c]}</i></button>`)].join("");
function filterPlaces() {
  const q = $("place-search").value.trim().toLowerCase();
  placesEl.querySelectorAll(".place").forEach((el) => {
    const p = places[+el.dataset.i];
    const okCat = placeCat === "all" || p.c === placeCat;
    const okQ = !q || `${p.zh} ${p.en}`.toLowerCase().includes(q);
    el.hidden = !(okCat && okQ);
  });
}
$("place-filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  placeCat = b.dataset.c;
  $("place-filters").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
  filterPlaces();
});
$("place-search").addEventListener("input", filterPlaces);
filterPlaces();
placesEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".place");
  if (!btn) return;
  const p = places[+btn.dataset.i];
  window.scrollTo({ top: 0 });
  enterPilot(spawnAt(p));
  toast(`📍 ${p.zh} ${p.en}`);
});

function renderBusRoutes() {
  const el = $("bus-routes");
  el.innerHTML = buses.routes.map((r, i) => `
    <button class="bus-route" data-i="${i}">
      <span class="bus-ref" style="background:${r.colour}">${r.ref}</span>
      <span><b>${r.short}</b><span>${(r.len / 1000).toFixed(1)} km · ${r.stops.length} stops · ${buses.buses.filter((b) => b.route === r).length} bus${buses.buses.filter((b) => b.route === r).length > 1 ? "es" : ""}</span></span>
    </button>`).join("");
  el.addEventListener("click", (e) => {
    const btn = e.target.closest(".bus-route");
    if (!btn) return;
    const r = buses.routes[+btn.dataset.i];
    const b = buses.buses.find((x) => x.route === r);
    window.scrollTo({ top: 0 });
    enterPilot({ pos: b.pos.clone().add(new THREE.Vector3(0, 12, 0)), yaw: b.yaw + Math.PI });
    followBus(b);
  });
}

/* ---------- LOOP ---------- */
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

async function init() {
  const status = async (msg) => { loaderText.textContent = msg; await tick(); };
  roof = { ...geo.roof, h: asType(await gunzip(geo.roof.h), Uint16Array) };
  deck = { ...geo.roof, h: asType(await gunzip(geo.deck.h), Uint16Array) };
  await status("Reading terrain…");
  for (const t of geo.tiles) await decodeTerrain(t);
  Object.assign(world, decodeStreets(geo));
  for (let i = 0; i < tiles.length; i++) {
    await status(`Painting ground & buildings… ${i + 1}/${tiles.length}`);
    await buildTile(tiles[i]);
  }
  await status("Laying roads, paths and bridges…");
  streets = buildStreets(world, scene);
  rooftopClutter(scene, buildingGeos, roofAt);
  buildPitchDecals(world, scene, geo.campus);
  buildPavilions(scene, geo, world);
  buildCars(scene, world);
  await status("Planting trees…");
  forest = await buildForest(scene, await gunzip(geo.trees.data), geo.trees.n);
  await status("Students heading to class…");
  sports = buildSports(scene, world, { campus: geo.campus });
  students = buildStudents(scene, geo, world, { athletes: sports.athletes, stops: stopSites(geo) });
  await status("Starting the shuttle buses…");
  buses = buildBuses(scene, geo, world, places);
  const lakeAt = (x, z) => {
    for (const a of world.areas) {
      if (a.k !== "water" || x < a.bb[0] || x > a.bb[2] || z < a.bb[1] || z > a.bb[3] || !pip(x, z, a.pts)) continue;
      return Math.min(...a.pts.map(([px, pz]) => terrainAt(px, pz))) + 0.25;
    }
    return null;
  };
  props = buildProps(scene, geo, world, lakeAt);
  buildTrain();
  drawMiniBase();
  renderBusRoutes();
  window.__cuhk = { state, camera, scene, renderer, buses, students, sports, terrainAt };

  const peak = Math.max(...tiles.map((t) => t.heights.reduce((a, b) => Math.max(a, b), 0)));
  $("stat-peak").textContent = `${peak.toFixed(0)} m`;
  $("stat-spots").textContent = places.length;
  $("stat-trees").textContent = geo.trees.n.toLocaleString();
  $("stat-students").textContent = students.count.toLocaleString();
  $("stat-buses").textContent = `${buses.buses.length} · ${buses.routes.length} routes`;
  placesEl.querySelectorAll(".place-meta").forEach((el, i) => {
    el.textContent = `ground ${terrainAt(places[i].x, places[i].z).toFixed(0)} mPD`;
  });

  const clock = new THREE.Clock();
  updateAttract(0);
  camera.position.set(center.x + 900, 420, center.y + 700);
  camTarget.set(center.x, 60, center.y);
  let elapsed = 0;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible && state.mode === "attract") return;
    elapsed += dt;
    buses.update(dt, students);
    if (state.mode === "pilot") updatePilot(dt);
    else if (state.mode === "follow") updateFollow(dt);
    else updateAttract(dt);
    drone.position.copy(state.pos);
    for (const p of rotors) p.rotation.y += dt * 60;
    const blink = Math.sin(performance.now() / 120) > 0.3;
    ledMats.forEach((m, i) => (m.visible = i < 2 || blink));
    rings.forEach((r) => (r.rotation.z += dt * 0.6));
    updateTrain(dt);
    updateCamera(dt);
    forest.update(dt, camera.position, elapsed);
    sports.update(dt);
    students.update(dt, camera.position, false, buses.buses);
    props.update(elapsed);
    animateWater(elapsed);
    const focus = state.mode === "attract" ? new THREE.Vector3(center.x, 0, center.y) : state.pos;
    updateLabels(dt, focus);
    sun.target.position.copy(focus);
    sun.position.copy(sun.target.position).add(SUN_OFFSET);
    if (state.mode !== "attract") updateHud(dt);
    renderer.render(scene, camera);
  });
  loaderEl.classList.add("done");
}

init().catch((e) => {
  loaderText.textContent = "3D failed to load: " + e.message;
  console.error(e);
});
