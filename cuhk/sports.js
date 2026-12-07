import * as THREE from "three";
import { inPoly, orientedFrame } from "./ground.js";
import { rand } from "./textures.js";

/* Sports grounds: goals and hoops on the painted pitches, plus the people using them.
   Each athlete is a plain object {x, y, z, yaw, phase, amp, shirt, pants} that people.js renders. */

const KITS = [["#5b2a86", "#f4f4f2"], ["#f4f4f2", "#1c1d21"], ["#c8312e", "#1c1d21"], ["#2b4c8c", "#f4f4f2"], ["#f2d24b", "#2b4c8c"]];
const SPORT_SHIRTS = ["#f4f4f2", "#1d1f24", "#c8312e", "#2b4c8c", "#5b2a86", "#e8743b", "#3d9a5a", "#8fb4d9", "#f2d24b"];
const SHORTS = ["#1c1d21", "#2a2a2e", "#2f4466", "#f4f4f2", "#6d7075"];

function frameOf(pts) {
  const f = orientedFrame(pts);
  const c = Math.cos(f.ang), s = Math.sin(f.ang);
  f.toWorld = (u, v) => [u * c - v * s, u * s + v * c];
  f.yaw = (du, dv) => { const [x, z] = f.toWorld(du, dv); return Math.atan2(x, z); };
  f.W = f.x1 - f.x0;
  f.H = f.z1 - f.z0;
  f.cu = (f.x0 + f.x1) / 2;
  f.cv = (f.z0 + f.z1) / 2;
  return f;
}

const white = new THREE.MeshStandardMaterial({ color: 0xf2f2f0, roughness: 0.5, metalness: 0.2 });
const netMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, roughness: 0.9, side: THREE.DoubleSide, depthWrite: false });
const poleMat = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.5, metalness: 0.5 });
const boardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, roughness: 0.2 });
const rimMat = new THREE.MeshStandardMaterial({ color: 0xe0561b, roughness: 0.5, metalness: 0.4 });

function goal(w, h, d) {
  const g = new THREE.Group();
  const r = 0.06;
  const post = new THREE.CylinderGeometry(r, r, h, 8).translate(0, h / 2, 0);
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(post, white);
    p.position.x = (s * w) / 2;
    g.add(p);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 8).rotateZ(Math.PI / 2).translate(0, h, 0), white);
  g.add(bar);
  // net: back, roof and two sides
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, -d), netMat);
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(Math.PI / 2).translate(0, h, -d / 2), netMat);
  g.add(back, roof);
  for (const s of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.PlaneGeometry(d, h).rotateY(Math.PI / 2).translate((s * w) / 2, h / 2, -d / 2), netMat);
    g.add(side);
  }
  g.traverse((o) => { if (o.isMesh && o.material !== netMat) o.castShadow = true; });
  return g;
}

function hoop() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.4, 10).translate(0, 1.7, -1.1), poleMat);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.1).translate(0, 3.35, -0.55), poleMat);
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.05, 0.05).translate(0, 3.42, 0), boardMat);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.02, 6, 20).rotateX(Math.PI / 2).translate(0, 3.05, 0.38), rimMat);
  const net = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.15, 0.42, 12, 1, true).translate(0, 2.84, 0.38), netMat);
  pole.castShadow = board.castShadow = true;
  g.add(pole, arm, board, rim, net);
  return g;
}

function addAt(scene, world, obj, x, z, yaw) {
  obj.position.set(x, world.terrainAt(x, z) + 0.1, z);
  obj.rotation.y = yaw;
  scene.add(obj);
}

export function buildSports(scene, world, { campus } = {}) {
  const R = rand(4242);
  const onCampus = (pts) => !campus || pts.some(([x, z]) => inPoly(x, z, campus));
  const athletes = [];
  const games = [];
  const ballGeo = new THREE.SphereGeometry(0.12, 10, 8);
  const footballMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.5 });
  const basketMat = new THREE.MeshStandardMaterial({ color: 0xd8641c, roughness: 0.7 });
  const person = (shirt, pants) => {
    const a = { x: 0, y: 0, z: 0, yaw: 0, phase: R() * 6, amp: 0, shirt, pants, vx: 0, vz: 0 };
    athletes.push(a);
    return a;
  };
  const moveTo = (a, tx, tz, vmax, dt) => {
    const dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz);
    const want = d > 0.3 ? Math.min(vmax, d * 1.6) : 0;
    const wx = d > 0 ? (dx / d) * want : 0, wz = d > 0 ? (dz / d) * want : 0;
    const k = Math.min(1, dt * 3);
    a.vx += (wx - a.vx) * k;
    a.vz += (wz - a.vz) * k;
    a.x += a.vx * dt;
    a.z += a.vz * dt;
    const sp = Math.hypot(a.vx, a.vz);
    if (sp > 0.4) {
      let dy = Math.atan2(a.vx, a.vz) - a.yaw;
      dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
      a.yaw += dy * Math.min(1, dt * 8);
    }
    a.phase += dt * (sp < 0.2 ? 0 : sp > 2.2 ? 7 + sp * 1.6 : sp * 4.4);
    a.amp = sp < 0.2 ? 0 : Math.min(1.7, 0.7 + sp * 0.22);
    a.y = world.terrainAt(a.x, a.z) + 0.02;
    return d;
  };
  const face = (a, x, z, dt) => {
    let dy = Math.atan2(x - a.x, z - a.z) - a.yaw;
    dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
    a.yaw += dy * Math.min(1, dt * 4);
  };

  const soccer = world.areas.filter((a) => a.k === "pitch:soccer" && onCampus(a.pts));
  const courts = world.areas.filter((a) => a.k === "pitch:basketball" && onCampus(a.pts));
  const tracks = world.areas.filter((a) => a.k === "track" && onCampus(a.pts));

  /* ---------- football ---------- */
  for (const area of soccer) {
    const f = frameOf(area.pts);
    if (f.W < 30 || f.H < 18) continue;
    const big = f.W > 70;
    const [gw, gh] = big ? [7.32, 2.44] : [5, 2];
    for (const s of [-1, 1]) {
      const u = s < 0 ? f.x0 + 1.5 : f.x1 - 1.5;
      const [x, z] = f.toWorld(u, f.cv);
      addAt(scene, world, goal(gw, gh, 1.6), x, z, f.yaw(-s, 0));
    }
    const per = big ? 6 : 4;
    const kitA = KITS[(R() * KITS.length) | 0];
    let kitB = KITS[(R() * KITS.length) | 0];
    if (kitB === kitA) kitB = KITS[(KITS.indexOf(kitA) + 1) % KITS.length];
    const players = [];
    for (let team = 0; team < 2; team++) {
      for (let i = 0; i < per; i++) {
        const gk = i === 0;
        const kit = team ? kitB : kitA;
        const a = person(gk ? "#3ec46d" : kit[0], kit[1]);
        const dirU = team ? 1 : -1; // own goal side
        const row = gk ? 0.47 : i <= per / 2 ? 0.27 : 0.08;
        const col = gk ? 0 : ((i % 3) - 1) * 0.3;
        a.home = [f.cu + dirU * row * f.W, f.cv + col * f.H];
        a.team = team; a.gk = gk;
        [a.x, a.z] = f.toWorld(...a.home);
        a.u = a.home[0]; a.v = a.home[1];
        players.push(a);
      }
    }
    const ball = new THREE.Mesh(ballGeo, footballMat);
    ball.castShadow = true;
    scene.add(ball);
    const g = { f, players, ball, bu: f.cu, bv: f.cv, bvu: 0, bvv: 0, by: 0.12, bvy: 0, cool: 0 };
    g.update = (dt) => {
      // ball physics in pitch coordinates
      g.bu += g.bvu * dt; g.bv += g.bvv * dt;
      const fr = Math.exp(-(g.by > 0.15 ? 0.15 : 0.9) * dt);
      g.bvu *= fr; g.bvv *= fr;
      g.bvy -= 9.8 * dt; g.by += g.bvy * dt;
      if (g.by < 0.12) { g.by = 0.12; g.bvy = Math.abs(g.bvy) > 1.5 ? -g.bvy * 0.45 : 0; }
      const inU = g.bu > f.x0 + 1.5 && g.bu < f.x1 - 1.5, inV = g.bv > f.z0 + 1.5 && g.bv < f.z1 - 1.5;
      if (!inU || !inV) {
        // out of play (or a goal): restart from the centre spot
        if (!inU && Math.abs(g.bv - f.cv) < gw / 2) g.goals = (g.goals || 0) + 1;
        g.bu = f.cu; g.bv = f.cv; g.bvu = g.bvv = 0; g.by = 0.12; g.cool = 1.5;
      }
      g.cool -= dt;
      // the nearest outfield player of each team chases the ball, the rest hold shape
      for (let team = 0; team < 2; team++) {
        let best = null, bd = Infinity;
        for (const p of players) if (p.team === team && !p.gk) {
          const d = Math.hypot(p.u - g.bu, p.v - g.bv);
          if (d < bd) { bd = d; best = p; }
        }
        for (const p of players) {
          if (p.team !== team) continue;
          let tu, tv, vmax;
          if (p.gk) {
            const gu = p.home[0];
            tu = gu + (g.bu - gu) * 0.06; tv = f.cv + Math.max(-gw / 2, Math.min(gw / 2, (g.bv - f.cv) * 0.3)); vmax = 3;
          } else if (p === best) {
            tu = g.bu; tv = g.bv; vmax = 5.6;
          } else {
            tu = p.home[0] + (g.bu - f.cu) * 0.55; tv = p.home[1] + (g.bv - f.cv) * 0.35; vmax = 3.4;
          }
          const [tx, tz] = f.toWorld(tu, tv);
          moveTo(p, tx, tz, vmax, dt);
          const c = Math.cos(-f.ang), s = Math.sin(-f.ang);
          p.u = p.x * c - p.z * s; p.v = p.x * s + p.z * c;
          if (Math.hypot(p.vx, p.vz) < 0.4) face(p, ...f.toWorld(g.bu, g.bv), dt);
          // kick when close to a slow ball
          if (g.cool <= 0 && g.by < 0.4 && Math.hypot(p.u - g.bu, p.v - g.bv) < 0.9 && Math.hypot(g.bvu, g.bvv) < 3.5) {
            const attack = team ? -1 : 1; // team 0 defends -u, attacks +u
            const mates = players.filter((m) => m.team === team && m !== p && !m.gk && (m.u - p.u) * attack > -4);
            let tu2, tv2, sp, lift = 0;
            if (mates.length && R() < 0.65) {
              const m = mates[(R() * mates.length) | 0];
              tu2 = m.u + attack * 2; tv2 = m.v;
              const d = Math.hypot(tu2 - g.bu, tv2 - g.bv);
              sp = Math.min(17, 3 + d * 0.9);
              if (d > 22) lift = 5;
            } else {
              const goalU = attack > 0 ? f.x1 - 1.5 : f.x0 + 1.5;
              const d = Math.abs(goalU - g.bu);
              tu2 = d < 25 ? goalU : g.bu + attack * 8; tv2 = d < 25 ? f.cv + (R() - 0.5) * gw * 1.3 : g.bv + (R() - 0.5) * 6;
              sp = d < 25 ? 16 : 6;
            }
            const du = tu2 - g.bu, dv = tv2 - g.bv, L = Math.hypot(du, dv) || 1;
            g.bvu = (du / L) * sp; g.bvv = (dv / L) * sp; g.bvy = lift;
            g.cool = 0.5;
          }
        }
      }
      const [bx, bz] = f.toWorld(g.bu, g.bv);
      ball.position.set(bx, world.terrainAt(bx, bz) + g.by, bz);
      ball.rotation.x += Math.hypot(g.bvu, g.bvv) * dt * 3;
    };
    games.push(g);
  }

  /* ---------- basketball ---------- */
  for (const area of courts) {
    const f = frameOf(area.pts);
    if (f.W < 12 || f.H < 8) continue;
    const m = Math.min(1.5, Math.min(f.W, f.H) * 0.06);
    const hoops = [-1, 1].map((s) => {
      const u = s < 0 ? f.x0 + m + 1.2 : f.x1 - m - 1.2;
      const [x, z] = f.toWorld(u, f.cv);
      addAt(scene, world, hoop(), x, z, f.yaw(-s, 0));
      return { u: u - s * 0.38, s };
    });
    if (R() < 0.25) continue; // some courts are empty
    const side = hoops[(R() * 2) | 0];
    const n = 3 + ((R() * 3) | 0);
    const players = [];
    for (let i = 0; i < n; i++) {
      const a = person(SPORT_SHIRTS[(R() * SPORT_SHIRTS.length) | 0], SHORTS[(R() * SHORTS.length) | 0]);
      a.tu = side.u - side.s * (2 + R() * 6); a.tv = f.cv + (R() - 0.5) * 8;
      [a.x, a.z] = f.toWorld(a.tu, a.tv);
      a.wait = R() * 3;
      players.push(a);
    }
    const ball = new THREE.Mesh(ballGeo, basketMat);
    ball.scale.setScalar(1.0);
    ball.castShadow = true;
    scene.add(ball);
    const g = { f, players, ball, holder: players[0], t: 0, shot: null, hold: 2 + R() * 2 };
    g.update = (dt) => {
      g.t += dt;
      for (const p of players) {
        p.wait -= dt;
        if (p.wait <= 0) {
          p.tu = side.u - side.s * (1.5 + R() * 6.5); p.tv = f.cv + (R() - 0.5) * 9;
          p.wait = 1.5 + R() * 3;
        }
        let tu = p.tu, tv = p.tv, vmax = 2.6;
        if (!g.holder && !g.shot && p === g.chaser) { tu = g.loose[0]; tv = g.loose[1]; vmax = 4; }
        moveTo(p, ...f.toWorld(tu, tv), vmax, dt);
        if (Math.hypot(p.vx, p.vz) < 0.3) face(p, ...f.toWorld(side.u, f.cv), dt);
      }
      const rim = f.toWorld(side.u, f.cv);
      const rimY = world.terrainAt(...rim) + 3.05;
      if (g.holder) {
        const h = g.holder;
        g.hold -= dt;
        const bx = h.x + Math.sin(h.yaw + 0.6) * 0.4, bz = h.z + Math.cos(h.yaw + 0.6) * 0.4;
        ball.position.set(bx, h.y + 0.15 + Math.abs(Math.sin(g.t * 7)) * 0.8, bz);
        if (g.hold <= 0) {
          face(h, ...rim, 1);
          g.shot = { from: [bx, h.y + 2.2, bz], t: 0, dur: 1.0 + R() * 0.3, make: R() < 0.45 };
          g.holder = null;
        }
      } else if (g.shot) {
        const s = g.shot;
        s.t += dt;
        const k = Math.min(1, s.t / s.dur);
        const ex = rim[0] + (s.make ? 0 : (R() - 0.5) * 0.3), ez = rim[1];
        ball.position.set(s.from[0] + (ex - s.from[0]) * k, s.from[1] + (rimY + 0.1 - s.from[1]) * k + Math.sin(k * Math.PI) * 2.2, s.from[2] + (ez - s.from[2]) * k);
        if (k >= 1) {
          // rebound lands somewhere near the hoop; the nearest player goes for it
          const lu = side.u - side.s * (1 + R() * 3), lv = f.cv + (R() - 0.5) * 4;
          g.loose = [lu, lv];
          g.shot = null;
          let bd = Infinity;
          for (const p of players) {
            const [px, pz] = f.toWorld(lu, lv);
            const d = Math.hypot(p.x - px, p.z - pz);
            if (d < bd) { bd = d; g.chaser = p; }
          }
          g.fall = 0.6;
        }
      } else {
        const [lx, lz] = f.toWorld(...g.loose);
        g.fall = Math.max(0, g.fall - dt);
        ball.position.set(lx, world.terrainAt(lx, lz) + 0.12 + Math.abs(Math.sin(g.t * 6)) * g.fall * 2, lz);
        if (Math.hypot(g.chaser.x - lx, g.chaser.z - lz) < 0.7) { g.holder = g.chaser; g.hold = 1.5 + R() * 3; }
      }
    };
    games.push(g);
  }

  /* ---------- running track: joggers on the inside lanes ---------- */
  for (const area of tracks) {
    const f = frameOf(area.pts);
    if (f.W < 100 || f.H < 40) continue;
    const r0 = f.H / 2, straight = f.W - f.H;
    const n = 10 + ((R() * 6) | 0);
    const lanes = [];
    for (let i = 0; i < n; i++) {
      const a = person(SPORT_SHIRTS[(R() * SPORT_SHIRTS.length) | 0], SHORTS[(R() * SHORTS.length) | 0]);
      const walker = R() < 0.25;
      lanes.push({ a, s: R(), lane: 0.9 + ((R() * 4) | 0) * 1.22, speed: walker ? 1.3 + R() * 0.3 : 2.7 + R() * 1.8 });
    }
    const at = (s, lane) => {
      const r = r0 - lane;
      const L = 2 * straight + 2 * Math.PI * r;
      let d = (((s % 1) + 1) % 1) * L;
      const cu = f.cu, cv = f.cv, hs = straight / 2;
      if (d < straight) return [cu - hs + d, cv + r];
      d -= straight;
      if (d < Math.PI * r) { const t = d / r; return [cu + hs + Math.sin(t) * r, cv + Math.cos(t) * r]; }
      d -= Math.PI * r;
      if (d < straight) return [cu + hs - d, cv - r];
      d -= straight;
      const t = d / r;
      return [cu - hs - Math.sin(t) * r, cv - Math.cos(t) * r];
    };
    const g = {
      update(dt) {
        for (const l of lanes) {
          const r = r0 - l.lane, L = 2 * straight + 2 * Math.PI * r;
          l.s += (l.speed * dt) / L;
          const [x, z] = f.toWorld(...at(l.s, l.lane));
          const a = l.a;
          const dx = x - a.x, dz = z - a.z;
          if (Math.abs(dx) + Math.abs(dz) > 1e-4) a.yaw = Math.atan2(dx, dz);
          a.x = x; a.z = z;
          a.y = world.terrainAt(x, z) + 0.02;
          a.phase += dt * (l.speed > 2 ? 7 + l.speed * 1.6 : l.speed * 4.4);
          a.amp = l.speed > 2 ? Math.min(1.7, 0.7 + l.speed * 0.22) : 1;
        }
      },
    };
    g.update(0.01);
    games.push(g);
  }

  return {
    athletes,
    update(dt) {
      const h = Math.min(dt, 0.05);
      for (const g of games) g.update(h);
    },
  };
}
