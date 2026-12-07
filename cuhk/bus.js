import * as THREE from "three";
import { canvasTex, makeCanvas } from "./textures.js";
import { Bucket, profile, resample } from "./ground.js";

const STEP = 2;
const V_MAX = 9.5; // m/s (~34 km/h)
const ACC = 1.4, DEC = 1.8;
const DWELL = 9;
const HALF = 3.6; // axle half-spacing
const BUS_L = 11;
const LANE = 1.7; // keep left (Hong Kong): offset from the road centreline
const GAP = 4; // bumper-to-bumper gap kept behind a bus or person

/* ---------- geometry ---------- */
function coloredBoxes(list) {
  const pos = [], nrm = [], col = [];
  for (const [g, c] of list) {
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
const B = (sx, sy, sz, x, y, z) => new THREE.BoxGeometry(sx, sy, sz).translate(x, y + sy / 2, z);

function busGeometries() {
  const L = 11, W = 2.5;
  const wheels = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    wheels.push([new THREE.CylinderGeometry(0.5, 0.5, 0.32, 14).rotateZ(Math.PI / 2).translate(sx * 1.08, 0.5, sz * HALF), "#1a1a1a"]);
    wheels.push([new THREE.CylinderGeometry(0.28, 0.28, 0.34, 10).rotateZ(Math.PI / 2).translate(sx * 1.08, 0.5, sz * HALF), "#b9bcc0"]);
  }
  const body = coloredBoxes([
    [B(W, 1.15, L, 0, 0.32, 0), "#f2f2ee"], // white lower body
    [B(W + 0.02, 0.34, L + 0.02, 0, 0.5, 0), "#c2187a"], // magenta livery band
    [B(W + 0.02, 0.08, L + 0.02, 0, 1.0, 0), "#c2187a"], // magenta pin-stripe
    [B(W, 1.58, L, 0, 1.52, 0), "#f2f2ee"], // white upper body
    [B(W - 0.3, 0.26, L * 0.55, 0, 3.1, -0.8), "#e6e6e2"], // roof air-con pod
    [B(W + 0.04, 0.22, L + 0.04, 0, 0.2, 0), "#2a2a2e"], // bumper line
    [B(0.06, 0.06, 0.5, -1.3, 2.4, L / 2 - 0.3), "#222"], // mirrors
    [B(0.06, 0.06, 0.5, 1.3, 2.4, L / 2 - 0.3), "#222"],
    ...wheels,
  ]);
  const glass = coloredBoxes([
    [B(W + 0.03, 0.98, L - 2.2, 0, 1.82, -0.5), "#22303a"], // side window band
    [B(W - 0.25, 1.4, 0.06, 0, 1.45, L / 2 + 0.005), "#2a3842"], // windscreen
    [B(W - 0.5, 0.75, 0.06, 0, 1.95, -L / 2 - 0.005), "#2a3842"], // rear window
    [B(0.04, 2.0, 1.0, W / 2 + 0.01, 0.4, L / 2 - 1.3), "#2a3842"], // front door
    [B(0.04, 2.0, 1.0, W / 2 + 0.01, 0.4, 0.2), "#2a3842"], // middle door
  ]);
  const lights = coloredBoxes([
    [B(0.42, 0.16, 0.05, -0.85, 0.72, L / 2 + 0.01), "#fff6dc"],
    [B(0.42, 0.16, 0.05, 0.85, 0.72, L / 2 + 0.01), "#fff6dc"],
    [B(0.36, 0.2, 0.05, -0.9, 0.8, -L / 2 - 0.01), "#d0202a"],
    [B(0.36, 0.2, 0.05, 0.9, 0.8, -L / 2 - 0.01), "#d0202a"],
  ]);
  return { body, glass, lights, L };
}

function signTexture(route) {
  const [c, g] = makeCanvas(512, 96);
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, 512, 96);
  g.fillStyle = route.colour;
  g.fillRect(0, 0, 120, 96);
  g.fillStyle = luminance(route.colour) > 0.6 ? "#111" : "#fff";
  g.font = "bold 72px 'Segoe UI', sans-serif";
  g.textAlign = "center";
  g.fillText(route.ref, 60, 74);
  g.fillStyle = "#ffb43a";
  g.font = "bold 40px 'PingFang HK','Microsoft JhengHei',sans-serif";
  g.textAlign = "left";
  g.fillText("中大校巴", 138, 44);
  g.font = "600 30px 'Segoe UI', sans-serif";
  g.fillText(route.short, 138, 82, 365);
  return canvasTex(c, { repeat: false });
}
function luminance(hex) {
  const c = new THREE.Color(hex);
  return 0.3 * c.r + 0.59 * c.g + 0.11 * c.b;
}

// round white plate with a purple ring (mapped onto a disc)
function stopSignTexture() {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = "#6b2c7a";
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#ffffff";
  g.beginPath(); g.arc(128, 128, 104, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#6b2c7a";
  g.textAlign = "center";
  g.font = "bold 64px 'PingFang HK','Microsoft JhengHei',sans-serif";
  g.fillText("校巴", 128, 122);
  g.font = "bold 34px 'Segoe UI', sans-serif";
  g.fillText("CUHK BUS", 128, 172);
  return canvasTex(c, { repeat: false });
}

/* ---------- routes ---------- */
function prepareRoute(r, world, nameAt) {
  const raw = [];
  for (let i = 0; i < r.pts.length; i += 2) raw.push([r.pts[i] / 10, r.pts[i + 1] / 10]);
  // resample keeping bridge flags of the source segment
  const P = [raw[0]], BR = [r.br[0]];
  for (let i = 1; i < raw.length; i++) {
    const seg = resample([raw[i - 1], raw[i]], STEP).slice(1);
    const br = r.br[i - 1] && r.br[i] ? 1 : 0;
    for (const p of seg) { P.push(p); BR.push(br); }
  }
  // heights: bridges in runs use deck heights, everything else terrain; then smooth
  const Y = P.map(([x, z]) => world.terrainAt(x, z));
  for (let i = 0; i < P.length;) {
    if (!BR[i]) { i++; continue; }
    let j = i;
    while (j < P.length && BR[j]) j++;
    const run = profile(P.slice(Math.max(0, i - 1), Math.min(P.length, j + 1)), true, world);
    for (let k = i; k < j; k++) Y[k] = run[k - Math.max(0, i - 1)];
    i = j;
  }
  const Ys = Y.map((_, i) => {
    let s = 0, w = 0;
    for (let k = -4; k <= 4; k++) {
      const y = Y[Math.min(Y.length - 1, Math.max(0, i + k))];
      const wt = 5 - Math.abs(k);
      s += y * wt; w += wt;
    }
    return s / w;
  });
  const S = [0];
  for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  // curve speed limit from heading change over the next ~24 m
  const head = P.map((_, i) => {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    return Math.atan2(b[0] - a[0], b[1] - a[1]);
  });
  // heading change over the next ~24 m (either direction of travel sees the same bend)
  const turn = P.map((_, i) => {
    let t = 0;
    for (let k = Math.max(0, i - 2); k < Math.min(P.length - 1, i + 10); k++) {
      let d = head[k + 1] - head[k];
      d -= Math.round(d / (Math.PI * 2)) * Math.PI * 2;
      t += Math.abs(d);
    }
    return t;
  });
  const vCurve = turn.map((t) => V_MAX * Math.max(0.32, Math.min(1, 1.15 - t / 1.4)));
  const len = S.at(-1);
  const loop = Math.hypot(P[0][0] - P.at(-1)[0], P[0][1] - P.at(-1)[1]) < 80;
  const stops = r.stops.map((s) => ({ ...s, name: s.zh || s.en ? { zh: s.zh, en: s.en } : nameAt(s.x, s.z) })).filter((s) => s.s > 5 && s.s < len - 5);
  const m = r.en.match(/\((.*)\)/);
  return { ref: r.ref, colour: r.colour, en: r.en, short: m ? m[1] : r.en, P, Y: Ys, S, vCurve, turn, len, loop, stops };
}

function sample(route, s) {
  const { S, P, Y } = route;
  s = Math.max(0, Math.min(route.len, s));
  let lo = 0, hi = S.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
  const u = (s - S[lo]) / (S[hi] - S[lo] || 1);
  return [P[lo][0] + (P[hi][0] - P[lo][0]) * u, Y[lo] + (Y[hi] - Y[lo]) * u, P[lo][1] + (P[hi][1] - P[lo][1]) * u, lo];
}

export function buildBuses(scene, geo, world, places = geo.places) {
  const nameAt = (x, z) => {
    let best = null, bd = 160;
    for (const p of places) {
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < bd) { bd = d; best = p; }
    }
    return best ? { zh: best.zh, en: best.en } : { zh: "中大校園", en: "CUHK Campus" };
  };
  const routes = geo.bus.routes.map((r) => prepareRoute(r, world, nameAt)).filter((r) => r.len > 200);

  const { body, glass, lights, L } = busGeometries();
  const bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.15 });
  const glassMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.1, metalness: 0.5, emissive: 0xffe7b8, emissiveIntensity: 0 });
  const lightMat = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xffffff, emissiveIntensity: 0.2 });
  const signGeo = new THREE.PlaneGeometry(2.0, 0.38);

  const buses = [];
  for (const r of routes) {
    const signMat = new THREE.MeshBasicMaterial({ map: signTexture(r), toneMapped: false });
    const n = Math.max(1, Math.min(4, Math.round(r.len / 2200)));
    for (let k = 0; k < n; k++) {
      const g = new THREE.Group();
      const bm = new THREE.Mesh(body, bodyMat);
      bm.castShadow = true;
      bm.receiveShadow = true;
      const gm = new THREE.Mesh(glass, glassMat);
      const lm = new THREE.Mesh(lights, lightMat);
      const sign = new THREE.Mesh(signGeo, signMat);
      sign.position.set(0, 2.78, L / 2 + 0.04);
      const back = sign.clone();
      back.position.set(0, 2.55, -L / 2 - 0.04);
      back.rotation.y = Math.PI;
      const side = sign.clone();
      side.position.set(1.27, 2.95, 2.5);
      side.rotation.y = Math.PI / 2;
      g.add(bm, gm, lm, sign, back, side);
      scene.add(g);
      const s0 = (r.len * (k + 0.15)) / n;
      const nextStop = r.stops.findIndex((st) => st.s > s0);
      buses.push({ id: buses.length, route: r, group: g, s: s0, dir: 1, v: 0, dwell: 0, nextStop: nextStop < 0 ? r.stops.length : nextStop, pos: new THREE.Vector3(), fwd: [0, 1], yaw: 0, status: "" });
    }
  }

  const stops = stopSites(geo);
  buildStopShelters(scene, geo, world, stops);

  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function place(b) {
    const r = b.route;
    const sf = b.s + b.dir * HALF, sr = b.s - b.dir * HALF;
    const wrap = (s) => (r.loop ? ((s % r.len) + r.len) % r.len : s);
    let [fx, fy, fz] = sample(r, wrap(sf)), [rx, ry, rz] = sample(r, wrap(sr));
    const L = Math.hypot(fx - rx, fz - rz) || 1;
    const tx = (fx - rx) / L, tz = (fz - rz) / L;
    // left of travel direction; front and rear share one offset so the bus stays straight
    const ox = tz * LANE, oz = -tx * LANE;
    fx += ox; rx += ox; fz += oz; rz += oz;
    tmpA.set(fx, fy, fz);
    tmpB.set(rx, ry, rz);
    b.group.position.copy(tmpA).add(tmpB).multiplyScalar(0.5);
    b.group.position.y += 0.05;
    b.group.lookAt(tmpA.x, tmpA.y + 0.05, tmpA.z);
    b.pos.copy(b.group.position);
    b.yaw = Math.atan2(tx, tz);
    b.fwd[0] = tx; b.fwd[1] = tz;
  }

  // Is `o` in the lane ahead of `b`? Returns the along-distance from b's centre, or Infinity.
  function aheadOf(b, ox, oz, halfW, range) {
    const dx = ox - b.pos.x, dz = oz - b.pos.z;
    const along = dx * b.fwd[0] + dz * b.fwd[1];
    if (along <= 0 || along > range) return Infinity;
    const lat = Math.abs(dx * b.fwd[1] - dz * b.fwd[0]);
    return lat < halfW ? along : Infinity;
  }

  // Speed cap from whatever is in front: other buses (any route) and people on the road.
  function obstacleLimit(b, people) {
    let gap = Infinity;
    for (const o of buses) {
      if (o === b) continue;
      const along = aheadOf(b, o.pos.x, o.pos.z, 2.6, 40);
      if (along === Infinity) continue;
      const aligned = b.fwd[0] * o.fwd[0] + b.fwd[1] * o.fwd[1] > 0.5;
      // crossing paths: only one of the two gives way, otherwise both would wait forever.
      // A bus going straight has priority over a turning one.
      if (!aligned && aheadOf(o, b.pos.x, b.pos.z, 2.6, 40) !== Infinity) {
        const yieldsToO = b.turning && !o.turning ? true : o.turning && !b.turning ? false : b.id > o.id;
        if (!yieldsToO) continue;
      }
      gap = Math.min(gap, along - BUS_L - GAP);
    }
    if (people) {
      const along = people.nearestAhead(b.pos.x, b.pos.z, b.fwd[0], b.fwd[1], 1.8, BUS_L / 2 + 16);
      if (along !== Infinity) gap = Math.min(gap, along - BUS_L / 2 - 1.5);
    }
    return gap === Infinity ? Infinity : Math.sqrt(2 * DEC * 1.5 * Math.max(0, gap));
  }

  const TURN = 0.6; // rad of heading change ahead that counts as a turn
  const wrapS = (r, s) => (r.loop ? ((s % r.len) + r.len) % r.len : Math.max(0, Math.min(r.len, s)));
  const idxAt = (r, s) => sample(r, wrapS(r, s))[3];
  // Lane point on b's route at arc length s (with the keep-left offset)
  function lanePoint(b, s) {
    const r = b.route;
    const [x, , z] = sample(r, wrapS(r, s)), [x2, , z2] = sample(r, wrapS(r, s + b.dir));
    const L = Math.hypot(x2 - x, z2 - z) || 1, tx = (x2 - x) / L, tz = (z2 - z) / L;
    return [x + tz * LANE, z - tx * LANE];
  }
  // Is anything (another bus now or within the next few seconds, or a person) inside b's turn sweep?
  function sweepBlocked(b, s0, s1, people) {
    const pts = [];
    for (let s = s0; s <= s1; s += 2) pts.push(lanePoint(b, b.s + b.dir * s));
    for (const o of buses) {
      if (o === b) continue;
      if (Math.abs(o.pos.x - b.pos.x) > 80 || Math.abs(o.pos.z - b.pos.z) > 80) continue;
      // a bus leading us along the same lane is handled by normal following
      const aligned = b.fwd[0] * o.fwd[0] + b.fwd[1] * o.fwd[1] > 0.8;
      if (aligned && o.route === b.route && o.dir === b.dir) continue;
      if (o.holdingTurn && b.id < o.id) continue; // both waiting at turns: lower id goes first
      const moving = o.dwell > 0 ? 0 : o.v;
      for (const t of [0, 1, 2, 3]) {
        const cx = o.pos.x + o.fwd[0] * moving * t, cz = o.pos.z + o.fwd[1] * moving * t;
        for (const [px, pz] of pts) {
          const dx = px - cx, dz = pz - cz;
          const along = Math.max(-BUS_L / 2, Math.min(BUS_L / 2, dx * o.fwd[0] + dz * o.fwd[1]));
          if (Math.hypot(dx - o.fwd[0] * along, dz - o.fwd[1] * along) < 2.7) return { bus: o, t, stopped: !moving };
        }
        if (!moving) break;
      }
    }
    if (people && people.anyNear) for (const [px, pz] of pts) if (people.anyNear(px, pz, 2.2)) return { people: true };
    return null;
  }

  function update(dt, people) {
    for (const b of buses) b.turning = b.dwell <= 0 && b.route.turn[idxAt(b.route, b.s)] > TURN;
    for (const b of buses) {
      const r = b.route;
      if (b.dwell > 0) {
        b.dwell -= dt;
        if (b.dwell <= 0) {
          if (b.atEnd) {
            b.atEnd = false;
            if (r.loop) { b.s = 0; b.nextStop = 0; }
            else { b.dir = -b.dir; b.nextStop = b.dir > 0 ? 0 : r.stops.length - 1; }
          } else b.nextStop += b.dir;
        }
        place(b);
        continue;
      }
      const st = r.stops[b.nextStop];
      const target = st ? st.s : b.dir > 0 ? r.len - HALF - 1 : HALF + 1;
      const dist = Math.max(0, (target - b.s) * b.dir);
      const [, , , i] = sample(r, b.s);
      let block = obstacleLimit(b, people);
      // turning: stop at a hold line before the bend until the whole sweep is clear
      b.holdingTurn = false;
      if (b.committed > 0) b.committed -= b.v * dt;
      if (!(b.committed > 0)) {
        let entry = -1;
        for (let d = 2; d <= 28; d += 2) if (r.turn[idxAt(r, b.s + b.dir * d)] > TURN) { entry = d; break; }
        if (b.turning) entry = 0;
        if (entry >= 0) {
          const hold = Math.max(0, entry - 4);
          const by = sweepBlocked(b, entry, entry + 30, people);
          if (by && (b.turnWait || 0) < 25) {
            b.holdingTurn = true;
            b.holdBy = by;
            b.turnWait = (b.turnWait || 0) + dt;
            block = Math.min(block, hold < 0.8 ? 0 : Math.sqrt(2 * DEC * hold));
          } else if (entry <= 4) {
            b.committed = entry + 30; // metres until the bend is cleared
            b.turnWait = 0;
          }
        }
      }
      b.blocked = block < 0.5;
      const vLim = Math.min(r.vCurve[i], Math.sqrt(2 * DEC * dist) + 0.3, block);
      b.v = b.v < vLim ? Math.min(vLim, b.v + ACC * dt) : Math.max(vLim, b.v - DEC * 4 * dt);
      b.s += b.dir * b.v * dt;
      if (dist < 0.6) {
        b.s = target;
        b.v = 0;
        b.dwell = st ? DWELL : 20;
        b.atEnd = !st;
        b.lastStop = st ? st.name : b.dir > 0 ? (r.stops.at(-1)?.name ?? null) : (r.stops[0]?.name ?? null);
      }
      place(b);
    }
  }
  buses.forEach(place);

  return {
    buses,
    routes,
    stops,
    update,
    setNight(n) {
      glassMat.emissiveIntensity = n ? 0.9 : 0;
      lightMat.emissiveIntensity = n ? 4 : 0.2;
    },
    status(b) {
      const st = b.route.stops[b.nextStop];
      const kmh = Math.round(b.v * 3.6);
      const where = st ? `${st.name.zh || st.name.en} ${st.name.en || ""}`.trim() : "Terminus 總站";
      if (b.dwell > 0 && !b.atEnd) return `🚏 At stop · boarding (${Math.ceil(b.dwell)}s) · ${where}`;
      if (b.holdingTurn && b.v < 0.5) return `↪ Waiting to turn · road not clear · next: ${where}`;
      return `${b.blocked ? "✋ Waiting for traffic · " : `${kmh} km/h · `}next: ${where}`;
    },
  };
}

/* ---------- bus stops ---------- */
function routeSegments(geo) {
  const segs = [];
  for (const r of geo.bus.routes) for (let i = 2; i < r.pts.length; i += 2) segs.push([r.pts[i - 2] / 10, r.pts[i - 1] / 10, r.pts[i] / 10, r.pts[i + 1] / 10]);
  return segs;
}
function nearestOn(segs, x, z) {
  let best = null, bd = Infinity;
  for (const [ax, az, bx, bz] of segs) {
    const vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz || 1;
    const u = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / L2));
    const px = ax + vx * u, pz = az + vz * u, d = Math.hypot(x - px, z - pz);
    if (d < bd) { bd = d; const L = Math.sqrt(L2); best = { px, pz, d, tx: vx / L, tz: vz / L }; }
  }
  return best;
}

// One shelter per stop, on the kerb of the side the stop is on (left of travel when the stop node sits on the road).
const KERB = 3.9; // centreline to shelter front edge
export function stopSites(geo) {
  const segs = routeSegments(geo);
  const clusters = {};
  const add = (st, ref) => {
    const key = `${Math.round(st.x / 6)},${Math.round(st.z / 6)}`;
    const c = (clusters[key] = clusters[key] || { x: st.x, z: st.z, refs: new Set(), zh: st.zh, en: st.en });
    if (ref) c.refs.add(ref);
  };
  for (const r of geo.bus.routes) for (const st of r.stops) add(st, r.ref);
  for (const s of geo.bus.stops) add(s, null);
  const sites = [];
  for (const c of Object.values(clusters)) {
    const n = nearestOn(segs, c.x, c.z);
    if (!n || n.d > 25) continue;
    const lx = n.tz, lz = -n.tx; // left of the segment direction
    const side = n.d < 1.5 ? 1 : Math.sign((c.x - n.px) * lx + (c.z - n.pz) * lz) || 1;
    const nx = lx * side, nz = lz * side;
    const many = c.refs.size >= 2;
    sites.push({ x: n.px + nx * KERB, z: n.pz + nz * KERB, tx: n.tx, tz: n.tz, nx, nz, n: c.refs.size, len: many ? 12 : 8, zh: c.zh, en: c.en });
  }
  return sites;
}

const DEPTH = 2.8, ROOF_H = 2.75;
function buildStopShelters(scene, geo, world, sites) {
  const roof = new Bucket(), metal = new Bucket(), glass = new Bucket();
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xb5babd, roughness: 0.5, metalness: 0.35, side: THREE.DoubleSide });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x8a8e90, roughness: 0.45, metalness: 0.55 });
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x6b2c7a, roughness: 0.45, metalness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xa9c0cc, transparent: true, opacity: 0.35, roughness: 0.08, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const plateMat = new THREE.MeshStandardMaterial({ map: stopSignTexture(), roughness: 0.6, side: THREE.DoubleSide });
  const plateGeo = new THREE.CircleGeometry(0.36, 32).translate(0, 2.55, 0.05);
  const posts = [], poles = []; // [x, y, z, height, radius]
  const segs = routeSegments(geo);
  const roads = world.roads || [];
  // sloped slab between two plan points at heights ya, yb, width w (centred on the line)
  const slab = (B, ax, az, ya, bx, bz, yb, w, t = 0.12) => {
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
    const px = (-dz / L) * (w / 2), pz = (dx / L) * (w / 2);
    for (const y of [t, 0]) {
      const b = B.n;
      B.pos.push(ax - px, ya + y, az - pz, ax + px, ya + y, az + pz, bx - px, yb + y, bz - pz, bx + px, yb + y, bz + pz);
      B.uv.push(0, 0, 1, 0, 0, L / 3, 1, L / 3);
      if (y) B.quad(b, b + 2, b + 1, b + 3);
      else B.quad(b, b + 1, b + 2, b + 3);
    }
    for (const s of [-1, 1]) { // fascia edges
      const b = B.n;
      const ex = s * px, ez = s * pz;
      B.pos.push(ax + ex, ya - 0.18, az + ez, ax + ex, ya + t, az + ez, bx + ex, yb - 0.18, bz + ez, bx + ex, yb + t, bz + ez);
      B.uv.push(0, 0, 0, 0.1, L / 3, 0, L / 3, 0.1);
      B.quad(b, b + 2, b + 1, b + 3);
    }
  };
  const roadClear = (x, z) => {
    const r = nearestOn(segs, x, z);
    if (r && r.d < 4.6) return false;
    for (const rd of roads) {
      if (rd.mat !== "main" && rd.mat !== "service" && rd.mat !== "oneway" && rd.mat !== "motorway") continue;
      if (x < rd.bb[0] || x > rd.bb[2] || z < rd.bb[1] || z > rd.bb[3]) continue;
      for (let i = 1; i < rd.pts.length; i++) {
        const [ax, az] = rd.pts[i - 1], [bx, bz] = rd.pts[i];
        const vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz || 1;
        const u = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / L2));
        if (Math.hypot(x - ax - vx * u, z - az - vz * u) < rd.w / 2 + 0.6) return false;
      }
    }
    return true;
  };
  const walkNodes = [];
  for (let i = 0; i < geo.walk.n.length; i += 2) walkNodes.push([geo.walk.n[i] / 10, geo.walk.n[i + 1] / 10]);
  let walkways = 0;

  for (const st of sites) {
    const g0 = world.terrainAt(st.x + st.nx * 1.4, st.z + st.nz * 1.4);
    const at = (al, out) => [st.x + st.tx * al + st.nx * out, st.z + st.tz * al + st.nz * out];
    const yaw = Math.atan2(st.tx, st.tz);
    // canopy over the waiting area, slightly overhanging the kerb
    // mono-pitch roof: low at the kerb, rising towards the back
    const [ax, az] = at(0, -0.6), [bx, bz] = at(0, DEPTH + 0.2);
    slab(roof, ax, az, g0 + ROOF_H - 0.28, bx, bz, g0 + ROOF_H + 0.04, st.len);
    for (let al = -st.len / 2 + 0.4; al <= st.len / 2 - 0.39; al += (st.len - 0.8) / Math.round((st.len - 0.8) / 3)) {
      const [px, pz] = at(al, DEPTH - 0.25);
      posts.push([px, g0 - 0.2, pz, ROOF_H + 0.2, 0.065]);
    }
    // glass back screen and a bench
    const [cx, cz] = at(0, DEPTH - 0.15);
    glass.box(cx, g0 + 0.25, cz, 0.04, 2.1, st.len * 0.6, yaw);
    const [bx2, bz2] = at(0, DEPTH - 0.65);
    metal.box(bx2, g0 + 0.42, bz2, 0.42, 0.06, Math.min(4, st.len * 0.35), yaw);
    for (const s of [-1, 1]) {
      const [lx, lz] = at(s * Math.min(1.8, st.len * 0.16), DEPTH - 0.65);
      metal.box(lx, g0, lz, 0.36, 0.42, 0.06, yaw);
    }
    // stop sign at the leading end
    const [sx, sz] = at(st.len / 2 + 0.6, 0.35);
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.set(sx, world.terrainAt(sx, sz), sz);
    plate.rotation.y = Math.atan2(-st.nx, -st.nz);
    plate.castShadow = true;
    poles.push([sx, plate.position.y - 0.2, sz, 3.1, 0.045]);
    scene.add(plate);

    // covered walkway from the back of the shelter to the nearest building entrance or footpath
    const ox = st.x + st.nx * DEPTH, oz = st.z + st.nz * DEPTH;
    let best = null;
    for (let deg = -70; deg <= 70; deg += 10) {
      const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const dx = st.nx * c - st.nz * s, dz = st.nx * s + st.nz * c;
      let prevY = world.terrainAt(ox, oz);
      for (let d = 1; d <= 45; d++) {
        const x = ox + dx * d, z = oz + dz * d, gy = world.terrainAt(x, z);
        if (Math.abs(gy - prevY) > 1.2 || !roadClear(x, z)) break;
        prevY = gy;
        if (world.roofAt(x, z) > gy + 2.5) {
          if (d > 2 && (!best || d < best.d)) best = { d: d - 0.5, dx, dz };
          break;
        }
      }
    }
    if (!best) {
      let bd = Infinity;
      for (const [x, z] of walkNodes) {
        const dx = x - ox, dz = z - oz, d = Math.hypot(dx, dz);
        if (d < 5 || d > 35 || d >= bd || (dx * st.nx + dz * st.nz) / d < 0.3) continue;
        let ok = true;
        for (let k = 1; k < d; k += 1) if (!roadClear(ox + (dx / d) * k, oz + (dz / d) * k)) { ok = false; break; }
        if (ok) { bd = d; best = { d, dx: dx / d, dz: dz / d }; }
      }
    }
    if (best) {
      walkways++;
      const n = Math.max(1, Math.ceil(best.d / 2));
      let px = ox - best.dx * 0.6, pz = oz - best.dz * 0.6, py = g0 + ROOF_H + 0.02;
      for (let k = 1; k <= n; k++) {
        const x = ox + (best.dx * best.d * k) / n, z = oz + (best.dz * best.d * k) / n;
        const y = Math.min(py + 0.6, Math.max(py - 0.6, world.terrainAt(x, z) + ROOF_H));
        slab(roof, px, pz, py, x, z, y, 2.8);
        if (k % 2 === 0 || k === n) for (const s of [-1, 1]) {
          const qx = x + best.dz * s * 1.25, qz = z - best.dx * s * 1.25;
          posts.push([qx, world.terrainAt(qx, qz) - 0.2, qz, y - world.terrainAt(qx, qz) + 0.2, 0.06]);
        }
        px = x; pz = z; py = y;
      }
    }
  }
  for (const [B, m, shadow] of [[roof, roofMat, true], [metal, metalMat, true], [glass, glassMat, false]]) {
    const mesh = B.mesh(m, { shadow });
    if (mesh) scene.add(mesh);
  }
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (const [list, m] of [[posts, metalMat], [poles, poleMat]]) {
    if (!list.length) continue;
    const im = new THREE.InstancedMesh(cyl, m, list.length);
    list.forEach(([x, y, z, h, r], i) => im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(r, h, r))));
    im.castShadow = im.receiveShadow = true;
    scene.add(im);
  }
  return { shelters: sites.length, walkways };
}
