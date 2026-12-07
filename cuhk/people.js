import * as THREE from "three";
import { rand } from "./textures.js";

const SHIRTS = ["#f4f4f2", "#f4f4f2", "#1d1f24", "#26324d", "#7a7f87", "#d8cdb6", "#6b2d82", "#5b2a86", "#b8332f", "#8fb4d9", "#59653d", "#e6a9b8", "#f2d24b", "#3d6d8f"];
const PANTS = ["#2f4466", "#3a5378", "#1c1d21", "#1c1d21", "#d1c2a2", "#6d7075", "#2a2a2e", "#8a6f50"];
const HAIR = ["#141110", "#1d1612", "#2b1f17", "#4a3424"];
const SKIN = ["#e8c4a2", "#dcb38f", "#cfa27c", "#f0d0b4"];
const BAGS = ["#1b1c20", "#2a3346", "#5a2a2a", "#3e4a33", "#6b6f78"];

// vertex attribute aPart: 0 body, 1 left leg, 2 right leg, 3 left arm, 4 right arm
// aMat: 0 shirt, 1 pants, 2 skin, 3 hair, 4 shoes, 5 bag
function studentGeometry() {
  const pos = [], nrm = [], part = [], matA = [], idx = [];
  const box = (cx, y0, cz, sx, sy, sz, p, m) => {
    const g = new THREE.BoxGeometry(sx, sy, sz).translate(cx, y0 + sy / 2, cz);
    const b = pos.length / 3;
    pos.push(...g.attributes.position.array);
    nrm.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) { part.push(p); matA.push(m); }
    idx.push(...Array.from(g.index.array, (i) => i + b));
  };
  for (const [s, p] of [[-1, 1], [1, 2]]) {
    box(s * 0.1, 0.0, 0.03, 0.13, 0.08, 0.24, p, 4);
    box(s * 0.1, 0.08, 0, 0.14, 0.8, 0.16, p, 1);
  }
  box(0, 0.86, 0, 0.36, 0.14, 0.21, 0, 1); // hips
  box(0, 1.0, 0, 0.38, 0.46, 0.22, 0, 0); // torso
  for (const [s, p] of [[-1, 3], [1, 4]]) {
    box(s * 0.245, 1.17, 0, 0.11, 0.27, 0.13, p, 0);
    box(s * 0.245, 0.82, 0, 0.09, 0.36, 0.1, p, 2);
  }
  box(0, 1.46, 0, 0.09, 0.06, 0.09, 0, 2); // neck
  box(0, 1.5, 0, 0.2, 0.23, 0.22, 0, 2); // head
  box(0, 1.66, -0.015, 0.22, 0.09, 0.24, 0, 3); // hair
  box(0, 1.52, -0.1, 0.22, 0.14, 0.05, 0, 3);
  box(0, 0.98, -0.18, 0.3, 0.4, 0.14, 0, 5); // backpack
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute("aPart", new THREE.Float32BufferAttribute(part, 1));
  g.setAttribute("aMat", new THREE.Float32BufferAttribute(matA, 1));
  g.setIndex(idx);
  return g;
}

function studentMaterial(uniforms) {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.8 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
        attribute float aPart; attribute float aMat;
        attribute vec3 iShirt; attribute vec3 iPants; attribute vec3 iSkin; attribute vec3 iHair; attribute vec3 iBag;
        attribute vec2 iWalk; // phase (radians), stride amplitude
        varying vec3 vCol;
        mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        float sw = sin(iWalk.x) * iWalk.y;
        if (aPart > 0.5 && aPart < 2.5) {
          float a = aPart < 1.5 ? sw : -sw;
          transformed = rotX(a * 0.55) * (transformed - vec3(0.0, 0.88, 0.0)) + vec3(0.0, 0.88, 0.0);
        } else if (aPart > 2.5) {
          float a = aPart < 3.5 ? -sw : sw;
          transformed = rotX(a * 0.5) * (transformed - vec3(0.0, 1.42, 0.0)) + vec3(0.0, 1.42, 0.0);
        }
        transformed.y += abs(cos(iWalk.x)) * 0.035 * iWalk.y;
        if (aMat > 4.5 && iBag.r < 0.0) transformed = vec3(0.0, 1.0, 0.0);
        vCol = aMat < 0.5 ? iShirt : aMat < 1.5 ? iPants : aMat < 2.5 ? iSkin : aMat < 3.5 ? iHair : aMat < 4.5 ? vec3(0.08) : abs(iBag);`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vCol;")
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= vCol;");
  };
  return mat;
}

const srgb = (hex) => new THREE.Color(hex).convertSRGBToLinear();

/* Students walk the OSM footpath graph; some wait at bus stops. */
export function buildStudents(scene, geo, world, { count = 1400, athletes = [], stops = null } = {}) {
  const N = geo.walk.n, E = geo.walk.e;
  const nodes = [];
  for (let i = 0; i < N.length; i += 2) nodes.push([N[i] / 10, N[i + 1] / 10]);
  const adj = nodes.map(() => []);
  const edges = [];
  for (let i = 0; i < E.length; i += 3) {
    const [a, b, f] = [E[i], E[i + 1], E[i + 2]];
    const len = Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]);
    if (len < 0.05) continue;
    const id = edges.length;
    edges.push({ a, b, f, len });
    adj[a].push(id);
    adj[b].push(id);
  }
  const R = rand(2024);
  const totalLen = edges.reduce((s, e) => s + e.len, 0);
  const cum = [];
  edges.reduce((s, e, i) => (cum[i] = s + e.len), 0);
  const pickEdge = () => {
    const t = R() * totalLen;
    let lo = 0, hi = cum.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < t) lo = m + 1; else hi = m; }
    return lo;
  };

  // route segments, to keep people at bus stops back from the kerb
  const segs = [];
  for (const r of geo.bus.routes) for (let i = 2; i < r.pts.length; i += 2) segs.push([r.pts[i - 2] / 10, r.pts[i - 1] / 10, r.pts[i] / 10, r.pts[i + 1] / 10]);
  const nearestRoute = (x, z) => {
    let best = null, bd = Infinity;
    for (const [ax, az, bx, bz] of segs) {
      const vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz || 1;
      const u = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / L2));
      const px = ax + vx * u, pz = az + vz * u, d = Math.hypot(x - px, z - pz);
      if (d < bd) { bd = d; best = [px, pz, d]; }
    }
    return best;
  };
  const idlers = [];
  // waiting passengers stand under the bus-stop shelters, facing the road
  if (stops) for (const st of stops) {
    const k = 2 + Math.floor(R() * (st.n >= 2 ? 6 : 3));
    for (let i = 0; i < k; i++) {
      const al = (R() - 0.5) * st.len * 0.85, out = 0.5 + R() * 1.4;
      idlers.push([st.x + st.tx * al + st.nx * out, st.z + st.tz * al + st.nz * out, Math.atan2(-st.nx, -st.nz) + (R() - 0.5) * 0.8]);
    }
  }
  if (!stops) for (const s of geo.bus.stops) {
    const k = 3 + Math.floor(R() * 5);
    for (let i = 0; i < k; i++) {
      let x = s.x + (R() - 0.5) * 5, z = s.z + (R() - 0.5) * 3;
      const n = nearestRoute(x, z);
      const CLEAR = 5.2 + R() * 1.5;
      if (n && n[2] < CLEAR) {
        const ux = (x - n[0]) / (n[2] || 1), uz = (z - n[1]) / (n[2] || 1);
        const sx = n[2] > 0.01 ? ux : (s.x - n[0]) / (Math.hypot(s.x - n[0], s.z - n[1]) || 1);
        const sz = n[2] > 0.01 ? uz : (s.z - n[1]) / (Math.hypot(s.x - n[0], s.z - n[1]) || 1);
        x = n[0] + sx * CLEAR;
        z = n[1] + sz * CLEAR;
      }
      idlers.push([x, z]);
    }
  }
  const total = count + idlers.length + athletes.length;

  const geom = studentGeometry();
  const ig = new THREE.InstancedBufferGeometry().copy(geom);
  ig.instanceCount = total;
  const attr = (name, size) => {
    const a = new THREE.InstancedBufferAttribute(new Float32Array(total * size), size);
    ig.setAttribute(name, a);
    return a;
  };
  const shirt = attr("iShirt", 3), pants = attr("iPants", 3), skin = attr("iSkin", 3), hair = attr("iHair", 3), bag = attr("iBag", 3);
  const walk = attr("iWalk", 2);
  walk.setUsage(THREE.DynamicDrawUsage);
  for (let i = 0; i < total; i++) {
    shirt.setXYZ(i, ...srgb(SHIRTS[(R() * SHIRTS.length) | 0]).toArray());
    pants.setXYZ(i, ...srgb(PANTS[(R() * PANTS.length) | 0]).toArray());
    skin.setXYZ(i, ...srgb(SKIN[(R() * SKIN.length) | 0]).toArray());
    hair.setXYZ(i, ...srgb(HAIR[(R() * HAIR.length) | 0]).toArray());
    const b = srgb(BAGS[(R() * BAGS.length) | 0]);
    bag.setXYZ(i, b.r * (R() < 0.65 ? 1 : -1), b.g, b.b);
  }
  athletes.forEach((at, k) => {
    const i = count + idlers.length + k;
    shirt.setXYZ(i, ...srgb(at.shirt).toArray());
    pants.setXYZ(i, ...srgb(at.pants).toArray());
    bag.setXYZ(i, -0.1, 0, 0);
  });
  const mesh = new THREE.InstancedMesh(ig, studentMaterial({}), total);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const agents = [];
  for (let i = 0; i < count; i++) {
    const e = pickEdge();
    agents.push({
      e, dir: R() < 0.5 ? 1 : -1, t: R() * edges[e].len, speed: 1.05 + R() * 0.5,
      side: (R() - 0.5) * 1.4, roadSide: R() < 0.5 ? -1 : 1, off: 0, yaw: 0, phase: R() * 6.28, h: 0.92 + R() * 0.16,
      pause: 0, x: 0, y: 0, z: 0, dodgeX: 0, dodgeZ: 0,
    });
  }
  idlers.forEach(([x, z, yaw]) => agents.push({ idle: true, x, z, y: world.terrainAt(x, z), yaw: yaw ?? R() * 6.28, h: 0.92 + R() * 0.16, phase: 0, sway: R() * 6 }));
  athletes.forEach((pl) => agents.push({ pl, idle: true, x: pl.x, z: pl.z, y: pl.y, yaw: 0, h: 0.94 + R() * 0.14 }));

  const heightOn = (edge, x, z, u) => {
    const g = world.terrainAt(x, z);
    if (!(edge.f & 1)) return g;
    const d = world.deckAt(x, z);
    if (d > g + 1.2) return d;
    const ya = world.terrainAt(...nodes[edge.a]), yb = world.terrainAt(...nodes[edge.b]);
    return Math.max(g, ya + (yb - ya) * u);
  };

  // Danger from buses at (x, z): 2 = inside a bus body, 1 = in the lane just ahead of a moving bus.
  let near = [];
  function busDanger(x, z) {
    let worst = 0;
    for (const b of near) {
      const dx = x - b.pos.x, dz = z - b.pos.z;
      const along = dx * b.fwd[0] + dz * b.fwd[1];
      const lat = Math.abs(dx * b.fwd[1] - dz * b.fwd[0]);
      if (Math.abs(along) < 6.2 && lat < 1.8) return 2;
      if ((b.v > 0.4 || b.blocked) && along > 0 && along < Math.max(22, 8 + b.v * 3) && lat < 2.8) worst = 1;
    }
    return worst;
  }
  // Point position along an edge, including the walker's sideways offset.
  function posOn(a, ed, t, dir) {
    const [ax, az] = nodes[dir > 0 ? ed.a : ed.b], [bx, bz] = nodes[dir > 0 ? ed.b : ed.a];
    const u = t / ed.len, dx = (bx - ax) / ed.len, dz = (bz - az) / ed.len;
    return [ax + (bx - ax) * u - dz * a.off + a.dodgeX, az + (bz - az) * u + dx * a.off + a.dodgeZ, dx, dz, u];
  }

  // spatial hash of everyone's position, so buses can find people in front of them
  const CELL = 10;
  const grid = new Map();
  const key = (i, j) => i * 100003 + j;
  function rebuildGrid() {
    grid.clear();
    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      const k = key(Math.floor(a.x / CELL), Math.floor(a.z / CELL));
      let list = grid.get(k);
      if (!list) grid.set(k, (list = []));
      list.push(i);
    }
  }
  function nearestAhead(px, pz, fx, fz, halfW, range) {
    const ex = px + fx * range, ez = pz + fz * range;
    const i0 = Math.floor((Math.min(px, ex) - halfW) / CELL), i1 = Math.floor((Math.max(px, ex) + halfW) / CELL);
    const j0 = Math.floor((Math.min(pz, ez) - halfW) / CELL), j1 = Math.floor((Math.max(pz, ez) + halfW) / CELL);
    let best = Infinity;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const list = grid.get(key(i, j));
      if (!list) continue;
      for (const n of list) {
        const a = agents[n];
        if (a.idle) continue;
        const dx = a.x - px, dz = a.z - pz;
        const along = dx * fx + dz * fz;
        if (along <= 0 || along > range || along >= best) continue;
        if (Math.abs(dx * fz - dz * fx) < halfW) best = along;
      }
    }
    return best;
  }

  function anyNear(x, z, r) {
    const i0 = Math.floor((x - r) / CELL), i1 = Math.floor((x + r) / CELL), j0 = Math.floor((z - r) / CELL), j1 = Math.floor((z + r) / CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const list = grid.get(key(i, j));
      if (list) for (const n of list) {
        const a = agents[n];
        if (!a.idle && (a.x - x) ** 2 + (a.z - z) ** 2 < r * r) return true;
      }
    }
    return false;
  }

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), sc = new THREE.Vector3();
  let frame = 0;
  function update(dt, cam, force = false, buses = []) {
    frame++;
    const arr = walk.array;
    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      const far = !force && !a.pl && (a.x - cam.x) ** 2 + (a.z - cam.z) ** 2 > 500 * 500;
      if (far && (frame + i) % 6) continue; // far walkers only tick every 6th frame
      const step = far ? dt * 6 : dt;
      near = buses.filter((b) => Math.abs(b.pos.x - a.x) < 40 && Math.abs(b.pos.z - a.z) < 40);
      if (a.pl) {
        a.x = a.pl.x; a.y = a.pl.y; a.z = a.pl.z;
        arr[i * 2] = a.pl.phase; arr[i * 2 + 1] = a.pl.amp;
        q.setFromAxisAngle(up, a.pl.yaw);
      } else if (a.idle) {
        arr[i * 2] = 0; arr[i * 2 + 1] = 0;
        a.sway += step;
        q.setFromAxisAngle(up, a.yaw + Math.sin(a.sway * 0.3) * 0.3);
      } else {
        const prev = [a.e, a.t, a.dir];
        if (a.pause > 0) a.pause -= step;
        else a.t += a.speed * step;
        let ed = edges[a.e];
        while (a.t >= ed.len) {
          a.t -= ed.len;
          const node = a.dir > 0 ? ed.b : ed.a;
          const opts = adj[node].filter((id) => id !== a.e);
          const next = opts.length ? opts[(R() * opts.length) | 0] : a.e;
          if (R() < 0.04) a.pause = 2 + R() * 6;
          a.e = next;
          ed = edges[next];
          a.dir = ed.a === node ? 1 : -1;
        }
        const target = ed.f & 2 ? a.roadSide * 4.2 : a.side;
        a.off += (target - a.off) * Math.min(1, step * 1.5);
        a.dodgeX *= Math.pow(0.6, step);
        a.dodgeZ *= Math.pow(0.6, step);
        let [x, z, dx, dz, u] = posOn(a, ed, a.t, a.dir);
        a.waiting = false;
        if (near.length) {
          const here = busDanger(a.x, a.z);
          if (here) {
            // a bus is on top of us or coming: step sideways out of its lane
            for (const b of near) {
              const rx = a.x - b.pos.x, rz = a.z - b.pos.z;
              const side = rx * b.fwd[1] - rz * b.fwd[0] >= 0 ? 1 : -1;
              a.dodgeX += b.fwd[1] * side * 3.5 * step;
              a.dodgeZ += -b.fwd[0] * side * 3.5 * step;
            }
            [x, z, dx, dz, u] = posOn(a, ed, a.t, a.dir);
          } else if (busDanger(x, z)) {
            // about to step in front of a bus: wait at the kerb until it has passed
            [a.e, a.t, a.dir] = prev;
            ed = edges[a.e];
            [x, z, dx, dz, u] = posOn(a, ed, a.t, a.dir);
            a.waiting = true;
          }
        }
        const yaw = Math.atan2(dx, dz);
        let dy = yaw - a.yaw;
        dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
        a.yaw += dy * Math.min(1, step * 6);
        a.x = x; a.z = z;
        a.y = heightOn(ed, x, z, a.dir > 0 ? u : 1 - u);
        const moving = a.pause > 0 || a.waiting ? 0 : 1;
        a.phase += moving * a.speed * step * 4.4;
        arr[i * 2] = a.phase; arr[i * 2 + 1] = moving;
        q.setFromAxisAngle(up, a.yaw);
      }
      p.set(a.x, a.y + 0.02, a.z);
      sc.setScalar(a.h);
      m4.compose(p, q, sc);
      mesh.setMatrixAt(i, m4);
    }
    rebuildGrid();
    mesh.instanceMatrix.needsUpdate = true;
    walk.needsUpdate = true;
  }
  update(0.016, new THREE.Vector3(), true);
  return { count: total, update, mesh, nearestAhead, anyNear, waitingCount: () => agents.filter((a) => a.waiting).length };
}
