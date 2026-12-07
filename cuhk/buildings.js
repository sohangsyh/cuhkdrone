import * as THREE from "three";
import { FACADE, detailNoiseTex, facadeArrayTexture, rand } from "./textures.js";

const facadeTex = facadeArrayTexture();
const noiseTex = detailNoiseTex();

export function buildingMaterial(night, maxAniso) {
  facadeTex.anisotropy = maxAniso;
  const uniforms = {
    uFacade: { value: facadeTex },
    uNoise: { value: noiseTex },
    uNight: night,
    uFloorH: { value: FACADE.floorH },
    uBayW: { value: FACADE.bayW },
    uRoof: { value: FACADE.roof.map((c) => new THREE.Color(...c).convertSRGBToLinear()) },
  };
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.78, flatShading: true, side: THREE.DoubleSide });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
        attribute float aStyle; attribute vec3 aTint; attribute float aBase; attribute float aTop; attribute vec2 aOrg;
        varying vec3 vWP; varying vec2 vLP; flat varying float vStyle; flat varying vec3 vTint; flat varying float vBase; flat varying float vTop;`)
      .replace("#include <fog_vertex>", `#include <fog_vertex>
        vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vLP = vWP.xz - aOrg;
        vStyle = aStyle; vTint = aTint; vBase = aBase; vTop = aTop;`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        precision highp sampler2DArray;
        uniform sampler2DArray uFacade; uniform sampler2D uNoise; uniform float uNight;
        uniform float uFloorH[9]; uniform float uBayW[9]; uniform vec3 uRoof[9];
        varying vec3 vWP; varying vec2 vLP; flat varying float vStyle; flat varying vec3 vTint; flat varying float vBase; flat varying float vTop;
        float bWin; float bRoof; vec2 bCell;
        float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }`)
      .replace("#include <map_fragment>", `
        // building-local coordinates keep the facade UVs precise (world x/z are ~1000 m)
        vec3 lp = vec3(vLP.x, vWP.y - vBase, vLP.y);
        vec3 gn = normalize(cross(dFdx(lp), dFdy(lp)));
        bRoof = smoothstep(0.55, 0.8, abs(gn.y));
        int st = int(vStyle + 0.5);
        vec2 tg = normalize(vec2(-gn.z, gn.x) + 1e-5);
        float fh = uFloorH[st], bw = uBayW[st];
        vec2 fuv = vec2(dot(vLP, tg) / (2.0 * bw), lp.y / (2.0 * fh));
        vec4 f = texture(uFacade, vec3(fuv, float(st)));
        vec3 tintL = pow(vTint, vec3(2.2));
        vec3 wall = mix(f.rgb, f.rgb * tintL, f.a);
        // darker, glassier ground floor (shopfronts / lobbies) and a weathering band near the ground
        float gf = 1.0 - smoothstep(0.0, 0.25, fuv.y);
        wall *= 1.0 - 0.18 * gf * f.a;
        float stain = texture2D(uNoise, vec2(dot(vLP, tg) / 9.0, vWP.y / 23.0)).r;
        wall *= 0.9 + 0.2 * stain;
        // concrete parapet along the roof line, with a shadow line under its drip edge
        float pd = vTop - vWP.y;
        float coping = (1.0 - bRoof) * (1.0 - step(0.95, pd));
        float drip = (1.0 - bRoof) * step(0.95, pd) * (1.0 - step(1.15, pd));
        wall = mix(wall, mix(vec3(0.74, 0.73, 0.7), tintL, 0.35) * (0.92 + 0.16 * stain), coping);
        wall *= 1.0 - 0.5 * drip;
        float rn = texture2D(uNoise, vWP.xz / 11.0).r;
        vec3 roof = uRoof[st] * mix(vec3(1.0), tintL, 0.3) * (0.82 + 0.36 * rn);
        vec2 rg = abs(fract(vWP.xz / 6.0) - 0.5);
        roof *= 1.0 - 0.08 * step(0.47, max(rg.x, rg.y));
        diffuseColor.rgb *= mix(wall, roof, bRoof);
        bWin = (1.0 - f.a) * (1.0 - bRoof) * (1.0 - coping);
        bCell = floor(fuv * 2.0) + vec2(vBase * 3.1, vTint.r * 17.0);`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.18, bWin);`)
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, 0.35, bWin);`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        float lit = step(0.55, hash12(bCell)) * (0.6 + 0.4 * hash12(bCell + 3.0));
        vec3 warm = mix(vec3(1.0, 0.78, 0.48), vec3(0.85, 0.92, 1.0), step(0.75, hash12(bCell + 7.0)));
        totalEmissiveRadiance += warm * uNight * bWin * lit * 1.1;
        // glass reflects the sky, more strongly at grazing angles
        vec3 vdir = normalize(vViewPosition);
        vec3 fn = dot(normal, vdir) < 0.0 ? -normal : normal;
        vec3 rv = inverseTransformDirection(reflect(-vdir, fn), viewMatrix);
        float fres = 0.12 + 0.88 * pow(1.0 - clamp(dot(fn, vdir), 0.0, 1.0), 4.0);
        vec3 skyR = rv.y > 0.0 ? mix(vec3(0.8, 0.86, 0.92), vec3(0.36, 0.56, 0.84), clamp(rv.y * 2.2, 0.0, 1.0)) : vec3(0.16, 0.2, 0.16);
        totalEmissiveRadiance += skyR * fres * bWin * (1.0 - 0.9 * uNight) * 0.6;`);
  };
  return mat;
}

// Dequantise one tile's building shells and expand per-building runs into vertex attributes.
export function buildingGeometry(t, q, ii) {
  const nv = q.length / 3;
  const pos = new Float32Array(q.length);
  for (let k = 0; k < q.length; k += 3) {
    pos[k] = q[k] * 0.02 + t.cx;
    pos[k + 1] = q[k + 1] * 0.02 + 300;
    pos[k + 2] = q[k + 2] * 0.02 + t.cz;
  }
  const style = new Float32Array(nv), base = new Float32Array(nv), top = new Float32Array(nv), org = new Float32Array(nv * 2);
  const tint = new Uint8Array(nv * 3);
  const runs = t.bld.runs;
  const blds = [];
  let v = 0;
  for (let r = 0; r < runs.length; r += 6) {
    const [n, st, cr, cg, cb, b10] = runs.slice(r, r + 6);
    let ymax = -Infinity, ox = 0, oz = 0;
    for (let k = v; k < v + n; k++) {
      ymax = Math.max(ymax, pos[k * 3 + 1]);
      ox += pos[k * 3];
      oz += pos[k * 3 + 2];
    }
    ox = Math.round(ox / n);
    oz = Math.round(oz / n);
    for (let k = v; k < v + n; k++) org.set([ox, oz], k * 2);
    style.fill(st, v, v + n);
    base.fill(b10 / 10, v, v + n);
    top.fill(ymax, v, v + n);
    for (let k = v; k < v + n; k++) tint.set([cr, cg, cb], k * 3);
    blds.push({ v, n, st, base: b10 / 10, top: ymax, tint: [cr, cg, cb] });
    v += n;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aStyle", new THREE.BufferAttribute(style, 1));
  g.setAttribute("aBase", new THREE.BufferAttribute(base, 1));
  g.setAttribute("aTop", new THREE.BufferAttribute(top, 1));
  g.setAttribute("aOrg", new THREE.BufferAttribute(org, 2));
  g.setAttribute("aTint", new THREE.BufferAttribute(tint, 3, true));
  g.setIndex(new THREE.BufferAttribute(ii, 1));
  g.computeVertexNormals(); // lighting is flat-shaded; these only feed the shadow normal bias
  g.computeBoundingSphere();
  g.userData.blds = blds;
  return g;
}

/* Rooftop clutter typical of Hong Kong flat roofs: lift/stair housings, water tanks, AC units. */
export function rooftopClutter(scene, geometries, roofAt) {
  const R = rand(77);
  const housings = [], tanks = [], units = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  for (const g of geometries) {
    const P = g.attributes.position.array;
    for (const b of g.userData.blds) {
      if (b.top - b.base < 9 || b.st === 8) continue;
      // principal axis of the top vertices gives the roof orientation
      let n = 0, mx = 0, mz = 0;
      for (let k = b.v; k < b.v + b.n; k++) if (P[k * 3 + 1] > b.top - 0.4) { mx += P[k * 3]; mz += P[k * 3 + 2]; n++; }
      if (n < 3) continue;
      mx /= n; mz /= n;
      let cxx = 0, czz = 0, cxz = 0;
      for (let k = b.v; k < b.v + b.n; k++) if (P[k * 3 + 1] > b.top - 0.4) {
        const dx = P[k * 3] - mx, dz = P[k * 3 + 2] - mz;
        cxx += dx * dx; czz += dz * dz; cxz += dx * dz;
      }
      const ang = 0.5 * Math.atan2(2 * cxz, cxx - czz), ca = Math.cos(ang), sa = Math.sin(ang);
      let u0 = Infinity, u1 = -Infinity, w0 = Infinity, w1 = -Infinity;
      for (let k = b.v; k < b.v + b.n; k++) if (P[k * 3 + 1] > b.top - 0.4) {
        const dx = P[k * 3] - mx, dz = P[k * 3 + 2] - mz;
        const u = dx * ca + dz * sa, w = -dx * sa + dz * ca;
        u0 = Math.min(u0, u); u1 = Math.max(u1, u); w0 = Math.min(w0, w); w1 = Math.max(w1, w);
      }
      const L = u1 - u0, W = w1 - w0;
      if (L < 9 || W < 7) continue;
      const onRoof = (x, z) => Math.abs(roofAt(x, z) - b.top) < 0.8;
      const at = (u, w) => [mx + u * ca - w * sa, mz + u * sa + w * ca];
      const tryPlace = (list, sx, sy, sz) => {
        for (let attempt = 0; attempt < 6; attempt++) {
          const u = u0 + sx / 2 + 1.2 + R() * Math.max(0, L - sx - 2.4), w = w0 + sz / 2 + 1.2 + R() * Math.max(0, W - sz - 2.4);
          const corners = [[u, w], [u - sx / 2, w - sz / 2], [u + sx / 2, w - sz / 2], [u - sx / 2, w + sz / 2], [u + sx / 2, w + sz / 2]];
          if (!corners.every(([cu, cw]) => onRoof(...at(cu, cw)))) continue;
          const [x, z] = at(u, w);
          m4.compose(new THREE.Vector3(x, b.top, z), q.setFromAxisAngle(up, -ang), new THREE.Vector3(sx, sy, sz));
          list.push(m4.clone());
          return true;
        }
        return false;
      };
      const area = L * W;
      const nh = Math.min(3, 1 + Math.floor(area / 900));
      for (let i = 0; i < nh; i++) tryPlace(housings, 3 + R() * 3, 2.6 + R() * 0.8, 3 + R() * 2.5);
      if (R() < 0.75) tryPlace(tanks, 2.6 + R(), 2 + R() * 0.6, 2.6 + R());
      const na = Math.min(8, Math.floor(area / 160));
      for (let i = 0; i < na; i++) tryPlace(units, 1.6 + R() * 0.8, 1.1, 1.1 + R() * 0.5);
    }
  }
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 14).translate(0, 0.5, 0);
  const mk = (geo, mat, list) => {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
    list.forEach((mm, i) => m.setMatrixAt(i, mm));
    m.count = list.length;
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  };
  mk(box, new THREE.MeshStandardMaterial({ color: 0xcdcac2, roughness: 0.9 }), housings);
  mk(cyl, new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: 0.5, metalness: 0.2 }), tanks);
  mk(box, new THREE.MeshStandardMaterial({ color: 0x8a8e93, roughness: 0.6, metalness: 0.4 }), units);
  return housings.length + tanks.length + units.length;
}
