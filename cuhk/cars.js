import * as THREE from "three";
import { inPoly, orientedFrame } from "./ground.js";
import { rand } from "./textures.js";

// Hong Kong car colours, roughly by share: white, silver, black, grey dominate.
const PAINT = [
  ["#f0f0f0", 32], ["#b8bcc0", 20], ["#4a4c50", 14], ["#151618", 14], ["#1f2f52", 4], ["#a3191f", 4],
  ["#2f62a8", 3], ["#cdbb98", 3], ["#2f5a3f", 2], ["#e2c23a", 1], ["#d06a2a", 1], ["#7a2f5a", 1],
];

function carGeometry() {
  const parts = [];
  const box = (sx, sy, sz, x, y, z, col) => parts.push([new THREE.BoxGeometry(sx, sy, sz).translate(x, y + sy / 2, z), col]);
  box(1.78, 0.62, 4.5, 0, 0.32, 0, "#ffffff"); // body
  box(1.6, 0.5, 2.3, 0, 0.94, -0.25, "#ffffff"); // cabin
  box(1.62, 0.42, 2.0, 0, 0.98, -0.25, "#1c242b"); // side glass band
  box(1.5, 0.4, 0.05, 0, 1.0, 0.92, "#1c242b"); // windscreen
  box(1.5, 0.36, 0.05, 0, 1.0, -1.42, "#1c242b"); // rear window
  box(1.8, 0.16, 4.54, 0, 0.3, 0, "#2a2c30"); // bumper/sill line
  for (const s of [-1, 1]) {
    box(0.34, 0.12, 0.05, s * 0.62, 0.72, 2.26, "#f2f0e6"); // headlights
    box(0.34, 0.12, 0.05, s * 0.62, 0.74, -2.26, "#b0181e"); // tail lights
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    parts.push([new THREE.CylinderGeometry(0.33, 0.33, 0.24, 12).rotateZ(Math.PI / 2).translate(sx * 0.8, 0.33, sz * 1.45), "#111111"]);
  }
  const pos = [], nrm = [], col = [];
  for (const [g, c] of parts) {
    const ng = g.index ? g.toNonIndexed() : g;
    pos.push(...ng.attributes.position.array);
    nrm.push(...ng.attributes.normal.array);
    const cc = new THREE.Color(c).convertSRGBToLinear();
    for (let i = 0; i < ng.attributes.position.count; i++) col.push(cc.r, cc.g, cc.b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

/* Parked cars in the painted bays of every surface car park (same bay layout as paintGround). */
export function buildCars(scene, world) {
  const R = rand(9191);
  const total = PAINT.reduce((s, p) => s + p[1], 0);
  const paint = () => {
    let t = R() * total;
    for (const [c, w] of PAINT) if ((t -= w) < 0) return c;
    return PAINT[0][0];
  };
  const slots = [];
  for (const a of world.areas) {
    if (a.k !== "parking") continue;
    const f = orientedFrame(a.pts);
    const W = f.x1 - f.x0, H = f.z1 - f.z0;
    if (H < 5.5 || W < 5) continue;
    const c = Math.cos(f.ang), s = Math.sin(f.ang);
    const toW = (u, v) => [u * c - v * s, u * s + v * c];
    const rows = H >= 11 ? [[f.z0 + 3, 1], [f.z1 - 3, -1]] : [[f.z0 + 3, 1]];
    for (const [v, facing] of rows) {
      for (let u = f.x0 + 2.25; u < f.x1 - 1; u += 2.5) {
        const corners = [[u - 1, v - 2.3], [u + 1, v - 2.3], [u - 1, v + 2.3], [u + 1, v + 2.3]].map(([cu, cv]) => toW(cu, cv));
        if (!corners.every(([x, z]) => inPoly(x, z, a.pts))) continue;
        const [x, z] = toW(u, v);
        const gy = world.terrainAt(x, z);
        if (world.roofAt(x, z) > gy + 1 || corners.some(([cx, cz]) => world.roofAt(cx, cz) > gy + 1)) continue;
        if (R() > 0.72) continue;
        const nose = R() < 0.8 ? facing : -facing; // most reverse in
        slots.push({ x, z, y: gy, yaw: -f.ang + (nose > 0 ? 0 : Math.PI) + (R() - 0.5) * 0.06, col: paint(), mpv: R() < 0.16 });
      }
    }
  }
  if (!slots.length) return { count: 0 };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.45 });
  const mesh = new THREE.InstancedMesh(carGeometry(), mat, slots.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const col = new THREE.Color();
  slots.forEach((sl, i) => {
    m4.compose(new THREE.Vector3(sl.x, sl.y + 0.12, sl.z), q.setFromAxisAngle(up, sl.yaw), new THREE.Vector3(1, sl.mpv ? 1.28 : 1, sl.mpv ? 1.06 : 1));
    mesh.setMatrixAt(i, m4);
    mesh.setColorAt(i, col.set(sl.col));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);
  return { count: slots.length };
}
