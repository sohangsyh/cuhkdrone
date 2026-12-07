import * as THREE from "three";
import data from "./data/tinyiu.json";

const $ = (id) => document.getElementById(id);
const canvas = $("world");
const loaderEl = $("loader");

const named = data.buildings.filter((b) => b.en && b.estate);
const towers = data.buildings.filter((b) => b.estate && b.kind === "residential");
const estateCenter = towers.reduce((a, b) => a.add(new THREE.Vector2(b.c[0], b.c[1])), new THREE.Vector2()).divideScalar(towers.length);

/* ---------- RENDERER / SCENE ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const maxAniso = renderer.capabilities.getMaxAnisotropy();

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfe9f3, 350, 1300);
const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 5000);

const hemi = new THREE.HemisphereLight(0xdbe8ff, 0x6b6450, 1.0);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 1200 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.6;
scene.add(sun, sun.target);
const SUN_OFFSET = new THREE.Vector3(-260, 420, 180);

const skyUniforms = { top: { value: new THREE.Color(0x5e9bd6) }, bottom: { value: new THREE.Color(0xdfe9f3) } };
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(3000, 32, 16),
  new THREE.ShaderMaterial({
    uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 2.5, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, h), 1.0); }",
  })
);
scene.add(sky);

/* ---------- FACADE TEXTURES (real-world scale) ---------- */
function makeCanvas(size = 512) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return [c, c.getContext("2d")];
}
function toTex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = maxAniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function facade({ wall, slab, glass, cols, rows, win, ac, band, shop }) {
  const [c, g] = makeCanvas();
  const [lc, l] = makeCanvas();
  l.fillStyle = "#000";
  l.fillRect(0, 0, 512, 512);
  g.fillStyle = wall;
  g.fillRect(0, 0, 512, 512);
  const cw = 512 / cols, ch = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * ch;
    g.fillStyle = slab;
    g.fillRect(0, y, 512, ch * 0.08);
    if (band) { g.fillStyle = band; g.fillRect(0, y + ch * 0.08, 512, ch * 0.04); }
    for (let k = 0; k < cols; k++) {
      const x = k * cw;
      const [wx, wy, ww, wh] = [x + cw * win[0], y + ch * win[1], cw * win[2], ch * win[3]];
      const grd = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
      grd.addColorStop(0, glass[0]);
      grd.addColorStop(1, glass[1]);
      g.fillStyle = grd;
      g.fillRect(wx, wy, ww, wh);
      g.strokeStyle = "rgba(255,255,255,.85)";
      g.lineWidth = 3;
      g.strokeRect(wx, wy, ww, wh);
      g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.stroke();
      if (ac && Math.random() < 0.45) {
        g.fillStyle = "#d4d4d0";
        g.fillRect(wx + ww * 0.1, wy + wh + 4, ww * 0.35, ch * 0.12);
        g.fillStyle = "#9a9a96";
        g.fillRect(wx + ww * 0.15, wy + wh + 8, ww * 0.25, 2);
      }
      if (Math.random() < 0.38) {
        l.fillStyle = Math.random() < 0.75 ? "#ffcf8a" : "#cfe6ff";
        l.globalAlpha = 0.6 + Math.random() * 0.4;
        l.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        l.globalAlpha = 1;
      }
    }
  }
  if (shop) {
    const sh = 512 * 0.55;
    g.fillStyle = "#2b3a46";
    g.fillRect(0, 512 - sh, 512, sh);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = ["#c0392b", "#f39c12", "#16a085", "#2980b9"][i];
      g.fillRect(i * 128 + 8, 512 - sh, 112, 40);
      l.fillStyle = ["#ff6b5a", "#ffc04d", "#3dffd0", "#6ab8ff"][i];
      l.fillRect(i * 128 + 8, 512 - sh, 112, 40);
      g.fillStyle = "rgba(180,210,230,.35)";
      g.fillRect(i * 128 + 14, 512 - sh + 56, 100, sh - 64);
      l.fillStyle = "#f7e2b5";
      l.fillRect(i * 128 + 14, 512 - sh + 56, 100, sh - 64);
    }
  }
  return { map: toTex(c), emissiveMap: toTex(lc) };
}

const FACADES = {
  residential: { tile: [12, 11.2], ...facade({ wall: "#e7e1d2", slab: "#cbc3ae", glass: ["#4c6276", "#8aa2b5"], cols: 4, rows: 4, win: [0.14, 0.26, 0.72, 0.5], ac: true }) },
  school: { tile: [12, 14.4], ...facade({ wall: "#f3f2ed", slab: "#3a78b5", glass: ["#4f6b80", "#9bb6c8"], cols: 3, rows: 4, win: [0.05, 0.3, 0.9, 0.45], band: "#e3e7ea" }) },
  retail: { tile: [16, 5.5], ...facade({ wall: "#d9ccb2", slab: "#b9a98a", glass: ["#41525e", "#7b93a3"], cols: 4, rows: 1, win: [0.1, 0.08, 0.8, 0.22], shop: true }) },
  other: { tile: [9, 7.2], ...facade({ wall: "#cfc9bd", slab: "#b3ac9d", glass: ["#4f5e69", "#8797a3"], cols: 3, rows: 2, win: [0.2, 0.3, 0.6, 0.4] }) },
};
FACADES.roof = FACADES.other;

const wallMats = {};
for (const [k, f] of Object.entries(FACADES)) {
  wallMats[k] = new THREE.MeshStandardMaterial({
    map: f.map, emissiveMap: f.emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.85,
  });
}
const roofMat = new THREE.MeshStandardMaterial({ color: 0x9c9890, roughness: 0.95 });

/* ---------- GEOMETRY BUILDER ---------- */
class Builder {
  constructor() { this.p = []; this.n = []; this.uv = []; }
  tri(a, b, c, n, ua = [0, 0], ub = [0, 0], uc = [0, 0]) {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cr = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; }
    this.p.push(...a, ...b, ...c);
    this.n.push(...n, ...n, ...n);
    this.uv.push(...ua, ...ub, ...uc);
  }
  quad(a, b, c, d, n, ua, ub, uc, ud) { this.tri(a, b, c, n, ua, ub, uc); this.tri(a, c, d, n, ua, uc, ud); }
  polygon(poly, y, up = true) {
    const contour = poly.map(([x, z]) => new THREE.Vector2(x, z));
    const n = [0, up ? 1 : -1, 0];
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(contour, [])) {
      const v = [poly[i], poly[j], poly[k]];
      this.tri([v[0][0], y, v[0][1]], [v[1][0], y, v[1][1]], [v[2][0], y, v[2][1]], n,
        [v[0][0] / 10, v[0][1] / 10], [v[1][0] / 10, v[1][1] / 10], [v[2][0] / 10, v[2][1] / 10]);
    }
  }
  ribbon(pts, w, y) {
    const h = w / 2;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const len = Math.hypot(bx - ax, bz - az) || 1;
      const ox = (-(bz - az) / len) * h, oz = ((bx - ax) / len) * h;
      this.quad([ax + ox, y, az + oz], [bx + ox, y, bz + oz], [bx - ox, y, bz - oz], [ax - ox, y, az - oz], [0, 1, 0]);
      if (i > 0) {
        for (let s = 0; s < 8; s++) {
          const t0 = (s / 8) * Math.PI * 2, t1 = ((s + 1) / 8) * Math.PI * 2;
          this.tri([ax, y, az], [ax + Math.cos(t0) * h, y, az + Math.sin(t0) * h], [ax + Math.cos(t1) * h, y, az + Math.sin(t1) * h], [0, 1, 0]);
        }
      }
    }
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeBoundingSphere();
    return new THREE.Mesh(g, mat);
  }
}

function signedArea(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length];
    a += x1 * z2 - x2 * z1;
  }
  return a / 2;
}

function pip(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, z1] = poly[i], [x2, z2] = poly[j];
    if ((z1 > z) !== (z2 > z) && x < ((x2 - x1) * (z - z1)) / (z2 - z1) + x1) inside = !inside;
  }
  return inside;
}

/* ---------- BUILDINGS ---------- */
const wallBuilders = Object.fromEntries(Object.keys(FACADES).map((k) => [k, new Builder()]));
const roofBuilder = new Builder();
const roofBoxes = [];
for (const b of data.buildings) {
  const [tw, th] = FACADES[b.kind].tile;
  const wb = wallBuilders[b.kind];
  const sign = signedArea(b.poly) > 0 ? 1 : -1;
  let u = 0;
  b.bbox = [Infinity, Infinity, -Infinity, -Infinity];
  for (let i = 0; i < b.poly.length; i++) {
    const [ax, az] = b.poly[i], [bx, bz] = b.poly[(i + 1) % b.poly.length];
    b.bbox = [Math.min(b.bbox[0], ax), Math.min(b.bbox[1], az), Math.max(b.bbox[2], ax), Math.max(b.bbox[3], az)];
    const len = Math.hypot(bx - ax, bz - az);
    if (len < 0.01) continue;
    const n = [((bz - az) / len) * sign, 0, (-(bx - ax) / len) * sign];
    const u0 = u / tw, u1 = (u + len) / tw, v0 = 0, v1 = (b.h - b.min) / th;
    wb.quad([ax, b.min, az], [bx, b.min, bz], [bx, b.h, bz], [ax, b.h, az], n, [u0, v0], [u1, v0], [u1, v1], [u0, v1]);
    u += len;
  }
  roofBuilder.polygon(b.poly, b.h);
  if (b.kind === "residential" && b.h > 40 && pip(b.c[0], b.c[1], b.poly)) roofBoxes.push(b);
}
for (const [k, wb] of Object.entries(wallBuilders)) {
  if (!wb.p.length) continue;
  const m = wb.mesh(wallMats[k]);
  m.castShadow = m.receiveShadow = true;
  scene.add(m);
}
const roofs = roofBuilder.mesh(roofMat);
roofs.castShadow = roofs.receiveShadow = true;
scene.add(roofs);

// lift machine rooms + water tanks on the towers
const plant = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xd9d3c4, roughness: 0.9 }), roofBoxes.length * 2);
plant.castShadow = true;
const m4 = new THREE.Matrix4();
roofBoxes.forEach((b, i) => {
  m4.compose(new THREE.Vector3(b.c[0], b.h + 3.5, b.c[1]), new THREE.Quaternion(), new THREE.Vector3(9, 7, 9));
  plant.setMatrixAt(i * 2, m4);
  m4.compose(new THREE.Vector3(b.c[0], b.h + 8.5, b.c[1]), new THREE.Quaternion(), new THREE.Vector3(6, 3, 6));
  plant.setMatrixAt(i * 2 + 1, m4);
});
scene.add(plant);

/* ---------- GROUND, AREAS, ROADS, RAIL ---------- */
const ground = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: 0x8d8c84, roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const estateB = new Builder();
estateB.polygon(data.estate, 0.03);
const estateFloor = estateB.mesh(new THREE.MeshStandardMaterial({ color: 0xb3ab9c, roughness: 1 }));
estateFloor.receiveShadow = true;
scene.add(estateFloor);

const areaColors = { green: 0x6f9a52, pitch: 0x3f8f63, water: 0x4f86a8, paved: 0x9d9a92 };
const areaY = { green: 0.08, pitch: 0.1, water: 0.06, paved: 0.07 };
const areaB = Object.fromEntries(Object.keys(areaColors).map((k) => [k, new Builder()]));
for (const a of data.areas) {
  try { areaB[a.cls].polygon(a.poly, areaY[a.cls]); } catch { /* skip degenerate polygons */ }
}
for (const [k, b] of Object.entries(areaB)) {
  if (!b.p.length) continue;
  const m = b.mesh(new THREE.MeshStandardMaterial({ color: areaColors[k], roughness: k === "water" ? 0.2 : 1 }));
  m.receiveShadow = true;
  scene.add(m);
}

const roadB = new Builder(), footB = new Builder();
for (const r of data.roads) (r.foot ? footB : roadB).ribbon(r.pts, r.w, r.foot ? 0.2 : 0.15);
const roadMesh = roadB.mesh(new THREE.MeshStandardMaterial({ color: 0x45474b, roughness: 0.95 }));
const footMesh = footB.mesh(new THREE.MeshStandardMaterial({ color: 0xc9c2b2, roughness: 1 }));
roadMesh.receiveShadow = footMesh.receiveShadow = true;
scene.add(roadMesh, footMesh);

const railB = new Builder(), steelB = new Builder();
for (const r of data.rails) {
  railB.ribbon(r.pts, 3.4, 0.25);
  for (const off of [-0.72, 0.72]) {
    const p = offsetLine(r.pts, off);
    steelB.ribbon(p, 0.12, 0.42);
  }
}
scene.add(railB.mesh(new THREE.MeshStandardMaterial({ color: 0x7a7066, roughness: 1 })));
scene.add(steelB.mesh(new THREE.MeshStandardMaterial({ color: 0xcfd4d8, metalness: 0.8, roughness: 0.3 })));

function offsetLine(pts, d) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] - ((b[1] - a[1]) / len) * d, p[1] + ((b[0] - a[0]) / len) * d];
  });
}

/* ---------- TREES ---------- */
const treePts = [];
const nearBuilding = (x, z) => data.buildings.some((b) => x > b.bbox[0] - 3 && x < b.bbox[2] + 3 && z > b.bbox[1] - 3 && z < b.bbox[3] + 3 && pip(x, z, b.poly));
for (const a of data.areas.filter((a) => a.cls === "green")) {
  const xs = a.poly.map((p) => p[0]), zs = a.poly.map((p) => p[1]);
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  const n = Math.min(120, Math.abs(signedArea(a.poly)) / 140);
  for (let i = 0, tries = 0; i < n && tries < n * 6; tries++) {
    const x = x0 + Math.random() * (x1 - x0), z = z0 + Math.random() * (z1 - z0);
    if (Math.hypot(x, z) > data.radius || !pip(x, z, a.poly) || nearBuilding(x, z)) continue;
    treePts.push([x, z, 0.7 + Math.random() * 0.7]);
    i++;
  }
}
const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.25, 0.35, 1, 6), new THREE.MeshStandardMaterial({ color: 0x5a4636 }), treePts.length);
const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x3f7a3a, roughness: 1, flatShading: true }), treePts.length);
crowns.castShadow = true;
treePts.forEach(([x, z, s], i) => {
  m4.compose(new THREE.Vector3(x, 2 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, 4 * s, s));
  trunks.setMatrixAt(i, m4);
  m4.compose(new THREE.Vector3(x, 5 * s, z), new THREE.Quaternion(), new THREE.Vector3(3 * s, 2.6 * s, 3 * s));
  crowns.setMatrixAt(i, m4);
  crowns.setColorAt(i, new THREE.Color().setHSL(0.27 + Math.random() * 0.06, 0.45, 0.25 + Math.random() * 0.1));
});
scene.add(trunks, crowns);

/* ---------- LABELS & SIGNS ---------- */
function textSprite(zh, en, color = "#00e5ff", scale = 1) {
  const [c, g] = makeCanvas(512);
  c.height = 160;
  g.font = "bold 64px 'PingFang HK','Microsoft JhengHei',sans-serif";
  g.textAlign = "center";
  g.shadowColor = "rgba(0,0,0,.8)";
  g.shadowBlur = 10;
  g.fillStyle = "#fff";
  g.fillText(zh, 256, 70);
  g.font = "600 34px 'Segoe UI',sans-serif";
  g.fillStyle = color;
  g.fillText(en, 256, 125);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.scale.set(32 * scale, 10 * scale, 1);
  s.renderOrder = 10;
  return s;
}
const labels = [];
for (const b of named) {
  const s = textSprite(b.zh, b.en, b.kind === "retail" ? "#ff7fb0" : "#7fe9ff", b.kind === "retail" ? 1.3 : 1);
  s.position.set(b.c[0], b.h + (b.kind === "retail" ? 20 : 22), b.c[1]);
  scene.add(s);
  labels.push(s);
}

// Tin Yiu Plaza neon sign on the roof edge
const plazaB = named.find((b) => b.en === "Tin Yiu Plaza");
const neon = (() => {
  const [c, g] = makeCanvas(1024);
  c.height = 200;
  g.fillStyle = "#1a0b16";
  g.fillRect(0, 0, 1024, 200);
  g.font = "bold 120px 'PingFang HK','Microsoft JhengHei',sans-serif";
  g.textAlign = "center";
  g.fillStyle = "#ff3d8b";
  g.shadowColor = "#ff3d8b";
  g.shadowBlur = 30;
  g.fillText("天耀廣場", 512, 145);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.6, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 5), mat);
  m.position.set(plazaB.c[0], plazaB.h + 3, plazaB.c[1]);
  scene.add(m);
  return m;
})();

// Light Rail stop platforms
const allRailSegs = data.rails.flatMap((r) => r.pts.slice(0, -1).map((p, i) => [p, r.pts[i + 1]]));
let stopYaw = 0;
if (data.lrtStop) {
  const [sx, sz] = data.lrtStop;
  let best = Infinity;
  for (const [a, b] of allRailSegs) {
    const d = Math.hypot((a[0] + b[0]) / 2 - sx, (a[1] + b[1]) / 2 - sz);
    if (d < best) { best = d; stopYaw = Math.atan2(b[0] - a[0], b[1] - a[1]); }
  }
  const stop = new THREE.Group();
  const platMat = new THREE.MeshStandardMaterial({ color: 0xbdb7aa });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x2f6f5e, metalness: 0.3, roughness: 0.6 });
  for (const off of [-4.2, 4.2]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(3, 0.9, 50), platMat);
    p.position.set(off, 0.45, 0);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.25, 30), canopyMat);
    roof.position.set(off, 3.6, 0);
    roof.castShadow = true;
    stop.add(p, roof);
    for (const zz of [-12, 0, 12]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.7), canopyMat);
      post.position.set(off + (off > 0 ? 1 : -1), 2.25, zz);
      stop.add(post);
    }
  }
  stop.position.set(sx, 0, sz);
  stop.rotation.y = stopYaw;
  scene.add(stop);
  const s = textSprite("天耀站", "Tin Yiu Light Rail Stop", "#ffb547", 0.8);
  s.position.set(sx, 14, sz);
  scene.add(s);
  labels.push(s);
}

/* ---------- LIGHT RAIL TRAIN ---------- */
const trainPath = (() => {
  const lines = data.rails.map((r) => r.pts.slice());
  const close = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5;
  let bestLine = [];
  const used = new Set();
  for (let s = 0; s < lines.length; s++) {
    if (used.has(s)) continue;
    used.add(s);
    let line = lines[s].slice();
    let grew = true;
    while (grew) {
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
    const len = line.reduce((acc, p, i) => (i ? acc + Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0), 0);
    if (len > (bestLine.len || 0)) { bestLine = line; bestLine.len = len; }
  }
  return new THREE.CatmullRomCurve3(bestLine.map(([x, z]) => new THREE.Vector3(x, 0.4, z)), false, "centripetal");
})();
const trainLen = trainPath.getLength();
const train = new THREE.Group();
const carMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.4, metalness: 0.2 });
const stripeMat = new THREE.MeshStandardMaterial({ color: 0xe8541e });
const glassMat = new THREE.MeshStandardMaterial({ color: 0x1d2a33, roughness: 0.1, metalness: 0.6, emissive: 0xfff2d0, emissiveIntensity: 0 });
const cars = [];
for (let i = 0; i < 2; i++) {
  const car = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.65, 3.2, 19), carMat);
  body.position.y = 2.2;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.35, 19.05), stripeMat);
  stripe.position.y = 1.2;
  const win = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.1, 17), glassMat);
  win.position.y = 2.7;
  body.castShadow = true;
  car.add(body, stripe, win);
  train.add(car);
  cars.push(car);
}
scene.add(train);
let trainS = 0, trainDir = 1;
function updateTrain(dt) {
  trainS += trainDir * 11 * dt;
  if (trainS > trainLen - 25) { trainS = trainLen - 25; trainDir = -1; }
  if (trainS < 25) { trainS = 25; trainDir = 1; }
  cars.forEach((car, i) => {
    const s = THREE.MathUtils.clamp(trainS - trainDir * i * 19.6, 1, trainLen - 1);
    const p = trainPath.getPointAt(s / trainLen);
    const q = trainPath.getPointAt(Math.min(1, (s + 1) / trainLen));
    car.position.copy(p);
    car.lookAt(q.x, p.y, q.z);
  });
}

/* ---------- CHECKPOINT RINGS ---------- */
const ringGeo = new THREE.TorusGeometry(8, 0.6, 10, 40);
const rings = data.checkpoints.map((cp, i) => {
  const mat = new THREE.MeshStandardMaterial({ color: 0x3dffa2, emissive: 0x3dffa2, emissiveIntensity: 0.8, transparent: true, opacity: 0.35 });
  const r = new THREE.Mesh(ringGeo, mat);
  r.position.set(...cp.p);
  r.rotation.y = Math.atan2(Math.cos(cp.yaw), Math.sin(cp.yaw));
  if (i === data.checkpoints.length - 1) mat.color.set(0xff3d8b), mat.emissive.set(0xff3d8b);
  scene.add(r);
  return r;
});

/* ---------- DRONE ---------- */
const drone = new THREE.Group();
const dBody = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.7), new THREE.MeshStandardMaterial({ color: 0x1b2233, metalness: 0.4, roughness: 0.4 }));
const dCam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.12), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
dCam.position.set(0, -0.05, -0.4);
drone.add(dBody, dCam);
const props = [];
const ledMats = [];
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
  props.push(prop);
}
drone.traverse((o) => { if (o.isMesh) o.castShadow = true; });
drone.scale.setScalar(1.6);
scene.add(drone);

const state = {
  mode: "attract", // attract | pilot
  pos: new THREE.Vector3(),
  vel: new THREE.Vector3(),
  yaw: 0,
  camYaw: 0,
  camPitch: 0.25,
  fpv: false,
  night: false,
  race: null,
  attractT: 0,
};

/* ---------- INPUT ---------- */
const keys = {};
const joy = { lx: 0, ly: 0, rx: 0, ry: 0 };
addEventListener("keydown", (e) => {
  if (state.mode !== "pilot") return;
  if ([" ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) e.preventDefault();
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!keys[k]) {
    if (k === "c") toggleCam();
    if (k === "n") toggleNight();
    if (k === "r") startRace();
    if (k === "Escape") exitPilot();
  }
  keys[k] = true;
});
addEventListener("keyup", (e) => { keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = false; });
addEventListener("blur", () => { for (const k in keys) keys[k] = false; });

let drag = null;
canvas.addEventListener("pointerdown", (e) => {
  if (state.mode !== "pilot" || e.pointerType === "touch") return;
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
  el.addEventListener("pointerdown", (e) => {
    id = e.pointerId;
    const r = el.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    el.setPointerCapture(id);
    move(e);
  });
  const move = (e) => {
    if (e.pointerId !== id) return;
    let dx = (e.clientX - cx) / 50, dy = (e.clientY - cy) / 50;
    const m = Math.hypot(dx, dy);
    if (m > 1) { dx /= m; dy /= m; }
    knob.style.transform = `translate(${dx * 40}px, ${dy * 40}px)`;
    onMove(dx, dy);
  };
  el.addEventListener("pointermove", move);
  const end = (e) => { if (e.pointerId !== id) return; id = null; knob.style.transform = ""; onMove(0, 0); };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}
setupJoystick($("joy-left"), (x, y) => { joy.lx = x; joy.ly = y; });
setupJoystick($("joy-right"), (x, y) => { joy.rx = x; joy.ry = y; });

/* ---------- PHYSICS ---------- */
const tmp = new THREE.Vector3();
function collides(p) {
  if (p.y < 0.6) return "ground";
  for (const b of data.buildings) {
    if (p.y > b.h + 1.2 || p.y < b.min - 1) continue;
    if (p.x < b.bbox[0] - 1.2 || p.x > b.bbox[2] + 1.2 || p.z < b.bbox[1] - 1.2 || p.z > b.bbox[3] + 1.2) continue;
    if (pip(p.x, p.z, b.poly)) return b;
  }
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
  const fwd = tmp.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
  const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
  const acc = new THREE.Vector3()
    .addScaledVector(fwd, fwdIn * 28 * boost)
    .addScaledVector(right, strafeIn * 22 * boost);
  acc.y = upIn * 18;
  state.vel.addScaledVector(acc, dt);
  state.vel.multiplyScalar(Math.pow(0.35, dt));
  const maxH = 24 * boost;
  const hv = Math.hypot(state.vel.x, state.vel.z);
  if (hv > maxH) { state.vel.x *= maxH / hv; state.vel.z *= maxH / hv; }

  const next = state.pos.clone().addScaledVector(state.vel, dt);
  next.y = Math.min(next.y, 320);
  const hit = collides(next);
  if (hit) {
    if (hit === "ground") { next.y = 0.6; state.vel.y = Math.max(0, state.vel.y); state.pos.copy(next); }
    else {
      state.vel.multiplyScalar(-0.35);
      if (bumpCooldown <= 0) { toast(`💥 Bumped into ${hit.zh || "a building"} ${hit.en || ""}`); bumpCooldown = 1.2; if (state.race) state.race.penalty += 2; }
    }
  } else state.pos.copy(next);
  bumpCooldown -= dt;

  const localV = new THREE.Vector3(state.vel.dot(right), 0, state.vel.dot(fwd));
  drone.rotation.set(0, 0, 0);
  drone.rotation.y = state.yaw;
  drone.rotateX(-localV.z * 0.012);
  drone.rotateZ(-localV.x * 0.012);

  if (state.race) updateRace();
}

function updateAttract(dt) {
  state.attractT += dt * 0.07;
  const R = 300, t = state.attractT;
  const x = estateCenter.x + Math.cos(t) * R;
  const z = estateCenter.y + Math.sin(t) * R;
  const y = 125 + Math.sin(t * 3) * 15;
  state.pos.set(x, y, z);
  state.yaw = Math.PI - t;
  drone.rotation.set(0, state.yaw, 0);
  drone.rotateZ(0.12);
}

/* ---------- CAMERA ---------- */
const camTarget = new THREE.Vector3();
function updateCamera(dt) {
  const fwd = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
  if (state.mode === "attract") {
    const out = new THREE.Vector3(state.pos.x - estateCenter.x, 0, state.pos.z - estateCenter.y).normalize();
    const desired = state.pos.clone().addScaledVector(fwd, -16).addScaledVector(out, 10).add(new THREE.Vector3(0, 5, 0));
    camera.position.lerp(desired, 1 - Math.pow(0.02, dt));
    camTarget.lerp(state.pos.clone().lerp(new THREE.Vector3(estateCenter.x, 50, estateCenter.y), 0.25), 1 - Math.pow(0.02, dt));
    camera.lookAt(camTarget);
    return;
  }
  if (state.fpv) {
    camera.position.copy(state.pos).add(new THREE.Vector3(0, 0.1, 0)).addScaledVector(fwd, 0.6);
    camera.lookAt(camera.position.clone().addScaledVector(fwd, 10).add(new THREE.Vector3(0, -state.camPitch * 4 + 0.8, 0)));
    return;
  }
  const dist = 9;
  const desired = state.pos.clone()
    .addScaledVector(fwd, -Math.cos(state.camPitch) * dist)
    .add(new THREE.Vector3(0, Math.sin(state.camPitch) * dist + 1.2, 0));
  if (desired.y < 1) desired.y = 1;
  camera.position.lerp(desired, 1 - Math.pow(0.0005, dt));
  camTarget.lerp(state.pos.clone().addScaledVector(fwd, 4), 1 - Math.pow(0.0001, dt));
  camera.lookAt(camTarget);
}

/* ---------- RACE ---------- */
function startRace() {
  state.pos.set(0, 30, 70);
  state.vel.set(0, 0, 0);
  state.yaw = 0;
  state.race = { idx: 0, start: performance.now(), penalty: 0 };
  $("race").hidden = false;
  toast("🏁 Race started! Fly through the rings around Tin Yiu Estate.");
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
  const ring = rings[r.idx];
  if (ring.position.distanceTo(state.pos) < 9) {
    r.idx++;
    if (r.idx >= rings.length) {
      const total = performance.now() - r.start + r.penalty * 1000;
      const best = +localStorage.getItem("tydr-race-best") || Infinity;
      if (total < best) localStorage.setItem("tydr-race-best", total);
      toast(`🏆 Finished in ${fmt(total)}${total < best ? " — new record!" : ""}`, 5000);
      state.race = null;
      $("race").hidden = true;
      highlightRings();
      return;
    }
    toast(`✅ Checkpoint ${r.idx}/${rings.length}`, 1200);
    highlightRings();
  }
  const best = +localStorage.getItem("tydr-race-best");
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

function locationName(p) {
  for (const b of named) if (pip(p.x, p.z, b.poly)) return `Above ${b.zh} ${b.en}`;
  let best = null, bd = 70;
  for (const b of named) {
    const d = Math.hypot(b.c[0] - p.x, b.c[1] - p.z);
    if (d < bd) { bd = d; best = b; }
  }
  if (best) return `Near ${best.zh} ${best.en}`;
  if (pip(p.x, p.z, data.estate)) return "天耀邨 Tin Yiu Estate";
  return "天水圍 Tin Shui Wai";
}

const MINI_SCALE = 1.2;
const miniBase = (() => {
  const size = Math.ceil(data.radius * 2 * MINI_SCALE);
  const [c, g] = makeCanvas(size);
  const tx = (x) => (x + data.radius) * MINI_SCALE;
  g.fillStyle = "#1a2033";
  g.fillRect(0, 0, size, size);
  g.fillStyle = "rgba(61,255,162,.18)";
  for (const a of data.areas) {
    g.beginPath();
    a.poly.forEach(([x, z], i) => (i ? g.lineTo(tx(x), tx(z)) : g.moveTo(tx(x), tx(z))));
    g.fill();
  }
  g.strokeStyle = "#3b4361";
  g.lineCap = "round";
  for (const r of data.roads) {
    g.lineWidth = r.w * MINI_SCALE;
    g.beginPath();
    r.pts.forEach(([x, z], i) => (i ? g.lineTo(tx(x), tx(z)) : g.moveTo(tx(x), tx(z))));
    g.stroke();
  }
  g.strokeStyle = "#ffb547";
  g.lineWidth = 2;
  for (const r of data.rails) {
    g.beginPath();
    r.pts.forEach(([x, z], i) => (i ? g.lineTo(tx(x), tx(z)) : g.moveTo(tx(x), tx(z))));
    g.stroke();
  }
  for (const b of data.buildings) {
    g.fillStyle = b.estate ? (b.kind === "retail" ? "#ff3d8b" : "#00e5ff") : "#6c7591";
    g.beginPath();
    b.poly.forEach(([x, z], i) => (i ? g.lineTo(tx(x), tx(z)) : g.moveTo(tx(x), tx(z))));
    g.fill();
  }
  return { c, tx };
})();
const mini = $("minimap").getContext("2d");
function drawMinimap() {
  const W = mini.canvas.width, view = 320 * MINI_SCALE;
  const { c, tx } = miniBase;
  mini.clearRect(0, 0, W, W);
  mini.save();
  mini.beginPath();
  mini.arc(W / 2, W / 2, W / 2, 0, Math.PI * 2);
  mini.clip();
  mini.drawImage(c, tx(state.pos.x) - view / 2, tx(state.pos.z) - view / 2, view, view, 0, 0, W, W);
  const s = W / view;
  if (state.race) {
    const r = rings[state.race.idx].position;
    mini.fillStyle = "#3dffa2";
    mini.beginPath();
    mini.arc(W / 2 + (r.x - state.pos.x) * MINI_SCALE * s, W / 2 + (r.z - state.pos.z) * MINI_SCALE * s, 5, 0, Math.PI * 2);
    mini.fill();
  }
  mini.translate(W / 2, W / 2);
  mini.rotate(-state.yaw);
  mini.fillStyle = "#fff";
  mini.beginPath();
  mini.moveTo(0, -9); mini.lineTo(6, 7); mini.lineTo(0, 3); mini.lineTo(-6, 7);
  mini.fill();
  mini.restore();
}

let hudT = 0;
function updateHud(dt) {
  hudT -= dt;
  if (hudT > 0) return;
  hudT = 0.1;
  $("hud-alt").textContent = state.pos.y.toFixed(0);
  $("hud-spd").textContent = (state.vel.length() * 3.6).toFixed(0);
  $("hud-loc").textContent = locationName(state.pos);
  drawMinimap();
}

/* ---------- MODES ---------- */
function enterPilot(spawn) {
  state.mode = "pilot";
  document.body.classList.add("piloting");
  $("hud").hidden = false;
  if (spawn) {
    state.pos.copy(spawn.pos);
    state.yaw = spawn.yaw;
  } else {
    state.pos.set(0, 30, 70);
    state.yaw = 0;
  }
  state.vel.set(0, 0, 0);
  camera.position.copy(state.pos).add(new THREE.Vector3(Math.sin(state.yaw) * 9, 4, Math.cos(state.yaw) * 9));
  camTarget.copy(state.pos);
  highlightRings();
  canvas.focus();
  resize();
}
function exitPilot() {
  state.mode = "attract";
  state.race = null;
  $("race").hidden = true;
  $("hud").hidden = true;
  document.body.classList.remove("piloting");
  highlightRings();
  resize();
}
function toggleCam() { state.fpv = !state.fpv; drone.visible = !state.fpv; toast(state.fpv ? "🎥 FPV camera" : "🎥 Chase camera", 1000); }
function toggleNight() {
  state.night = !state.night;
  const n = state.night;
  skyUniforms.top.value.set(n ? 0x050a1c : 0x5e9bd6);
  skyUniforms.bottom.value.set(n ? 0x1d2342 : 0xdfe9f3);
  scene.fog.color.set(n ? 0x141a33 : 0xdfe9f3);
  hemi.intensity = n ? 0.25 : 1.0;
  sun.intensity = n ? 0.35 : 2.4;
  sun.color.set(n ? 0x8fa8ff : 0xfff1dc);
  for (const m of Object.values(wallMats)) m.emissiveIntensity = n ? 1.1 : 0;
  neon.material.emissiveIntensity = n ? 2.5 : 0.6;
  glassMat.emissiveIntensity = n ? 0.8 : 0;
  renderer.toneMappingExposure = n ? 1.3 : 1;
  $("btn-night").textContent = n ? "☀️ Day" : "🌙 Night";
}

function spawnNear(b) {
  const dir = new THREE.Vector2(b.c[0] - estateCenter.x, b.c[1] - estateCenter.y);
  if (dir.length() < 1) dir.set(0, 1);
  dir.normalize();
  const r = Math.max(b.bbox[2] - b.bbox[0], b.bbox[3] - b.bbox[1]) / 2 + 35;
  const pos = new THREE.Vector3(b.c[0] + dir.x * r, Math.min(60, b.h * 0.6 + 10), b.c[1] + dir.y * r);
  while (collides(pos)) pos.y += 8;
  const yaw = Math.atan2(pos.x - b.c[0], pos.z - b.c[1]);
  return { pos, yaw };
}

$("fly-btn").addEventListener("click", () => enterPilot());
$("btn-exit").addEventListener("click", exitPilot);
$("btn-race").addEventListener("click", startRace);
$("btn-cam").addEventListener("click", toggleCam);
$("btn-night").addEventListener("click", toggleNight);

const places = $("places");
if (places) {
  const list = [...named.filter((b) => b.kind === "retail"), ...named.filter((b) => b.kind !== "retail").sort((a, b) => a.en.localeCompare(b.en))];
  places.innerHTML = list.map((b, i) => `
    <button class="place" data-i="${i}">
      <span class="place-zh">${b.zh}</span>
      <span class="place-en">${b.en}</span>
      <span class="place-meta">${b.kind === "retail" ? "Shopping centre" : `${Math.round((b.h - 2) / 2.8)} storeys`} · ${b.h.toFixed(0)} m</span>
    </button>`).join("");
  places.addEventListener("click", (e) => {
    const btn = e.target.closest(".place");
    if (!btn) return;
    window.scrollTo({ top: 0 });
    enterPilot(spawnNear(list[+btn.dataset.i]));
    toast(`📍 ${list[+btn.dataset.i].zh} ${list[+btn.dataset.i].en}`);
  });
  $("stat-towers").textContent = towers.length;
  $("stat-height").textContent = Math.max(...towers.map((b) => b.h)).toFixed(0) + " m";
  $("stat-buildings").textContent = data.buildings.length;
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

const clock = new THREE.Clock();
updateAttract(0);
camera.position.set(estateCenter.x + 450, 200, estateCenter.y + 300);
camTarget.set(estateCenter.x, 50, estateCenter.y);

renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!visible && state.mode === "attract") return;
  if (state.mode === "pilot") updatePilot(dt); else updateAttract(dt);
  drone.position.copy(state.pos);
  for (const p of props) p.rotation.y += dt * 60;
  const blink = Math.sin(performance.now() / 120) > 0.3;
  ledMats.forEach((m, i) => (m.visible = i < 2 || blink));
  rings.forEach((r) => (r.rotation.z += dt * 0.6));
  updateTrain(dt);
  updateCamera(dt);
  sun.target.position.copy(state.mode === "pilot" ? state.pos : new THREE.Vector3(estateCenter.x, 0, estateCenter.y));
  sun.position.copy(sun.target.position).add(SUN_OFFSET);
  for (const l of labels) {
    const d = camera.position.distanceTo(l.position);
    l.visible = d < 700 && (state.mode === "attract" || d > 45);
  }
  if (state.mode === "pilot") updateHud(dt);
  renderer.render(scene, camera);
});

loaderEl.classList.add("done");
