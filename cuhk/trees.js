import * as THREE from "three";
import { leafTexture, rand } from "./textures.js";

// species: 0 round broadleaf, 1 oval/tall broadleaf, 2 conifer, 3 palm, 4 flowering (bauhinia / flame tree / golden shower)
const NEAR_R = 200;
const CAP = [1100, 900, 700, 220, 400];
const GREENS = [[0.42, 0.62, 0.26], [0.36, 0.56, 0.26], [0.28, 0.45, 0.27], [0.52, 0.66, 0.3], [0.42, 0.6, 0.28]];
const BLOSSOM = [[0.86, 0.5, 0.7], [0.9, 0.42, 0.28], [0.92, 0.78, 0.34]];
const BARK = [0x5b4a3c, 0x6a5a4a, 0x4e3e32, 0x8a7a66, 0x5b4a3c];

/* ---------- geometry builders ---------- */
function geom({ pos, nrm, uv, col, bloom, idx }) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("aBloom", new THREE.Float32BufferAttribute(bloom, 1));
  g.setIndex(idx);
  g.computeBoundingSphere();
  return g;
}
const newArrays = () => ({ pos: [], nrm: [], uv: [], col: [], bloom: [], idx: [] });

// One alpha-tested quad; normal is the "crown normal" so the cloud of cards shades like a volume.
function card(A, c, ax, ay, n, ao, bloom, uvRect = [0, 0, 1, 1]) {
  const b = A.pos.length / 3;
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  for (const [i, j] of corners) {
    A.pos.push(c[0] + ax[0] * i + ay[0] * j, c[1] + ax[1] * i + ay[1] * j, c[2] + ax[2] * i + ay[2] * j);
    A.nrm.push(...n);
    A.uv.push(i < 0 ? uvRect[0] : uvRect[2], j < 0 ? uvRect[1] : uvRect[3]);
    A.col.push(ao, ao, ao);
    A.bloom.push(bloom);
  }
  A.idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
}

function crownCloud(A, R, { n, c, r, size, bloomFrac = 0, flat = 0 }) {
  for (let k = 0; k < n; k++) {
    const u = R() * 2 - 1, th = R() * Math.PI * 2, rr = 0.55 + 0.45 * Math.cbrt(R());
    const s = Math.sqrt(1 - u * u);
    const d = [s * Math.cos(th), u * (1 - flat), s * Math.sin(th)];
    const p = [c[0] + d[0] * r[0] * rr, c[1] + d[1] * r[1] * rr, c[2] + d[2] * r[2] * rr];
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * Math.PI, R() * Math.PI, R() * Math.PI));
    const sz = size * (0.75 + R() * 0.5);
    const ax = new THREE.Vector3(sz, 0, 0).applyQuaternion(q), ay = new THREE.Vector3(0, sz, 0).applyQuaternion(q);
    const nn = new THREE.Vector3(d[0] / r[0], d[1] / r[1] + 0.35, d[2] / r[2]).normalize();
    const ao = 0.55 + 0.25 * rr + 0.2 * (d[1] * 0.5 + 0.5);
    // aBloom 1 = use the per-tree instance colour; 0 = plain species green (leaves between the blossoms)
    card(A, p, ax.toArray(), ay.toArray(), nn.toArray(), ao, !bloomFrac || R() < bloomFrac ? 1 : 0);
  }
}

function trunkInto(A, R, { h, r0, r1, branches = 0, bh = 0.6, lean = 0 }) {
  const seg = 6;
  const addTube = (a, b, ra, rb) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const base = A.pos.length / 3;
    for (let ring = 0; ring < 2; ring++) {
      for (let k = 0; k <= seg; k++) {
        const t = (k / seg) * Math.PI * 2, rad = ring ? rb : ra;
        const n = new THREE.Vector3(Math.cos(t), 0, Math.sin(t)).applyQuaternion(q);
        const p = new THREE.Vector3(Math.cos(t) * rad, ring * len, Math.sin(t) * rad).applyQuaternion(q).add(a);
        A.pos.push(p.x, p.y, p.z);
        A.nrm.push(n.x, n.y, n.z);
        A.uv.push(k / seg, ring * len);
        A.col.push(1, 1, 1);
        A.bloom.push(1);
      }
    }
    for (let k = 0; k < seg; k++) {
      const a0 = base + k, b0 = base + seg + 1 + k;
      A.idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1);
    }
  };
  const top = new THREE.Vector3(lean, h, lean * 0.3);
  addTube(new THREE.Vector3(0, -0.3, 0), top, r0, r1);
  for (let b = 0; b < branches; b++) {
    const a = (b / branches) * Math.PI * 2 + R();
    const start = new THREE.Vector3(lean * bh, h * bh, lean * 0.3 * bh);
    const end = start.clone().add(new THREE.Vector3(Math.cos(a) * h * 0.45, h * 0.45, Math.sin(a) * h * 0.45));
    addTube(start, end, r1 * 0.8, r1 * 0.3);
  }
}

function speciesGeometry(sp) {
  const R = rand(100 + sp);
  const L = newArrays(), T = newArrays();
  switch (sp) {
    case 0:
      trunkInto(T, R, { h: 3.4, r0: 0.28, r1: 0.18, branches: 3 });
      crownCloud(L, R, { n: 34, c: [0, 5.6, 0], r: [3.5, 2.6, 3.5], size: 1.45 });
      break;
    case 1:
      trunkInto(T, R, { h: 5, r0: 0.26, r1: 0.15, branches: 3, bh: 0.7 });
      crownCloud(L, R, { n: 34, c: [0, 7.6, 0], r: [2.5, 3.8, 2.5], size: 1.35 });
      break;
    case 2: {
      trunkInto(T, R, { h: 9, r0: 0.25, r1: 0.06 });
      for (let layer = 0; layer < 6; layer++) {
        const y = 2.4 + layer * 1.25, rad = 3.0 * (1 - layer / 6.6);
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * Math.PI * 2 + layer * 0.6;
          const dir = [Math.cos(a), 0, Math.sin(a)];
          const c = [dir[0] * rad * 0.55, y, dir[2] * rad * 0.55];
          const ax = [dir[0] * rad * 0.6, -0.45, dir[2] * rad * 0.6];
          const ay = [-dir[2] * 0.9, 0, dir[0] * 0.9];
          card(L, c, ax, ay, [dir[0] * 0.6, 0.8, dir[2] * 0.6], 0.6 + 0.4 * (layer / 6), 1);
        }
      }
      break;
    }
    case 3: {
      const h = 7.5;
      trunkInto(T, R, { h, r0: 0.22, r1: 0.17, lean: 0.4 });
      const top = [0.4, h, 0.12];
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2 + R() * 0.3, len = 3.4 + R() * 0.8;
        const dir = [Math.cos(a), 0, Math.sin(a)];
        const side = [-dir[2] * 0.9, 0, dir[0] * 0.9];
        // two segments so the frond arches and droops
        const mid = [top[0] + dir[0] * len * 0.5, top[1] + 0.8, top[2] + dir[2] * len * 0.5];
        const tip = [top[0] + dir[0] * len, top[1] - 0.9 - R() * 0.6, top[2] + dir[2] * len];
        const half = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
        const vec = (p, q) => [(q[0] - p[0]) / 2, (q[1] - p[1]) / 2, (q[2] - p[2]) / 2];
        const n = [dir[0] * 0.3, 0.95, dir[2] * 0.3];
        card(L, half(top, mid), side, vec(top, mid), n, 0.85, 1, [0, 0, 1, 0.5]);
        card(L, half(mid, tip), side, vec(mid, tip), n, 1, 1, [0, 0.5, 1, 1]);
      }
      break;
    }
    case 4:
      trunkInto(T, R, { h: 3, r0: 0.25, r1: 0.16, branches: 4, bh: 0.75 });
      crownCloud(L, R, { n: 38, c: [0, 5.0, 0], r: [4, 2.2, 4], size: 1.4, bloomFrac: 0.55, flat: 0.15 });
      break;
  }
  return { leaves: geom(L), trunk: geom(T) };
}

function farGeometry(sp) {
  // 50k instances: keep these tiny (no trunk; the crown sits low enough to hide its absence from afar)
  let g;
  if (sp === 2) g = new THREE.ConeGeometry(2.8, 9, 5, 1, true).translate(0, 4.8, 0);
  else if (sp === 3) g = new THREE.OctahedronGeometry(3, 0).scale(1, 0.4, 1).translate(0, 7.5, 0);
  else if (sp === 1) g = new THREE.IcosahedronGeometry(1, 0).scale(2.6, 4.4, 2.6).translate(0, 6.8, 0);
  else if (sp === 4) g = new THREE.IcosahedronGeometry(1, 0).scale(4, 2.8, 4).translate(0, 4.6, 0);
  else g = new THREE.IcosahedronGeometry(1, 0).scale(3.5, 3.2, 3.5).translate(0, 5.0, 0);
  g = g.index ? g.toNonIndexed() : g;
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = g.attributes.position.getY(i);
    const ao = 0.7 + 0.3 * Math.min(1, Math.max(0, (y - 2) / 7));
    col.set([ao, ao, ao], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}

/* ---------- materials ---------- */
const shared = { uTime: { value: 0 } };

function leafMaterial(tex, green) {
  const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide, vertexColors: true, roughness: 0.85 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = shared.uTime;
    s.uniforms.uGreen = { value: new THREE.Color(...green) };
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nuniform float uTime; uniform vec3 uGreen; attribute float aBloom;")
      .replace("#include <color_vertex>", "#include <color_vertex>\nvColor.rgb = mix(uGreen * color.rgb, vColor.rgb, aBloom);")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3]);
        float ph = ip.x * 0.37 + ip.z * 0.23;
        float sway = sin(uTime * 1.6 + ph) * 0.06 + sin(uTime * 3.7 + ph * 2.1 + position.x) * 0.025;
        transformed.x += sway * position.y * 0.18;
        transformed.z += sway * position.y * 0.12;`);
  };
  return mat;
}

function farMaterial(uniforms) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uCenter; uniform float uNear;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        if (distance(vec3(instanceMatrix[3]), uCenter) < uNear) transformed *= 0.0;`);
  };
  return mat;
}

/* ---------- forest ---------- */
export async function buildForest(scene, raw, n) {
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n), S = new Float32Array(n), ROT = new Float32Array(n);
  const SP = new Uint8Array(n), COL = new Float32Array(n * 3);
  const R = rand(5);
  for (let k = 0; k < n; k++) {
    const o = k * 10;
    X[k] = dv.getInt16(o, true) / 10;
    Z[k] = dv.getInt16(o + 2, true) / 10;
    Y[k] = dv.getUint16(o + 4, true) / 100;
    S[k] = (raw[o + 6] / 100) * 1.1;
    const green = raw[o + 7] / 255;
    SP[k] = Math.min(4, raw[o + 8]);
    ROT[k] = R() * Math.PI * 2;
    const sp = SP[k];
    let c;
    if (sp === 4 && R() < 0.45) c = BLOSSOM[(R() * BLOSSOM.length) | 0];
    else {
      const base = GREENS[sp], v = 0.82 + green * 0.3 + R() * 0.12;
      c = [base[0] * v * (0.9 + R() * 0.2), base[1] * v, base[2] * v * (0.9 + R() * 0.2)];
    }
    COL.set(c, k * 3);
  }

  // 50 m bucket grid for radius queries
  const CELL = 50;
  let gx0 = Infinity, gz0 = Infinity, gx1 = -Infinity, gz1 = -Infinity;
  for (let k = 0; k < n; k++) { gx0 = Math.min(gx0, X[k]); gz0 = Math.min(gz0, Z[k]); gx1 = Math.max(gx1, X[k]); gz1 = Math.max(gz1, Z[k]); }
  const gnx = Math.ceil((gx1 - gx0) / CELL) + 1, gnz = Math.ceil((gz1 - gz0) / CELL) + 1;
  const counts = new Uint32Array(gnx * gnz + 1);
  const cellOf = (k) => Math.floor((Z[k] - gz0) / CELL) * gnx + Math.floor((X[k] - gx0) / CELL);
  for (let k = 0; k < n; k++) counts[cellOf(k) + 1]++;
  for (let i = 1; i < counts.length; i++) counts[i] += counts[i - 1];
  const order = new Uint32Array(n), fill = counts.slice();
  for (let k = 0; k < n; k++) order[fill[cellOf(k)]++] = k;

  const writeMatrix = (arr, i, k) => {
    const c = Math.cos(ROT[k]) * S[k], s = Math.sin(ROT[k]) * S[k], o = i * 16;
    arr[o] = c; arr[o + 1] = 0; arr[o + 2] = -s; arr[o + 3] = 0;
    arr[o + 4] = 0; arr[o + 5] = S[k]; arr[o + 6] = 0; arr[o + 7] = 0;
    arr[o + 8] = s; arr[o + 9] = 0; arr[o + 10] = c; arr[o + 11] = 0;
    arr[o + 12] = X[k]; arr[o + 13] = Y[k]; arr[o + 14] = Z[k]; arr[o + 15] = 1;
  };

  const texBroad = leafTexture("broad"), texNeedle = leafTexture("needle"), texFrond = leafTexture("frond");
  const species = [];
  for (let sp = 0; sp < 5; sp++) {
    const idxs = [];
    for (let k = 0; k < n; k++) if (SP[k] === sp) idxs.push(k);
    const uniforms = { uCenter: { value: new THREE.Vector3(1e9, 0, 0) }, uNear: { value: 0 } };
    const farMesh = new THREE.InstancedMesh(farGeometry(sp), farMaterial(uniforms), Math.max(1, idxs.length));
    idxs.forEach((k, i) => {
      writeMatrix(farMesh.instanceMatrix.array, i, k);
      farMesh.setColorAt(i, new THREE.Color(COL[k * 3], COL[k * 3 + 1], COL[k * 3 + 2]));
    });
    farMesh.count = idxs.length;
    farMesh.frustumCulled = false;
    farMesh.receiveShadow = true;
    scene.add(farMesh);

    const g = speciesGeometry(sp);
    const tex = sp === 2 ? texNeedle : sp === 3 ? texFrond : texBroad;
    const leafMat = leafMaterial(tex, GREENS[sp]);
    const leaves = new THREE.InstancedMesh(g.leaves, leafMat, CAP[sp]);
    leaves.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.45 });
    leaves.castShadow = true;
    leaves.receiveShadow = true;
    leaves.frustumCulled = false;
    leaves.count = 0;
    leaves.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    leaves.setColorAt(0, new THREE.Color(1, 1, 1));
    const trunk = new THREE.InstancedMesh(g.trunk, new THREE.MeshStandardMaterial({ color: BARK[sp], roughness: 0.95 }), CAP[sp]);
    trunk.castShadow = true;
    trunk.frustumCulled = false;
    trunk.count = 0;
    trunk.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(leaves, trunk);
    species.push({ farMesh, leaves, trunk, uniforms, cand: [] });
  }

  let timer = 0;
  const center = new THREE.Vector3();
  function refresh(cam) {
    center.copy(cam);
    for (const s of species) s.cand.length = 0;
    const ci0 = Math.max(0, Math.floor((cam.x - NEAR_R - gx0) / CELL)), ci1 = Math.min(gnx - 1, Math.floor((cam.x + NEAR_R - gx0) / CELL));
    const cj0 = Math.max(0, Math.floor((cam.z - NEAR_R - gz0) / CELL)), cj1 = Math.min(gnz - 1, Math.floor((cam.z + NEAR_R - gz0) / CELL));
    const R2 = NEAR_R * NEAR_R;
    for (let j = cj0; j <= cj1; j++) for (let i = ci0; i <= ci1; i++) {
      const c = j * gnx + i;
      for (let p = counts[c]; p < counts[c + 1]; p++) {
        const k = order[p];
        const dx = X[k] - cam.x, dy = Y[k] + 5 - cam.y, dz = Z[k] - cam.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < R2) species[SP[k]].cand.push(d2, k);
      }
    }
    species.forEach((s, sp) => {
      let list = [];
      for (let i = 0; i < s.cand.length; i += 2) list.push([s.cand[i], s.cand[i + 1]]);
      let radius = NEAR_R;
      if (list.length > CAP[sp]) {
        list.sort((a, b) => a[0] - b[0]);
        list = list.slice(0, CAP[sp]);
        radius = Math.sqrt(list.at(-1)[0]);
      }
      const la = s.leaves.instanceMatrix.array, ta = s.trunk.instanceMatrix.array;
      list.forEach(([, k], i) => {
        writeMatrix(la, i, k);
        s.leaves.instanceColor.array.set([COL[k * 3], COL[k * 3 + 1], COL[k * 3 + 2]], i * 3);
      });
      ta.set(la.subarray(0, list.length * 16));
      s.leaves.count = s.trunk.count = list.length;
      s.leaves.instanceMatrix.needsUpdate = s.trunk.instanceMatrix.needsUpdate = true;
      s.leaves.instanceColor.needsUpdate = true;
      // far blobs hide where the detailed trees took over (tree centre ~5 m above its base)
      s.uniforms.uCenter.value.set(cam.x, cam.y - 5, cam.z);
      s.uniforms.uNear.value = list.length ? radius + 0.01 : 0;
    });
  }

  return {
    n,
    counts: species.map((s) => s.farMesh.count),
    update(dt, camPos, t) {
      shared.uTime.value = t;
      timer -= dt;
      if (timer > 0 && center.distanceToSquared(camPos) < 400) return;
      timer = 0.3;
      refresh(camPos);
    },
  };
}
