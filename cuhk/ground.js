import * as THREE from "three";
import { canvasTex, detailNoiseTex, makeCanvas, rand, roadTextures, speckle, waterNormalTex } from "./textures.js";
export { Bucket };

export const GROUND_PX = 1.6; // ground texture pixels per metre

const AREA_COLORS = {
  urban: "#aaa69b", wood: "#4a5a2f", scrub: "#6a7543", rock: "#8b867b", sand: "#d2c39c", dirt: "#94795a",
  cemetery: "#8a9474", lawn: "#6c9441", flowerbed: "#5f7f38", stadium: "#669a43", parking: "#6a6563", plaza: "#ada89c",
  playground: "#b0553f", track: "#c8504a", "pitch:soccer": "#5a9a3c", "pitch:athletics": "#c8504a",
  "pitch:basketball": "#bf5443", "pitch:tennis": "#3d7a6a", "pitch:volleyball": "#a8553f", "pitch:badminton": "#3f6f8f",
  "pitch:netball": "#a8553f", "pitch:handball": "#3f6f8f", "pitch:other": "#669a4c", water: "#2f5a60", pool: "#46b2c8",
};
const ROAD_UNDER = { main: "#4e5257", oneway: "#4e5257", motorway: "#46484c", service: "#55575b", crossing: "#4e5257",
  paving: "#a0705e", plaza: "#ada89c", cycle: "#7c4a40", path: "#8a7660", steps: "#a9a59c" };
const LIFT = { path: 0.12, plaza: 0.13, paving: 0.16, cycle: 0.17, steps: 0.18, service: 0.2, main: 0.24, oneway: 0.24, motorway: 0.26, crossing: 0.28 };
const PAVING_TILE = { paving: 1.6, plaza: 4, cycle: 2, path: 2, steps: 1, concrete: 3 };

export function decodeFlat(a) {
  const out = [];
  for (let i = 0; i < a.length; i += 2) out.push([a[i] / 10, a[i + 1] / 10]);
  return out;
}
function bbox(pts) {
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (const [x, z] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  return [x0, z0, x1, z1];
}

/* ---------- polyline helpers shared with buses / walkers ---------- */
export function resample(pts, step) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step));
    for (let k = 1; k <= n; k++) out.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
  }
  return out;
}

// Surface height along a polyline: terrain on the ground, LandsD deck heights (or a straight ramp) on bridges.
export function profile(P, bridge, world) {
  const Y = P.map(([x, z]) => world.terrainAt(x, z));
  if (!bridge) return Y;
  const D = P.map(([x, z], i) => {
    const d = world.deckAt(x, z);
    return d > Y[i] + 1.2 ? d : NaN;
  });
  D[0] = isNaN(D[0]) ? Y[0] : D[0];
  D[D.length - 1] = isNaN(D.at(-1)) ? Y.at(-1) : D.at(-1);
  for (let i = 1; i < D.length - 1; i++) {
    if (!isNaN(D[i])) continue;
    let j = i;
    while (isNaN(D[j])) j++;
    for (let k = i; k < j; k++) D[k] = D[i - 1] + ((D[j] - D[i - 1]) * (k - i + 1)) / (j - i + 1);
    i = j;
  }
  const S = D.slice();
  for (let i = 1; i < D.length - 1; i++) S[i] = (D[i - 1] + 2 * D[i] + D[i + 1]) / 4;
  return S;
}

/* ---------- geometry buckets ---------- */
class Bucket {
  constructor() { this.pos = []; this.uv = []; this.idx = []; }
  get n() { return this.pos.length / 3; }
  quad(a, b, c, d) { this.idx.push(a, c, b, b, c, d); }
  box(x, y, z, sx, sy, sz, yaw = 0) {
    const cs = Math.cos(yaw), sn = Math.sin(yaw);
    const v = (dx, dy, dz) => [x + dx * cs + dz * sn, y + dy, z - dx * sn + dz * cs];
    const faces = [
      [[-1, -1, 1], [1, -1, 1], [-1, 1, 1], [1, 1, 1]], [[1, -1, -1], [-1, -1, -1], [1, 1, -1], [-1, 1, -1]],
      [[-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1]], [[1, -1, 1], [1, -1, -1], [1, 1, 1], [1, 1, -1]],
      [[-1, 1, 1], [1, 1, 1], [-1, 1, -1], [1, 1, -1]],
    ];
    for (const f of faces) {
      const b = this.n;
      for (const [i, j, k] of f) {
        this.pos.push(...v((i * sx) / 2, j > 0 ? sy : 0, (k * sz) / 2));
        this.uv.push((i + 1) / 2, ((j + 1) / 2) * sy / 3);
      }
      this.quad(b, b + 1, b + 2, b + 3);
    }
  }
  mesh(mat, { shadow = true } = {}) {
    if (!this.idx.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.n > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    m.castShadow = shadow;
    return m;
  }
}

function normalsOf(P) {
  return P.map((_, i) => {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1;
    return [-dz / L, dx / L];
  });
}

// Ribbon across [s0, s1] metres from the centreline.
function ribbon(B, P, N, Y, s0, s1, lift, { cols = 1, uMeters = false, tile = 1, vTile = 12, world, follow = true } = {}) {
  const base = B.n;
  let along = 0;
  for (let i = 0; i < P.length; i++) {
    if (i) along += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    for (let c = 0; c <= cols; c++) {
      const s = s0 + ((s1 - s0) * c) / cols;
      const x = P[i][0] + N[i][0] * s, z = P[i][1] + N[i][1] * s;
      const y = (follow ? Math.max(world.terrainAt(x, z), Y[i] - 0.6) : Y[i]) + lift;
      B.pos.push(x, y, z);
      B.uv.push(uMeters ? s / tile : c / cols, along / (uMeters ? tile : vTile));
    }
  }
  const w = cols + 1;
  for (let i = 0; i < P.length - 1; i++) for (let c = 0; c < cols; c++) {
    const a = base + i * w + c;
    B.quad(a, a + w, a + 1, a + w + 1); // winding faces up
  }
}

// Vertical strip along an edge (bridge sides, parapets, kerbs).
function wall(B, P, N, Y, s, yBot, yTop) {
  const base = B.n;
  let along = 0;
  for (let i = 0; i < P.length; i++) {
    if (i) along += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    const x = P[i][0] + N[i][0] * s, z = P[i][1] + N[i][1] * s;
    B.pos.push(x, Y[i] + yBot, z, x, Y[i] + yTop, z);
    B.uv.push(along / 3, 0, along / 3, (yTop - yBot) / 3);
  }
  for (let i = 0; i < P.length - 1; i++) {
    const a = base + i * 2;
    B.quad(a, a + 2, a + 1, a + 3);
  }
}

/* ---------- ground texture per tile ---------- */
export function orientedFrame(pts) {
  let best = 0, ang = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1], L = Math.hypot(dx, dz);
    if (L > best) { best = L; ang = Math.atan2(dz, dx); }
  }
  const c = Math.cos(-ang), s = Math.sin(-ang);
  const loc = pts.map(([x, z]) => [x * c - z * s, x * s + z * c]);
  const [x0, z0, x1, z1] = bbox(loc);
  return { ang, x0, z0, x1, z1 };
}

function drawAreaDetail(g, k, pts, S, toPx, R) {
  const path = () => { g.beginPath(); pts.forEach(([x, z], i) => { const [px, pz] = toPx(x, z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); }); g.closePath(); };
  path();
  g.fillStyle = AREA_COLORS[k];
  g.fill();
  const isPitch = k.startsWith("pitch") || k === "track" || k === "parking" || k === "lawn" || k === "plaza" || k === "pool";
  if (!isPitch) {
    if (k === "flowerbed") {
      g.save();
      path();
      g.clip();
      const [x0, z0, x1, z1] = bbox(pts.map(([x, z]) => toPx(x, z)));
      for (let i = 0; i < ((x1 - x0) * (z1 - z0)) / 12; i++) {
        g.fillStyle = ["#d9475b", "#f2c14e", "#e88bbd", "#ffffff"][(R() * 4) | 0];
        g.fillRect(x0 + R() * (x1 - x0), z0 + R() * (z1 - z0), 2, 2);
      }
      g.restore();
    }
    return;
  }
  const f = orientedFrame(pts);
  g.save();
  path();
  g.clip();
  const [cx, cz] = toPx(0, 0);
  g.translate(cx, cz);
  g.rotate(f.ang);
  g.scale(S, S);
  const W = f.x1 - f.x0, H = f.z1 - f.z0;
  g.lineWidth = 0.24; // thinner than ~0.4 px aliases into dashes at GROUND_PX
  g.strokeStyle = "rgba(255,255,255,.9)";
  if (k === "pitch:soccer" || (k === "pitch:other" && W * H > 900)) {
    // mowing stripes across the long axis
    for (let i = 0, x = f.x0; x < f.x1; x += 5.5, i++) {
      g.fillStyle = i % 2 ? "rgba(255,255,230,.1)" : "rgba(0,30,0,.07)";
      g.fillRect(x, f.z0, 5.5, H);
    }
  }
  if (k === "pitch:other" && W * H <= 900) {
    // small hard court on a red surround
    const m = 1.2;
    g.fillStyle = "#bf5443";
    g.fillRect(f.x0, f.z0, W, H);
    g.fillStyle = "#3f8a68";
    g.fillRect(f.x0 + m, f.z0 + m, W - 2 * m, H - 2 * m);
  }
  if (k === "pitch:basketball") {
    const m = Math.min(1.5, Math.min(W, H) * 0.06);
    g.fillStyle = "#3b6fb6";
    g.fillRect(f.x0 + m, f.z0 + m, W - 2 * m, H - 2 * m);
    g.fillStyle = "rgba(255,255,255,.08)";
    const mx = (f.x0 + f.x1) / 2, mz = (f.z0 + f.z1) / 2;
    for (const s of [1, -1]) { const gx = s > 0 ? f.x0 + m : f.x1 - m; g.fillRect(s > 0 ? gx : gx - 5.8, mz - 2.45, 5.8, 4.9); }
  }
  if (k === "lawn") {
    g.fillStyle = "rgba(255,255,255,.06)";
    for (let x = f.x0; x < f.x1; x += 6) g.fillRect(x, f.z0, 3, H);
  } else if (k === "plaza") {
    g.strokeStyle = "rgba(90,85,78,.35)";
    g.lineWidth = 0.06;
    for (let x = Math.floor(f.x0); x < f.x1; x += 2) { g.beginPath(); g.moveTo(x, f.z0); g.lineTo(x, f.z1); g.stroke(); }
    for (let z = Math.floor(f.z0); z < f.z1; z += 2) { g.beginPath(); g.moveTo(f.x0, z); g.lineTo(f.x1, z); g.stroke(); }
  } else if (k === "parking") {
    g.strokeStyle = "rgba(240,240,236,.85)";
    for (let x = f.x0 + 1; x < f.x1; x += 2.5) { g.beginPath(); g.moveTo(x, f.z0 + 0.5); g.lineTo(x, f.z0 + 5.5); g.moveTo(x, f.z1 - 0.5); g.lineTo(x, f.z1 - 5.5); g.stroke(); }
  } else if (k === "pool") {
    g.strokeStyle = "#f4f4f0"; g.lineWidth = 0.8;
    g.strokeRect(f.x0, f.z0, W, H);
    g.strokeStyle = "rgba(20,60,120,.5)"; g.lineWidth = 0.2;
    for (let z = f.z0 + 2.5; z < f.z1 - 1; z += 2.5) { g.beginPath(); g.moveTo(f.x0 + 1, z); g.lineTo(f.x1 - 1, z); g.stroke(); }
  } else if (k === "track" || k === "pitch:athletics") {
    const cxl = (f.x0 + f.x1) / 2, czl = (f.z0 + f.z1) / 2;
    g.strokeStyle = "rgba(255,255,255,.55)";
    for (let l = 0; l < 7; l++) {
      const inset = 0.6 + l * 1.22, rr = Math.max(1, H / 2 - inset);
      g.beginPath();
      g.moveTo(f.x0 + H / 2, czl - rr);
      g.lineTo(f.x1 - H / 2, czl - rr);
      g.arc(f.x1 - H / 2, czl, rr, -Math.PI / 2, Math.PI / 2);
      g.lineTo(f.x0 + H / 2, czl + rr);
      g.arc(f.x0 + H / 2, czl, rr, Math.PI / 2, Math.PI * 1.5);
      g.stroke();
    }
    g.fillStyle = "#5c9a40";
    const inner = H / 2 - 9.2;
    // infield grass between the bends; the D areas stay red (courts / jumps)
    if (inner > 5) g.fillRect(f.x0 + H / 2, czl - inner, W - H, inner * 2);
    void cxl;
  } else {
    const m = Math.min(1.5, Math.min(W, H) * 0.06);
    g.strokeRect(f.x0 + m, f.z0 + m, W - 2 * m, H - 2 * m);
    const mx = (f.x0 + f.x1) / 2, mz = (f.z0 + f.z1) / 2;
    g.beginPath(); g.moveTo(mx, f.z0 + m); g.lineTo(mx, f.z1 - m); g.stroke();
    if (k === "pitch:soccer") {
      g.beginPath(); g.arc(mx, mz, Math.min(9.15, H / 5), 0, Math.PI * 2); g.stroke();
      for (const s of [1, -1]) { const gx = s > 0 ? f.x0 + m : f.x1 - m; g.strokeRect(s > 0 ? gx : gx - 16.5, mz - 20, 16.5, 40); }
    } else if (k === "pitch:basketball") {
      g.beginPath(); g.arc(mx, mz, 1.8, 0, Math.PI * 2); g.stroke();
      for (const s of [1, -1]) { const gx = s > 0 ? f.x0 + m : f.x1 - m; g.beginPath(); g.arc(gx, mz, 6.75, -Math.PI / 2, Math.PI / 2, s < 0); g.stroke(); g.strokeRect(s > 0 ? gx : gx - 5.8, mz - 2.45, 5.8, 4.9); }
    } else if (k === "pitch:tennis") {
      g.beginPath(); g.moveTo(f.x0 + m, mz); g.lineTo(f.x1 - m, mz); g.stroke();
    }
  }
  g.restore();
}

export function paintGround(tile, geo, world, roofGrid) {
  const S = GROUND_PX;
  const W = Math.round(750 * S), H = Math.round(600 * S);
  const [c, g] = makeCanvas(W, H);
  const R = rand(tile.name.length * 977 + tile.x0);
  const toPx = (x, z) => [(x - tile.x0) * S, (z - tile.z0) * S];
  g.fillStyle = "#55653a";
  g.fillRect(0, 0, W, H);
  speckle(g, W, H, 900, ["#4b5b31", "#61723e", "#596a37", "#6b7a45", "#485629", "#73784a"], 4, 34, 0.35, R);
  const tb = [tile.x0 - 5, tile.z0 - 5, tile.x0 + 755, tile.z0 + 605];
  const overlaps = (b) => b[0] < tb[2] && b[2] > tb[0] && b[1] < tb[3] && b[3] > tb[1];
  const water = [];
  for (const a of world.areas) {
    if (!overlaps(a.bb)) continue;
    if (a.k === "water" || a.k === "pool") water.push(a);
    drawAreaDetail(g, a.k, a.pts, S, toPx, R);
  }
  // paved aprons around buildings (from the roof grid), dilated ~3 m
  {
    const r = roofGrid, i0 = Math.floor((tile.x0 - r.x0) / r.cell), j0 = Math.floor((tile.z0 - r.z0) / r.cell);
    const nx = Math.ceil(750 / r.cell), nz = Math.ceil(600 / r.cell);
    const [mc, mg] = makeCanvas(nx, nz);
    const img = mg.createImageData(nx, nz);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const gi = i0 + i, gj = j0 + j;
      if (gi >= 0 && gj >= 0 && gi < r.nx && gj < r.nz && r.h[gj * r.nx + gi] > 0) img.data[(j * nx + i) * 4 + 3] = 255;
    }
    mg.putImageData(img, 0, 0);
    const [dc, dg] = makeCanvas(nx, nz);
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1], [2, 0], [-2, 0], [0, 2], [0, -2]]) dg.drawImage(mc, dx, dy);
    dg.globalCompositeOperation = "source-in";
    dg.fillStyle = "#b9b4a9";
    dg.fillRect(0, 0, nx, nz);
    g.imageSmoothingEnabled = true;
    g.drawImage(dc, 0, 0, nx * r.cell * S, nz * r.cell * S);
  }
  // road beds under the 3D ribbons, so seams read as road rather than grass
  g.lineCap = "round";
  g.lineJoin = "round";
  for (const pass of [0, 1]) {
    for (const rd of world.roads) {
      if (rd.bridge || !overlaps(rd.bb)) continue;
      if (pass === 0 && !rd.sidewalk) continue;
      g.strokeStyle = pass === 0 ? ROAD_UNDER.paving : ROAD_UNDER[rd.mat] || "#666";
      g.lineWidth = (rd.w + (pass === 0 ? 4.4 : 0.8)) * S;
      g.beginPath();
      rd.pts.forEach(([x, z], i) => { const [px, pz] = toPx(x, z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); });
      g.stroke();
    }
  }
  for (const a of water) drawAreaDetail(g, a.k, a.pts, S, toPx, R);
  const tex = canvasTex(c, { repeat: false, aniso: world.maxAniso });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return { tex, canvas: c };
}

/* ---------- sharp overlays for sports grounds (the tile texture is too coarse for court lines) ---------- */
const DECAL_ORDER = ["track", "pitch:other", "pitch:soccer", "pitch:athletics", "pitch:basketball", "pitch:tennis", "pitch:volleyball", "pitch:badminton", "pitch:netball", "pitch:handball"];
export function buildPitchDecals(world, scene, campus) {
  let n = 0;
  for (const a of world.areas) {
    const lvl = DECAL_ORDER.indexOf(a.k);
    if (lvl < 0 || (campus && !a.pts.some(([x, z]) => inPoly(x, z, campus)))) continue;
    const f0 = orientedFrame(a.pts);
    const c = Math.cos(-f0.ang), s = Math.sin(-f0.ang);
    const loc = a.pts.map(([x, z]) => [x * c - z * s, x * s + z * c]);
    const [x0, z0, x1, z1] = bbox(loc).map((v, i) => v + (i < 2 ? -1 : 1));
    const W = x1 - x0, H = z1 - z0;
    if (W * H < 60 || W * H > 40000) continue;
    const S = Math.min(10, Math.sqrt(1.6e6 / (W * H)));
    const [cv, g] = makeCanvas(Math.ceil(W * S), Math.ceil(H * S));
    drawAreaDetail(g, a.k, loc, S, (x, z) => [(x - x0) * S, (z - z0) * S], rand(n + 3));
    const tex = canvasTex(cv, { repeat: false, aniso: world.maxAniso });
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    const nu = Math.max(1, Math.ceil(W / 3)), nv = Math.max(1, Math.ceil(H / 3));
    const pos = [], uv = [], idx = [];
    const ca = Math.cos(f0.ang), sa = Math.sin(f0.ang);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = x0 + (W * i) / nu, v = z0 + (H * j) / nv;
      const x = u * ca - v * sa, z = u * sa + v * ca;
      pos.push(x, world.terrainAt(x, z) + 0.05 + lvl * 0.012, z);
      uv.push(i / nu, 1 - j / nv);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const p = j * (nu + 1) + i;
      idx.push(p, p + nu + 1, p + 1, p + 1, p + nu + 1, p + nu + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -1 - lvl, polygonOffsetUnits: -1 }));
    m.receiveShadow = true;
    scene.add(m);
    n++;
  }
  return n;
}

/* ---------- terrain material: painted ground + detail + HK shotcrete slopes ---------- */
const detailTex = detailNoiseTex();
export function terrainMaterial(groundTex) {
  const mat = new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.95 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uDetail = { value: detailTex };
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWP; varying vec3 vWN;")
      .replace("#include <fog_vertex>", "#include <fog_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform sampler2D uDetail;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        float d1 = texture2D(uDetail, vWP.xz / 7.0).r;
        float d2 = texture2D(uDetail, vWP.xz / 43.0 + 0.37).r;
        diffuseColor.rgb *= (0.8 + 0.4 * d1) * (0.88 + 0.24 * d2);
        float slope = 1.0 - normalize(vWN).y;
        float patchy = texture2D(uDetail, vWP.xz / 260.0).r;
        float chunam = smoothstep(0.45, 0.55, slope) * smoothstep(0.58, 0.63, patchy);
        vec2 gp = fract(vec2(vWP.x + vWP.z, vWP.y) / 1.7) - 0.5;
        float hole = 1.0 - smoothstep(0.05, 0.08, length(gp));
        vec3 cc = vec3(0.5, 0.49, 0.44) * (0.85 + 0.25 * d1) * (1.0 - 0.6 * hole);
        diffuseColor.rgb = mix(diffuseColor.rgb, cc, chunam);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.43, 0.39, 0.3) * (0.8 + 0.4 * d1), smoothstep(0.5, 0.75, slope) * (1.0 - chunam) * 0.65);`);
  };
  return mat;
}

/* ---------- water ---------- */
const waterNormal = waterNormalTex();
waterNormal.repeat.set(0.05, 0.05);
export function waterMaterial(color, { opacity = 1 } = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: 0.12, metalness: 0.05, normalMap: waterNormal, normalScale: new THREE.Vector2(0.35, 0.35),
    transparent: opacity < 1, opacity, side: THREE.DoubleSide,
  });
}
export function animateWater(t) {
  waterNormal.offset.set(t * 0.004, t * 0.0027);
}

function waterMeshes(world, scene) {
  const lake = waterMaterial(0x355f5e), pool = waterMaterial(0x3fb4cc);
  for (const a of world.areas) {
    if (a.k !== "water" && a.k !== "pool") continue;
    const pts = a.pts.map(([x, z]) => new THREE.Vector2(x, z));
    if (pts.length < 3) continue;
    const tris = THREE.ShapeUtils.triangulateShape(pts, []);
    const hs = a.pts.map(([x, z]) => world.terrainAt(x, z));
    const [cx, cz] = [(a.bb[0] + a.bb[2]) / 2, (a.bb[1] + a.bb[3]) / 2];
    let y = a.k === "pool" ? Math.max(...hs) + 0.12 : Math.min(...hs) + 0.25;
    const rt = world.roofAt(cx, cz);
    if (a.k === "pool" && rt > world.terrainAt(cx, cz) + 2) y = rt + 0.1;
    if (y < 0.4) continue; // the sea plane covers it
    const pos = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => pos.set([p.x, y, p.y], i * 3));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(pts.flatMap((p) => [p.x, p.y])), 2));
    g.setIndex(tris.flat());
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, a.k === "pool" ? pool : lake);
    m.receiveShadow = true;
    scene.add(m);
  }
}

/* ---------- roads, pavements, bridges, covered walkways, lamps ---------- */
export function buildStreets(world, scene) {
  const tex = roadTextures();
  for (const [k, t] of Object.entries(tex)) {
    t.anisotropy = world.maxAniso;
    void k;
  }
  const mats = {};
  const mk = (k, opts = {}) => (mats[k] = new THREE.MeshStandardMaterial({ map: tex[k], roughness: 0.92, ...opts }));
  ["main", "oneway", "service", "motorway", "crossing", "paving", "plaza", "cycle", "path", "steps"].forEach((k) => mk(k));
  mk("concrete", { side: THREE.DoubleSide, roughness: 0.85 });
  const B = Object.fromEntries(Object.keys(mats).map((k) => [k, new Bucket()]));
  const canopy = new Bucket();
  const lamps = [];
  let bridgeLen = 0;

  for (const rd of world.roads) {
    const step = rd.w > 5 ? 2.5 : 2;
    const P = resample(rd.pts, step);
    if (P.length < 2) continue;
    const N = normalsOf(P);
    const Y = profile(P, rd.bridge, world);
    const lift = rd.bridge ? 0.06 : LIFT[rd.mat] ?? 0.2;
    const follow = !rd.bridge;
    const meters = PAVING_TILE[rd.mat] !== undefined;
    const cols = Math.max(1, Math.ceil(rd.w / 3));
    ribbon(B[rd.mat] || B.service, P, N, Y, -rd.w / 2, rd.w / 2, lift, { cols, uMeters: meters, tile: PAVING_TILE[rd.mat], world, follow });
    const sideW = 2.0;
    for (const [flag, sgn] of [[4, -1], [8, 1]]) {
      if (!(rd.flags & flag)) continue;
      const s0 = sgn * (rd.w / 2), s1 = sgn * (rd.w / 2 + sideW);
      ribbon(B.paving, P, N, Y, Math.min(s0, s1), Math.max(s0, s1), lift + 0.14, { cols: 1, uMeters: true, tile: 1.6, world, follow });
      wall(B.concrete, P, N, Y.map((y, i) => (follow ? Math.max(world.terrainAt(P[i][0] + N[i][0] * s0, P[i][1] + N[i][1] * s0), y - 0.6) : y)), s0, lift - 0.05, lift + 0.15);
    }
    if (rd.bridge) {
      bridgeLen += P.length * step;
      const half = rd.w / 2 + (rd.flags & 12 ? sideW : 0);
      ribbon(B.concrete, P, N, Y, -half - 0.3, half + 0.3, -0.9, { cols: 1, uMeters: true, tile: 3, world, follow: false });
      for (const s of [-half - 0.3, half + 0.3]) wall(B.concrete, P, N, Y, s, -0.9, 1.1);
      for (let i = 0; i < P.length; i += Math.round(22 / step)) {
        const gnd = world.terrainAt(P[i][0], P[i][1]);
        const h = Y[i] - 0.9 - gnd;
        if (h > 2.5) B.concrete.box(P[i][0], gnd, P[i][1], Math.min(rd.w, 2.2), h, 1.4, Math.atan2(N[i][0], N[i][1]));
      }
    }
    if (rd.flags & 2) {
      const h = 2.9, half = rd.w / 2 + 0.5;
      ribbon(canopy, P, N, Y, -half, half, h, { cols: 1, uMeters: true, tile: 3, world, follow: false });
      for (let i = 0; i < P.length; i += 3) for (const s of [-half + 0.2, half - 0.2]) {
        const x = P[i][0] + N[i][0] * s, z = P[i][1] + N[i][1] * s;
        canopy.box(x, Y[i], z, 0.16, h, 0.16);
      }
    }
    if ((rd.mat === "main" || rd.mat === "oneway" || rd.mat === "motorway") && !rd.bridge) {
      let acc = (rd.pts[0][0] * 7 + rd.pts[0][1] * 3) % 30;
      for (let i = 1; i < P.length; i++) {
        acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (acc < 32) continue;
        acc = 0;
        const side = lamps.length % 2 ? 1 : -1, s = side * (rd.w / 2 + (rd.flags & 12 ? 1.6 : 0.6));
        const x = P[i][0] + N[i][0] * s, z = P[i][1] + N[i][1] * s;
        lamps.push([x, world.terrainAt(x, z), z, Math.atan2(-N[i][0] * side, -N[i][1] * side)]);
      }
    }
  }
  for (const [k, b] of Object.entries(B)) {
    const m = b.mesh(mats[k], { shadow: k === "concrete" });
    if (m) scene.add(m);
  }
  const cm = canopy.mesh(new THREE.MeshStandardMaterial({ color: 0xd8dad6, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide }));
  if (cm) scene.add(cm);

  waterMeshes(world, scene);

  // street lamps: pole + arm, and an emissive head that glows at night
  const pole = new THREE.CylinderGeometry(0.07, 0.11, 8, 6).translate(0, 4, 0);
  const arm = new THREE.BoxGeometry(0.08, 0.08, 1.6).translate(0, 7.9, 0.75);
  const head = new THREE.BoxGeometry(0.35, 0.14, 0.6).translate(0, 7.85, 1.5);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x6b7075, metalness: 0.6, roughness: 0.4 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xffd9a0, emissiveIntensity: 0 });
  const mPole = new THREE.InstancedMesh(pole, poleMat, lamps.length);
  const mArm = new THREE.InstancedMesh(arm, poleMat, lamps.length);
  const mHead = new THREE.InstancedMesh(head, headMat, lamps.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  lamps.forEach(([x, y, z, yaw], i) => {
    m4.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, yaw), one);
    mPole.setMatrixAt(i, m4); mArm.setMatrixAt(i, m4); mHead.setMatrixAt(i, m4);
  });
  mPole.castShadow = true;
  scene.add(mPole, mArm, mHead);

  return {
    lamps: lamps.length, bridgeLen,
    setNight(n) { headMat.emissiveIntensity = n ? 3 : 0; },
  };
}

/* ---------- decoding road/area data ---------- */
export function inPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, z1] = poly[i], [x2, z2] = poly[j];
    if ((z1 > z) !== (z2 > z) && x < ((x2 - x1) * (z - z1)) / (z2 - z1) + x1) inside = !inside;
  }
  return inside;
}

export function decodeStreets(geo) {
  const mats = geo.roadMats;
  const roads = geo.roads.map(([mi, w10, flags, lanes, layer, flat]) => {
    const pts = decodeFlat(flat);
    let mat = mats[mi] || "service", w = w10 / 10;
    // campus roads carry shuttle buses both ways: draw them as two-lane roads with a centre line
    if (mat === "oneway" && geo.campus && pts.some(([x, z]) => inPoly(x, z, geo.campus))) {
      mat = "main";
      w = Math.max(w, 6.5);
    }
    return { mat, w, flags, lanes, layer, bridge: !!(flags & 1), sidewalk: !!(flags & 12), pts, bb: bbox(pts).map((v, i) => v + (i < 2 ? -10 : 10)) };
  });
  const areas = geo.areas.map(([k, flat]) => {
    const pts = decodeFlat(flat);
    return { k, pts, bb: bbox(pts) };
  });
  return { roads, areas };
}
