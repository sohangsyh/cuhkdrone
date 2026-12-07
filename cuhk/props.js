import * as THREE from "three";
import { canvasTex, makeCanvas } from "./textures.js";
import { orientedFrame } from "./ground.js";

const stone = new THREE.MeshStandardMaterial({ color: 0xc9c4b8, roughness: 0.85 });
const granite = new THREE.MeshStandardMaterial({ color: 0x8c8780, roughness: 0.7 });
const bronze = new THREE.MeshStandardMaterial({ color: 0x4a3f30, metalness: 0.7, roughness: 0.4 });
const darkBronze = new THREE.MeshStandardMaterial({ color: 0x3a3632, metalness: 0.6, roughness: 0.45 });
const steel = new THREE.MeshStandardMaterial({ color: 0xa8adb3, metalness: 0.8, roughness: 0.3 });
const signGrey = new THREE.MeshStandardMaterial({ color: 0x8a909a, metalness: 0.5, roughness: 0.4 });
const red = new THREE.MeshStandardMaterial({ color: 0xa4322b, roughness: 0.6 });
const concrete = new THREE.MeshStandardMaterial({ color: 0xd2cfc7, roughness: 0.9 });
const pillarGranite = new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: 0.8 });
const clockGranite = new THREE.MeshStandardMaterial({ color: 0xb4b3b0, roughness: 0.8 });
const gateCream = new THREE.MeshStandardMaterial({ color: 0xe2d5c2, roughness: 0.85 });
const waterJet = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.55, roughness: 0.1, depthWrite: false });
const basinWater = new THREE.MeshStandardMaterial({ color: 0x4f9fb8, roughness: 0.1, metalness: 0.1 });

const mesh = (g, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  return o;
};

function clockFace() {
  const [c, g] = makeCanvas(128);
  g.fillStyle = "#f4f1e8";
  g.beginPath(); g.arc(64, 64, 60, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#222"; g.lineWidth = 5;
  g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.fillStyle = "#222";
    g.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6);
  }
  g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(92, 70); g.stroke();
  return canvasTex(c, { repeat: false });
}

function statue() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6).translate(0, 0.8, 0), granite));
  g.add(mesh(new THREE.CylinderGeometry(0.45, 0.62, 1.7, 10).translate(0, 2.45, 0), bronze)); // robe
  g.add(mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.6, 10).translate(0, 3.55, 0), bronze)); // shoulders
  g.add(mesh(new THREE.SphereGeometry(0.27, 12, 10).translate(0, 4.1, 0), bronze));
  return g;
}

function sculpture(name) {
  const g = new THREE.Group();
  if (/Four Pillars/.test(name)) {
    g.add(mesh(new THREE.BoxGeometry(1.1, 8.92, 1.1).translate(0, 4.46, 0), pillarGranite));
    return g;
  }
  if (/Clock Tower/.test(name)) {
    g.add(mesh(new THREE.BoxGeometry(2.4, 9, 2.4).translate(0, 4.5, 0), clockGranite));
    g.add(mesh(new THREE.ConeGeometry(2.0, 1.6, 4).rotateY(Math.PI / 4).translate(0, 9.8, 0), red));
    const face = new THREE.MeshStandardMaterial({ map: clockFace(), roughness: 0.5 });
    for (let k = 0; k < 4; k++) {
      const p = new THREE.Mesh(new THREE.CircleGeometry(0.85, 24), face);
      const a = (k * Math.PI) / 2;
      p.position.set(Math.sin(a) * 1.22, 7.8, Math.cos(a) * 1.22);
      p.rotation.y = a;
      g.add(p);
    }
    return g;
  }
  if (/The Gate|仲門/.test(name)) {
    g.add(mesh(new THREE.BoxGeometry(0.5, 6, 3).translate(-2, 3, 0), darkBronze));
    g.add(mesh(new THREE.BoxGeometry(0.5, 6, 3).translate(2, 3, 0), darkBronze));
    g.add(mesh(new THREE.BoxGeometry(4.5, 0.5, 3).translate(0, 6.2, 0), darkBronze));
    return g;
  }
  if (/Dragon/.test(name)) {
    g.add(mesh(new THREE.CylinderGeometry(3, 3.2, 0.6, 24).translate(0, 0.3, 0), granite));
    g.add(mesh(new THREE.CylinderGeometry(2.7, 2.7, 0.1, 24).translate(0, 0.6, 0), basinWater));
    g.add(mesh(new THREE.TorusKnotGeometry(0.8, 0.22, 64, 8, 2, 3).translate(0, 2.2, 0), bronze));
    return g;
  }
  // abstract sculpture on a plinth
  g.add(mesh(new THREE.BoxGeometry(1.4, 0.6, 1.4).translate(0, 0.3, 0), granite));
  g.add(mesh(new THREE.TorusKnotGeometry(0.7, 0.2, 64, 8, 2, 3).translate(0, 1.9, 0), /College Sign|女人腳/.test(name) ? signGrey : /家/.test(name) ? bronze : steel));
  return g;
}

function gate() {
  // Chung Chi Gate: three tall concrete slabs standing on a plinth
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(16, 0.6, 4).translate(0, 0.3, 0), stone));
  for (const [x, h] of [[-5.5, 9], [0, 11], [5.5, 9]]) g.add(mesh(new THREE.BoxGeometry(1.2, h, 3.2).translate(x, h / 2 + 0.6, 0), gateCream));
  g.add(mesh(new THREE.BoxGeometry(13, 0.8, 3.4).translate(0, 8.4, 0), gateCream));
  return g;
}

function waterTower() {
  const g = new THREE.Group();
  for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) g.add(mesh(new THREE.BoxGeometry(0.5, 12, 0.5).translate(x, 6, z), concrete));
  g.add(mesh(new THREE.CylinderGeometry(3.6, 3.2, 5, 16).translate(0, 14.5, 0), concrete));
  g.add(mesh(new THREE.ConeGeometry(3.8, 1.2, 16).translate(0, 17.6, 0), granite));
  return g;
}

const jets = [];
function fountain(big) {
  const g = new THREE.Group();
  if (!big) {
    g.add(mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.55, 24).translate(0, 0.27, 0), granite));
    g.add(mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.1, 24).translate(0, 0.5, 0), basinWater));
  }
  const h = big ? 14 : 3;
  const jet = new THREE.Mesh(new THREE.CylinderGeometry(big ? 0.25 : 0.06, big ? 1.4 : 0.5, h, 12, 1, true).translate(0, h / 2, 0), waterJet);
  jet.position.y = big ? 0 : 0.5;
  const crown = new THREE.Mesh(new THREE.SphereGeometry(big ? 2.2 : 0.5, 12, 8), waterJet);
  crown.position.y = jet.position.y + h;
  g.add(jet, crown);
  jets.push({ jet, crown, h, base: jet.position.y, phase: Math.random() * 6 });
  return g;
}

/* Pyramidal Chinese roof over a W x D rectangle: concave slopes and upturned eave corners. */
function chineseRoof(W, D, rise, overhang, mat) {
  const hw = W / 2 + overhang, hd = D / 2 + overhang;
  const ridge = Math.max(0, (W - D) / 2) * 0.6;
  const pos = [], idx = [];
  const NS = 10, NT = 6;
  const sides = [
    [[-hw, hd], [hw, hd], [-ridge, 0], [ridge, 0]], [[hw, hd], [hw, -hd], [ridge, 0], [ridge, 0]],
    [[hw, -hd], [-hw, -hd], [ridge, 0], [-ridge, 0]], [[-hw, -hd], [-hw, hd], [-ridge, 0], [-ridge, 0]],
  ];
  for (const [a, b, ta, tb] of sides) {
    const base = pos.length / 3;
    for (let j = 0; j <= NT; j++) {
      const t = j / NT;
      for (let i = 0; i <= NS; i++) {
        const s = i / NS, sc = s * 2 - 1;
        const ex = a[0] + (b[0] - a[0]) * s, ez = a[1] + (b[1] - a[1]) * s;
        const tx = ta[0] + (tb[0] - ta[0]) * s, tz = ta[1] + (tb[1] - ta[1]) * s;
        const y = rise * t - Math.sin(Math.PI * t) * rise * 0.16 + 0.55 * Math.pow(Math.abs(sc), 5) * (1 - t) ** 2;
        pos.push(ex + (tx - ex) * t, y, ez + (tz - ez) * t);
      }
    }
    for (let j = 0; j < NT; j++) for (let i = 0; i < NS; i++) {
      const p = base + j * (NS + 1) + i;
      idx.push(p, p + 1, p + NS + 1, p + 1, p + NS + 2, p + NS + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return mesh(g, mat);
}

/* Octagonal pyramid roof of radius R (to the eave corners): concave slopes, corners curling up. */
function octagonalRoof(R, rise, mat) {
  const pos = [], idx = [];
  const NS = 8, NT = 6;
  for (let side = 0; side < 8; side++) {
    const a0 = ((side + 0.5) * Math.PI) / 4, a1 = ((side + 1.5) * Math.PI) / 4;
    const a = [Math.cos(a0) * R, Math.sin(a0) * R], b = [Math.cos(a1) * R, Math.sin(a1) * R];
    const base = pos.length / 3;
    for (let j = 0; j <= NT; j++) {
      const t = j / NT;
      for (let i = 0; i <= NS; i++) {
        const s = i / NS, sc = s * 2 - 1;
        const ex = a[0] + (b[0] - a[0]) * s, ez = a[1] + (b[1] - a[1]) * s;
        const y = rise * t - Math.sin(Math.PI * t) * rise * 0.2 + 0.45 * Math.pow(Math.abs(sc), 4) * (1 - t) ** 2;
        pos.push(ex * (1 - t), y, ez * (1 - t));
      }
    }
    for (let j = 0; j < NT; j++) for (let i = 0; i < NS; i++) {
      const p = base + j * (NS + 1) + i;
      idx.push(p, p + NS + 1, p + 1, p + 1, p + NS + 1, p + NS + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return mesh(g, mat);
}

// Lion Pavilion: crimson columns, deep-red beams, green glazed tiles and a green gourd finial.
const pillarRed = new THREE.MeshStandardMaterial({ color: 0xc0182f, roughness: 0.5 });
const beamRed = new THREE.MeshStandardMaterial({ color: 0x7a1730, roughness: 0.55 });
const tileGreen = new THREE.MeshStandardMaterial({ color: 0x6e9478, roughness: 0.45, metalness: 0.1, side: THREE.DoubleSide });
const finialGreen = new THREE.MeshStandardMaterial({ color: 0x5c8a68, roughness: 0.35, metalness: 0.15 });
const canopyMat = new THREE.MeshStandardMaterial({ color: 0xb5babd, roughness: 0.5, metalness: 0.35, side: THREE.DoubleSide });
const postMat = new THREE.MeshStandardMaterial({ color: 0x8a8e90, roughness: 0.45, metalness: 0.55 });

export const PAVILION_STYLE = { pillar: pillarRed, beam: beamRed, tile: tileGreen, finial: finialGreen };

function octagonalPavilion(W, D) {
  const g = new THREE.Group();
  const H = 3.0, R = Math.max(1.8, Math.min(2.2, Math.min(W, D) / 2 - 0.4)); // column ring radius
  const oct = (r, h, y, m) => mesh(new THREE.CylinderGeometry(r, r, h, 8).rotateY(Math.PI / 8).translate(0, y + h / 2, 0), m);
  g.add(oct(R + 0.7, 0.45, 0, granite));
  g.add(oct(R + 0.45, 0.06, 0.45, stone));
  const col = new THREE.CylinderGeometry(0.15, 0.17, H, 12).translate(0, H / 2 + 0.45, 0);
  const ring = [];
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) * Math.PI) / 4;
    ring.push([Math.cos(a) * R, Math.sin(a) * R]);
    g.add(mesh(col, PAVILION_STYLE.pillar, ring[k][0], 0, ring[k][1]));
  }
  // lintel and frieze between the column heads
  for (let k = 0; k < 8; k++) {
    const [ax, az] = ring[k], [bx, bz] = ring[(k + 1) % 8];
    const L = Math.hypot(bx - ax, bz - az);
    for (const [h, y, d] of [[0.3, H + 0.45 - 0.3, 0.22], [0.22, H + 0.45 - 0.62, 0.12]]) {
      const b = mesh(new THREE.BoxGeometry(L, h, d), PAVILION_STYLE.beam, (ax + bx) / 2, y + h / 2, (az + bz) / 2);
      b.rotation.y = -Math.atan2(bz - az, bx - ax);
      g.add(b);
    }
  }
  const rise = 2.1;
  const roof = octagonalRoof(R + 1.0, rise, PAVILION_STYLE.tile);
  roof.position.y = H + 0.42;
  g.add(roof);
  const top = H + 0.42 + rise;
  // gourd finial
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.2, 10).translate(0, top + 0.1, 0), PAVILION_STYLE.finial));
  g.add(mesh(new THREE.SphereGeometry(0.22, 12, 10).translate(0, top + 0.38, 0), PAVILION_STYLE.finial));
  g.add(mesh(new THREE.SphereGeometry(0.14, 12, 10).translate(0, top + 0.7, 0), PAVILION_STYLE.finial));
  g.add(mesh(new THREE.ConeGeometry(0.05, 0.25, 8).translate(0, top + 0.95, 0), PAVILION_STYLE.finial));
  return g;
}

function chinesePavilion(W, D) {
  if (Math.max(W, D) / Math.min(W, D) < 1.3) return octagonalPavilion(W, D);
  const g = new THREE.Group();
  const H = 3.1;
  g.add(mesh(new THREE.BoxGeometry(W + 0.8, 0.45, D + 0.8).translate(0, 0.225, 0), granite));
  g.add(mesh(new THREE.BoxGeometry(W + 0.2, 0.06, D + 0.2).translate(0, 0.45, 0), stone));
  const nx = W > 5.5 ? 3 : 2, nz = D > 5.5 ? 3 : 2;
  const col = new THREE.CylinderGeometry(0.15, 0.17, H, 12).translate(0, H / 2 + 0.45, 0);
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
    if (i > 0 && i < nx - 1 && k > 0 && k < nz - 1) continue;
    g.add(mesh(col, PAVILION_STYLE.pillar, -W / 2 + 0.3 + ((W - 0.6) * i) / (nx - 1), 0, -D / 2 + 0.3 + ((D - 0.6) * k) / (nz - 1)));
  }
  // lintel ring and bench rails between the columns
  for (const [sx, sz, x, z] of [[W - 0.3, 0.22, 0, D / 2 - 0.3], [W - 0.3, 0.22, 0, -D / 2 + 0.3], [0.22, D - 0.3, W / 2 - 0.3, 0], [0.22, D - 0.3, -W / 2 + 0.3, 0]]) {
    g.add(mesh(new THREE.BoxGeometry(sx, 0.38, sz).translate(x, H + 0.45 - 0.38, z), PAVILION_STYLE.beam));
    g.add(mesh(new THREE.BoxGeometry(sx, 0.08, sz * 1.6).translate(x, 0.95, z), PAVILION_STYLE.pillar));
  }
  const roof = chineseRoof(W, D, Math.max(2.0, Math.min(W, D) * 0.42), 1.0, PAVILION_STYLE.tile);
  roof.position.y = H + 0.42;
  g.add(roof);
  const top = H + 0.42 + Math.max(2.0, Math.min(W, D) * 0.42);
  g.add(mesh(new THREE.SphereGeometry(0.22, 12, 10).translate(0, top + 0.15, 0), PAVILION_STYLE.finial));
  g.add(mesh(new THREE.ConeGeometry(0.1, 0.5, 8).translate(0, top + 0.5, 0), PAVILION_STYLE.finial));
  return g;
}

function canopyShelter(W, D) {
  const g = new THREE.Group();
  // mono-pitch metal roof, rising ~0.3 m across the depth
  const tilt = Math.atan2(0.3, D + 0.4);
  g.add(mesh(new THREE.BoxGeometry(W + 0.4, 0.12, D + 0.4).rotateX(-tilt).translate(0, 3.05, 0), canopyMat));
  const post = new THREE.CylinderGeometry(0.07, 0.07, 1, 10);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const h = 3.0 + sz * (D / 2 - 0.2) * Math.tan(tilt);
    g.add(mesh(post.clone().scale(1, h, 1).translate(sx * (W / 2 - 0.2), h / 2, sz * (D / 2 - 0.2)), postMat));
  }
  return g;
}

export function buildPavilions(scene, geo, world) {
  let n = 0;
  for (const p of geo.pavilions || []) {
    const pts = [];
    for (let i = 0; i < p.pts.length; i += 2) pts.push([p.pts[i] / 10, p.pts[i + 1] / 10]);
    const f = orientedFrame(pts);
    const W = Math.max(2, f.x1 - f.x0), D = Math.max(2, f.z1 - f.z0);
    const cu = (f.x0 + f.x1) / 2, cv = (f.z0 + f.z1) / 2, c = Math.cos(f.ang), s = Math.sin(f.ang);
    const x = cu * c - cv * s, z = cu * s + cv * c;
    const o = p.k === "chinese" ? chinesePavilion(W, D) : canopyShelter(W, D);
    o.position.set(x, Math.min(p.y, world.terrainAt(x, z)) - 0.05, z);
    o.rotation.y = -f.ang;
    scene.add(o);
    n++;
  }
  return n;
}

export function buildProps(scene, geo, world, lakeY) {
  let n = 0;
  for (const p of geo.props) {
    let o;
    const name = `${p.en} ${p.zh}`;
    if (p.k === "statue") o = statue();
    else if (p.k === "sculpture") o = sculpture(name);
    else if (p.k === "gate") o = gate();
    else if (p.k === "watertower") o = waterTower();
    else if (p.k === "fountain") {
      const y = lakeY(p.x, p.z);
      o = fountain(y !== null);
      if (y !== null) { o.position.set(p.x, y, p.z); scene.add(o); n++; continue; }
    }
    if (!o) continue;
    o.position.set(p.x, world.terrainAt(p.x, p.z) - 0.05, p.z);
    o.rotation.y = p.rot || 0;
    scene.add(o);
    n++;
  }
  return {
    count: n,
    update(t) {
      for (const j of jets) {
        const k = 0.85 + 0.15 * Math.sin(t * 2.3 + j.phase);
        j.jet.scale.y = k;
        j.crown.position.y = j.base + j.h * k;
        j.crown.scale.setScalar(0.9 + 0.2 * Math.sin(t * 5 + j.phase));
      }
    },
  };
}
