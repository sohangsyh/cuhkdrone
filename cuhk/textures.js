import * as THREE from "three";

export function makeCanvas(w, h = w) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

export function canvasTex(c, { srgb = true, repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

// Deterministic PRNG so textures look the same on every load.
export function rand(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function speckle(g, w, h, n, colors, r0, r1, alpha, R) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = alpha * (0.4 + R() * 0.6);
    g.fillStyle = colors[(R() * colors.length) | 0];
    g.beginPath();
    g.arc(R() * w, R() * h, r0 + R() * (r1 - r0), 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

/* ---------- FACADES ----------
   One 256x256 layer per style, covering 2 bays x 2 floors. RGB is the colour when the wall tint is white;
   alpha marks wall pixels (tinted per building) vs glass/fixtures (not tinted, lit at night). */
export const FACADE = {
  names: ["white_strip", "white_fins", "concrete", "glass", "dark_grid", "brick_grid", "white_grid", "stone", "house"],
  floorH: [4.0, 4.2, 4.0, 4.0, 3.4, 3.2, 3.0, 4.6, 2.9],
  bayW: [3.6, 3.6, 3.6, 1.8, 2.6, 2.6, 2.8, 3.2, 2.6],
  roof: [[0.78, 0.78, 0.76], [0.8, 0.8, 0.78], [0.62, 0.62, 0.6], [0.45, 0.47, 0.5], [0.42, 0.43, 0.45],
    [0.55, 0.52, 0.5], [0.74, 0.73, 0.7], [0.7, 0.68, 0.64], [0.66, 0.64, 0.6]],
};

function glass(g, x, y, w, h, top, bottom) {
  const grd = g.createLinearGradient(x, y, x, y + h);
  grd.addColorStop(0, top);
  grd.addColorStop(1, bottom);
  g.fillStyle = grd;
  g.fillRect(x, y, w, h);
}

function paintFacade(style, g, m, R) {
  const S = 256, F = 128; // full tile, one module (bay x floor)
  const wall = (x, y, w, h, shade = "#ffffff") => { g.fillStyle = shade; g.fillRect(x, y, w, h); m.fillStyle = "#fff"; m.fillRect(x, y, w, h); };
  const hole = (x, y, w, h) => { m.fillStyle = "#000"; m.fillRect(x, y, w, h); };
  wall(0, 0, S, S);
  const noise = (n, a) => { g.globalAlpha = a; for (let i = 0; i < n; i++) { g.fillStyle = R() < 0.5 ? "#000" : "#fff"; g.fillRect(R() * S, R() * S, 2, 2); } g.globalAlpha = 1; };
  for (let fy = 0; fy < 2; fy++) {
    for (let fx = 0; fx < 2; fx++) {
      const x = fx * F, y = fy * F;
      switch (style) {
        case 0: { // white walls with long dark-green strip windows (United College, Lady Shaw)
          glass(g, x, y + 44, F, 50, "#3c5450", "#5f7a72");
          hole(x, y + 44, F, 50);
          g.fillStyle = "#d9dcd6";
          for (let k = 0; k < 4; k++) g.fillRect(x + k * 32, y + 44, 3, 50);
          wall(x, y + 94, F, 5, "#e6e4dc");
          break;
        }
        case 1: { // vertical white fins over dark glass (University Library, Cheng Yu Tung)
          glass(g, x, y + 14, F, 100, "#27323b", "#3e4c58");
          hole(x, y + 14, F, 100);
          for (let k = 0; k < 6; k++) wall(x + k * 21.3, y, 9, F, "#ffffff");
          wall(x, y + 112, F, 16, "#f0efea");
          break;
        }
        case 2: { // exposed concrete brise-soleil (Elisabeth Luce Moore Library, Science Centre)
          glass(g, x + 14, y + 26, F - 28, 72, "#1f272d", "#38444c");
          hole(x + 14, y + 26, F - 28, 72);
          g.fillStyle = "rgba(0,0,0,.25)";
          g.fillRect(x + 14, y + 26, F - 28, 8);
          wall(x + F / 2 - 4, y + 26, 8, 72, "#e8e8e4");
          wall(x, y + 108, F, 20, "#f4f4f0");
          break;
        }
        case 3: { // blue glass curtain wall (CUHK Medical Centre)
          glass(g, x, y, F, F, "#7fa4c4", "#3e5f7d");
          hole(x, y, F, F);
          g.fillStyle = "rgba(255,255,255,.16)";
          g.beginPath(); g.moveTo(x, y + F); g.lineTo(x + F * 0.6, y); g.lineTo(x + F * 0.8, y); g.lineTo(x + F * 0.2, y + F); g.fill();
          wall(x, y, F, 5, "#d4d8dc");
          wall(x, y, 4, F, "#d4d8dc");
          break;
        }
        case 4: case 5: { // punched windows in dark cladding / brick (Wu Yee Sun, Morningside)
          if (style === 5) {
            g.fillStyle = "#f2efe9";
            for (let r = 0; r < 16; r++) g.fillRect(x, y + r * 8, F, 1);
            for (let r = 0; r < 16; r++) for (let k = 0; k < 6; k++) g.fillRect(x + ((k * 24 + (r % 2) * 12) % F), y + r * 8, 1, 8);
          }
          glass(g, x + 22, y + 30, F - 44, 70, "#9cb2c2", "#5e7486");
          hole(x + 22, y + 30, F - 44, 70);
          g.fillStyle = style === 5 ? "#efeae0" : "#c9ced3";
          g.fillRect(x + 20, y + 28, F - 40, 3); g.fillRect(x + 20, y + 99, F - 40, 3);
          g.fillRect(x + F / 2 - 1, y + 30, 3, 70);
          break;
        }
        case 6: { // residential: punched windows + AC boxes (hostels, housing)
          glass(g, x + 18, y + 28, 54, 62, "#4f6677", "#7d94a4");
          hole(x + 18, y + 28, 54, 62);
          g.fillStyle = "#d9dde0"; g.fillRect(x + 44, y + 28, 3, 62);
          g.fillStyle = "#c8cbc9"; g.fillRect(x + 82, y + 64, 30, 22); hole(x + 82, y + 64, 30, 22);
          g.fillStyle = "#9da19f"; for (let k = 0; k < 5; k++) g.fillRect(x + 84, y + 67 + k * 4, 26, 1);
          wall(x, y + 108, F, 4, "#ebe8e0");
          break;
        }
        case 7: { // stone panels, few openings (Institute of Chinese Studies, Shaw Hall)
          g.fillStyle = "#e4e1da";
          g.fillRect(x, y + F - 2, F, 2); g.fillRect(x + F - 2, y, 2, F);
          if (fx === 1 && fy === 0) { glass(g, x + 54, y + 20, 20, 90, "#2b333a", "#47525b"); hole(x + 54, y + 20, 20, 90); }
          break;
        }
        case 8: { // village house: small windows with grilles
          glass(g, x + 30, y + 34, 60, 52, "#5c6f7c", "#8aa0ae");
          hole(x + 30, y + 34, 60, 52);
          g.fillStyle = "rgba(230,230,230,.8)";
          for (let k = 1; k < 5; k++) g.fillRect(x + 30 + k * 12, y + 34, 2, 52);
          wall(x + 26, y + 86, 68, 5, "#f4f2ee");
          break;
        }
      }
    }
  }
  noise(900, 0.05);
}

export function facadeArrayTexture() {
  const S = 256, L = FACADE.names.length;
  const data = new Uint8Array(S * S * 4 * L);
  const R = rand(42);
  for (let i = 0; i < L; i++) {
    const [c, g] = makeCanvas(S);
    const [mc, m] = makeCanvas(S);
    paintFacade(i, g, m, R);
    const rgb = g.getImageData(0, 0, S, S).data, mask = m.getImageData(0, 0, S, S).data;
    const off = i * S * S * 4;
    for (let p = 0; p < S * S * 4; p += 4) {
      data[off + p] = rgb[p];
      data[off + p + 1] = rgb[p + 1];
      data[off + p + 2] = rgb[p + 2];
      data[off + p + 3] = mask[p];
    }
  }
  const t = new THREE.DataArrayTexture(data, S, S, L);
  t.format = THREE.RGBAFormat;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/* ---------- GROUND DETAIL ---------- */
export function detailNoiseTex() {
  const S = 256;
  const [c, g] = makeCanvas(S);
  const R = rand(7);
  g.fillStyle = "#808080";
  g.fillRect(0, 0, S, S);
  speckle(g, S, S, 2600, ["#6a6a6a", "#9a9a9a", "#5a5a5a", "#b0b0b0"], 0.6, 2.6, 0.5, R);
  speckle(g, S, S, 160, ["#707070", "#949494"], 6, 18, 0.25, R);
  return canvasTex(c, { srgb: false });
}

/* ---------- ROADS ----------
   Road textures use u = across (0..1), v = along metres / 12. Paving textures use metres / tile size. */
export function roadTextures() {
  const out = {};
  const R = rand(11);
  const asphalt = (g, w, h, base = "#4e5257") => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, w * h / 60, ["#3c3e42", "#5d6066", "#45474b", "#6a6c70"], 0.4, 1.3, 0.6, R);
  };
  const yellowDouble = (g, x, h) => { g.fillStyle = "#e6b52e"; g.fillRect(x, 0, 3, h); g.fillRect(x + 6, 0, 3, h); };
  {
    const [c, g] = makeCanvas(128, 256);
    asphalt(g, 128, 256);
    yellowDouble(g, 4, 256); yellowDouble(g, 115, 256);
    g.fillStyle = "#eeeeea";
    g.fillRect(62, 0, 4, 128);
    out.main = canvasTex(c);
  }
  {
    const [c, g] = makeCanvas(128, 256);
    asphalt(g, 128, 256);
    yellowDouble(g, 4, 256); yellowDouble(g, 115, 256);
    out.oneway = canvasTex(c);
  }
  {
    const [c, g] = makeCanvas(128, 256);
    asphalt(g, 128, 256, "#55575b");
    g.fillStyle = "rgba(230,181,46,.85)"; g.fillRect(3, 0, 3, 256); g.fillRect(122, 0, 3, 256);
    out.service = canvasTex(c);
  }
  {
    const [c, g] = makeCanvas(128, 256);
    asphalt(g, 128, 256, "#45474c");
    g.fillStyle = "#f0f0ec";
    g.fillRect(4, 0, 3, 256); g.fillRect(121, 0, 3, 256);
    for (const x of [42, 84]) g.fillRect(x, 0, 3, 110);
    out.motorway = canvasTex(c);
  }
  {
    const [c, g] = makeCanvas(128, 256);
    asphalt(g, 128, 256);
    g.fillStyle = "#f2f2ee";
    for (let x = 6; x < 122; x += 18) g.fillRect(x, 0, 10, 256);
    out.crossing = canvasTex(c);
  }
  { // HK red/grey brick footpath, 0.2 x 0.1 m bricks in herringbone-ish rows; tile = 1.6 m
    const [c, g] = makeCanvas(128);
    g.fillStyle = "#8a6a5e";
    g.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 8) {
      for (let x = (y / 8) % 2 ? -8 : 0; x < 128; x += 16) {
        const v = R();
        g.fillStyle = v < 0.15 ? "#8c8984" : v < 0.6 ? "#a0705e" : "#ab7c68";
        g.fillRect(x + 1, y + 1, 14, 6);
      }
    }
    out.paving = canvasTex(c);
  }
  { // granite slabs (University Mall, plazas); tile = 4 m
    const [c, g] = makeCanvas(128);
    g.fillStyle = "#a39e92";
    g.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 32) for (let x = 0; x < 128; x += 32) {
      g.fillStyle = ["#b6b1a5", "#a8a397", "#b0ab9f", "#a29d91"][(R() * 4) | 0];
      g.fillRect(x + 1, y + 1, 30, 30);
    }
    speckle(g, 128, 128, 500, ["#8f8a82", "#dcd6cc"], 0.4, 1, 0.5, R);
    out.plaza = canvasTex(c);
  }
  {
    const [c, g] = makeCanvas(64);
    g.fillStyle = "#7c4a40";
    g.fillRect(0, 0, 64, 64);
    speckle(g, 64, 64, 300, ["#6a3c34", "#8e584c"], 0.4, 1.2, 0.6, R);
    out.cycle = canvasTex(c);
  }
  {
    const [c, g] = makeCanvas(64);
    g.fillStyle = "#94806a";
    g.fillRect(0, 0, 64, 64);
    speckle(g, 64, 64, 400, ["#7f6c58", "#a89480", "#6f7a50"], 0.5, 2, 0.6, R);
    out.path = canvasTex(c);
  }
  { // steps: tile 1 m along = 3 treads
    const [c, g] = makeCanvas(64);
    for (let k = 0; k < 3; k++) {
      g.fillStyle = "#b9b6ae"; g.fillRect(0, k * 21.3, 64, 16);
      g.fillStyle = "#77746e"; g.fillRect(0, k * 21.3 + 16, 64, 5.3);
    }
    out.steps = canvasTex(c);
  }
  { // concrete for bridges, kerbs, canopies
    const [c, g] = makeCanvas(64);
    g.fillStyle = "#c4c1b9";
    g.fillRect(0, 0, 64, 64);
    speckle(g, 64, 64, 300, ["#b0ada5", "#d4d1ca"], 0.5, 1.5, 0.5, R);
    out.concrete = canvasTex(c);
  }
  return out;
}

/* ---------- WATER NORMALS ---------- */
export function waterNormalTex() {
  const S = 128;
  const [c, g] = makeCanvas(S);
  const img = g.createImageData(S, S);
  const h = (x, y) => Math.sin(x * 0.29) * 0.5 + Math.sin(y * 0.23 + x * 0.11) * 0.5 + Math.sin((x - y) * 0.41) * 0.3 + Math.cos(y * 0.57) * 0.2;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const xp = (2 * Math.PI * x) / S * 8, yp = (2 * Math.PI * y) / S * 8;
    const dx = (h(xp + 0.5, yp) - h(xp - 0.5, yp)), dy = (h(xp, yp + 0.5) - h(xp, yp - 0.5));
    const k = (y * S + x) * 4;
    img.data[k] = 128 - dx * 60; img.data[k + 1] = 128 - dy * 60; img.data[k + 2] = 255; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return canvasTex(c, { srgb: false });
}

/* ---------- FOLIAGE ---------- */
export function leafTexture(kind = "broad") {
  const S = 256;
  const [c, g] = makeCanvas(S);
  const R = rand(kind === "broad" ? 3 : kind === "needle" ? 5 : 9);
  g.clearRect(0, 0, S, S);
  if (kind === "frond") {
    g.strokeStyle = "#e8eee0"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(S / 2, S); g.quadraticCurveTo(S / 2 + 10, S / 2, S / 2, 0); g.stroke();
    for (let i = 0; i < 46; i++) {
      const t = i / 46, y = S * (1 - t), w = Math.sin(t * Math.PI) * 110 + 10;
      g.fillStyle = `hsl(90, 20%, ${70 + R() * 25}%)`;
      for (const s of [-1, 1]) {
        g.beginPath(); g.moveTo(S / 2, y); g.lineTo(S / 2 + s * w, y + 18); g.lineTo(S / 2 + s * w * 0.9, y + 24); g.closePath(); g.fill();
      }
    }
  } else {
    // soft round cluster of leaves; leaves near the edge are sparser so the silhouette is ragged
    const n = kind === "needle" ? 1400 : 900;
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, r = Math.sqrt(R()) * (S * 0.47);
      const x = S / 2 + Math.cos(a) * r, y = S / 2 + Math.sin(a) * r;
      const l = 55 + R() * 40 - (r / S) * 30;
      g.fillStyle = `hsl(${85 + R() * 20}, ${15 + R() * 15}%, ${l}%)`;
      g.save();
      g.translate(x, y);
      g.rotate(R() * Math.PI);
      g.beginPath();
      if (kind === "needle") g.ellipse(0, 0, 9, 1.6, 0, 0, Math.PI * 2);
      else g.ellipse(0, 0, 7 + R() * 4, 3.5 + R() * 2, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }
  const t = canvasTex(c, { repeat: false });
  t.premultiplyAlpha = false;
  return t;
}
