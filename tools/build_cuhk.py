"""Build the CUHK 3D game map.

Inputs
  /tmp/hk3d/cuhk/<sheet>.zip   LandsD 3D Visualisation Map sheets (tools/fetch_cuhk_tiles.sh):
                               used for terrain heights, building shells and bridge-deck heights only.
  data/cuhk/osm_raw.json       OpenStreetMap export (tools/fetch_cuhk_osm.sh): names, roads, paths,
                               land cover, water, bus routes, landmarks.
Output
  data/cuhk/geo.js             everything the engine needs (binary parts gzip+base64)

Scene coordinates: x = E - E0, y = metres above Principal Datum, z = N0 - N.
"""
import base64
import gzip
import io
import json
import math
import os
import sys
import zipfile

import numpy as np
from matplotlib.path import Path
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt

sys.path.insert(0, os.path.dirname(__file__))
from cuhk_area import E0, E_MAX, E_MIN, N0, N_MAX, N_MIN, sheets  # noqa: E402
from hk80 import wgs84_to_hk80  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else "/tmp/hk3d/cuhk"
OUT = os.path.join(ROOT, "data", "cuhk")
TERRAIN_STEP = 3.0
GRID = 2.0
rng = np.random.default_rng(7)


def b64gz(arr):
    return base64.b64encode(gzip.compress(np.ascontiguousarray(arr).tobytes(), 9)).decode()


def q10(pts):
    return [int(round(v * 10)) for p in pts for v in p]


# ====================================================================== OSM
osm = json.load(open(os.path.join(OUT, "osm_raw.json")))
nodes = {e["id"]: (e["lat"], e["lon"]) for e in osm["elements"] if e["type"] == "node"}
# "out skel" repeats relation member ways without tags; keep the tagged copy.
ways = {}
for e in osm["elements"]:
    if e["type"] == "way" and ("tags" in e or e["id"] not in ways):
        ways[e["id"]] = e
osm["elements"] = [e for e in osm["elements"] if e["type"] != "way" or e is ways[e["id"]]]
node_tags = {e["id"]: e.get("tags", {}) for e in osm["elements"] if e["type"] == "node"}
_scene = {}


def to_scene(nid):
    if nid not in _scene:
        e, n = wgs84_to_hk80(*nodes[nid])
        _scene[nid] = (e - E0, N0 - n)
    return _scene[nid]


def way_pts(w):
    return [to_scene(n) for n in w["nodes"] if n in nodes]


AX0, AZ0, AX1, AZ1 = E_MIN - E0, N0 - N_MAX, E_MAX - E0, N0 - N_MIN


def inside_area(x, z, pad=20):
    return AX0 + pad < x < AX1 - pad and AZ0 + pad < z < AZ1 - pad


def names(t):
    zh = t.get("name:zh") or t.get("name", "")
    en = t.get("name:en", "")
    if zh and en and zh.endswith(en):
        zh = zh[: -len(en)].strip()
    if not en and zh and " " in zh:
        zh = zh.split(" ")[0]
    return zh, en


def assemble_rings(member_ways):
    """Chain multipolygon member ways into closed rings of node ids."""
    segs = [list(w["nodes"]) for w in member_ways if len(w.get("nodes", [])) > 1]
    rings = []
    while segs:
        ring = segs.pop(0)
        changed = True
        while ring[0] != ring[-1] and changed:
            changed = False
            for i, s in enumerate(segs):
                if s[0] == ring[-1]:
                    ring += s[1:]
                elif s[-1] == ring[-1]:
                    ring += s[::-1][1:]
                elif s[-1] == ring[0]:
                    ring = s[:-1] + ring
                elif s[0] == ring[0]:
                    ring = s[::-1][:-1] + ring
                else:
                    continue
                segs.pop(i)
                changed = True
                break
        rings.append(ring)
    return rings


def polygons(e):
    """Outer rings (scene coords) of a closed way or multipolygon relation."""
    if e["type"] == "way":
        if len(e["nodes"]) > 3 and e["nodes"][0] == e["nodes"][-1]:
            return [way_pts(e)]
        return []
    outer = [ways[m["ref"]] for m in e.get("members", []) if m["type"] == "way" and m["ref"] in ways and m.get("role") in ("outer", "")]
    return [[to_scene(n) for n in r if n in nodes] for r in assemble_rings(outer) if len(r) > 3]


def rdp(pts, eps):
    if len(pts) < 4:
        return pts
    a, b = np.array(pts[0]), np.array(pts[-1])
    p = np.array(pts)
    ab = b - a
    L = np.hypot(*ab)
    d = np.abs(np.cross(ab, p - a)) / L if L > 1e-6 else np.hypot(*(p - a).T)
    i = int(d.argmax())
    if d[i] > eps:
        return rdp(pts[: i + 1], eps)[:-1] + rdp(pts[i:], eps)
    return [pts[0], pts[-1]]


def poly_area(p):
    return abs(sum(p[i][0] * p[i - 1][1] - p[i - 1][0] * p[i][1] for i in range(len(p)))) / 2


def centroid(p):
    return sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p)


# campus outline
campus = None
for e in osm["elements"]:
    if e["type"] == "relation" and e.get("tags", {}).get("name:en") == "The Chinese University of Hong Kong":
        rings = polygons(e)
        campus = max(rings, key=poly_area)
campus_path = Path(campus)


def in_campus(x, z, buf=0):
    return campus_path.contains_point((x, z), radius=buf) or campus_path.contains_point((x, z), radius=-buf)


# grid helpers (2 m grid over the whole area)
gx0, gz0 = AX0, AZ0
gnx, gnz = int((AX1 - AX0) / GRID), int((AZ1 - AZ0) / GRID)


def to_grid(pts):
    return [((x - gx0) / GRID, (z - gz0) / GRID) for x, z in pts]


# OSM building footprints -> id grid (for naming / styling LandsD buildings)
osm_blds = []
for e in osm["elements"]:
    t = e.get("tags", {})
    if ("building" in t or t.get("man_made") == "water_tower") and e["type"] in ("way", "relation"):
        for p in polygons(e):
            if len(p) > 2 and inside_area(*centroid(p), pad=-50):
                osm_blds.append((poly_area(p), p, t))
osm_blds.sort(key=lambda b: -b[0])
bid_img = Image.new("I", (gnx, gnz), 0)
bd = ImageDraw.Draw(bid_img)
for i, (_, p, _) in enumerate(osm_blds):
    bd.polygon(to_grid(p), fill=i + 1)
bid_grid = np.asarray(bid_img, dtype=np.int32)

# college zones
colleges = []
for e in osm["elements"]:
    t = e.get("tags", {})
    is_college = t.get("amenity") == "college" or (t.get("amenity") == "university" and t.get("name:en", "").endswith(" College"))
    if is_college and "CUHK" not in t.get("name:en", "") and e["type"] in ("way", "relation"):
        for p in polygons(e):
            colleges.append((t.get("name:en", ""), Path(p)))


def college_at(x, z):
    for n, pth in colleges:
        if pth.contains_point((x, z)):
            return n
    return ""


# ====================================================================== BUILDING STYLES
# Layers of the facade texture array in cuhk.js (keep in sync with FACADES there).
WHITE_STRIP, WHITE_FINS, CONCRETE, GLASS, DARK_GRID, BRICK_GRID, WHITE_GRID, STONE, HOUSE = range(9)
BASE = {WHITE_STRIP: (236, 235, 228), WHITE_FINS: (238, 237, 232), CONCRETE: (176, 173, 165), GLASS: (118, 148, 172),
        DARK_GRID: (112, 116, 122), BRICK_GRID: (139, 74, 56), WHITE_GRID: (232, 229, 218), STONE: (212, 202, 182),
        HOUSE: (236, 228, 210)}
# From reference photos of each building (Wikimedia Commons).
BY_NAME = [
    ("elisabeth luce moore", CONCRETE, (191, 198, 190)), ("university library", WHITE_FINS, (189, 192, 196)),
    ("ch'ien mu library", WHITE_STRIP, (238, 238, 234)), ("sir run run shaw hall", STONE, (236, 234, 232)),
    ("yasumoto", GLASS, (140, 144, 148)), ("medical centre", GLASS, None), ("cheng yu tung", WHITE_FINS, None),
    ("lee shau kee building", WHITE_STRIP, None), ("science centre", CONCRETE, (169, 169, 163)),
    ("mong man wai building", CONCRETE, (195, 181, 118)), ("esther lee", WHITE_STRIP, (232, 234, 236)),
    ("tin ka ping", WHITE_GRID, (190, 193, 198)), ("ho sin-hang engineering", WHITE_STRIP, (228, 232, 234)),
    ("william m.w. mong", GLASS, None), ("hui yeung shing", WHITE_GRID, (194, 184, 176)),
    ("lady shaw", WHITE_GRID, (238, 238, 234)), ("institute of chinese studies", STONE, (224, 221, 211)),
    ("art museum", STONE, (224, 221, 211)), ("lo kwee seong pavilion", STONE, (224, 221, 211)),
    ("university administration", WHITE_STRIP, (242, 242, 240)), ("pi ch'iu", WHITE_STRIP, None),
    ("benjamin franklin", CONCRETE, None), ("choh-ming li", CONCRETE, (168, 168, 165)),
    ("john fulton", WHITE_STRIP, (232, 230, 224)), ("pommerenke", STONE, (154, 152, 147)),
    ("chung chi college chapel", STONE, (138, 133, 124)), ("chung chi tang", WHITE_STRIP, (230, 230, 227)),
    ("lingnan stadium", STONE, (233, 228, 214)), ("li dak sum", GLASS, None),
    ("cheng ming building", WHITE_STRIP, (238, 238, 234)), ("humanities building", WHITE_STRIP, (232, 232, 228)),
    ("wu chung multimedia", CONCRETE, (169, 171, 173)), ("t.c. cheng", WHITE_STRIP, (236, 236, 234)),
    ("fung king hey", WHITE_STRIP, None), ("wong foo yuan", WHITE_STRIP, None), ("science park", GLASS, None),
    ("lakeside", GLASS, None), ("enterprise place", GLASS, None),
    ("na water tower", STONE, (154, 154, 152)), ("uc water tower", STONE, (110, 112, 116)),
    ("water tower", STONE, (154, 154, 152)), ("university station", WHITE_STRIP, (168, 180, 182)),
]
BY_COLLEGE = {"Morningside College": (BRICK_GRID, (142, 76, 56)), "Wu Yee Sun College": (WHITE_FINS, (236, 234, 229)),
              "Shaw College": (WHITE_GRID, (236, 236, 234)), "Lee Woo Sing College": (WHITE_GRID, (216, 207, 192)),
              "S.H. Ho College": (WHITE_GRID, (237, 237, 235)), "C. W. Chu College": (WHITE_GRID, (232, 232, 230)),
              "New Asia College": (WHITE_GRID, (238, 236, 228)), "United College": (WHITE_STRIP, None),
              "Chung Chi College": (WHITE_GRID, (232, 226, 210))}
BY_COLLEGE_LC = {k.lower(): v for k, v in BY_COLLEGE.items()}
PASTELS = [(232, 229, 218), (226, 214, 196), (214, 222, 228), (230, 216, 214), (222, 226, 210), (240, 238, 232)]


def style_for(x, z, height, t):
    en = (t.get("name:en") or "").lower()
    for key, st, col in BY_NAME:
        if key in en:
            return st, col
    for key, sc in BY_COLLEGE_LC.items():
        if en.endswith(key):
            return sc
    btype = t.get("building", "")
    camp = in_campus(x, z, 30)
    col = college_at(x, z)
    if col in BY_COLLEGE and (btype in ("dormitory", "residential", "yes", "apartments") or height > 25):
        return BY_COLLEGE[col]
    if btype in ("house", "detached", "bungalow", "terrace", "hut", "shed", "cabin") or (not camp and height < 12):
        return HOUSE, PASTELS[int(rng.integers(len(PASTELS)))]
    if btype in ("industrial", "warehouse", "service", "garage", "garages", "roof", "transformer_tower"):
        return STONE, (200, 198, 190)
    if btype in ("office", "commercial", "retail") and not camp:
        return (GLASS, None) if rng.random() < 0.6 else (DARK_GRID, (110, 116, 124))
    if btype in ("residential", "apartments", "dormitory") or (not camp and height > 20):
        return WHITE_GRID, PASTELS[int(rng.integers(len(PASTELS)))]
    if camp:
        r = rng.random()
        if height > 35:
            return WHITE_GRID, None
        return (WHITE_STRIP, None) if r < 0.6 else (CONCRETE, None) if r < 0.8 else (WHITE_FINS, None) if r < 0.92 else (STONE, None)
    return WHITE_GRID, PASTELS[int(rng.integers(len(PASTELS)))]


# ====================================================================== LANDSD SHEETS
def read_gltf(zf, path):
    g = json.loads(zf.read(path))
    binname = os.path.join(os.path.dirname(path), g["buffers"][0]["uri"])
    buf = zf.read(binname)

    def acc(i):
        a = g["accessors"][i]
        bv = g["bufferViews"][a["bufferView"]]
        n = {"SCALAR": 1, "VEC2": 2, "VEC3": 3}[a["type"]]
        dt = {5126: np.float32, 5125: np.uint32, 5123: np.uint16, 5121: np.uint8}[a["componentType"]]
        return np.frombuffer(buf, dtype=dt, count=a["count"] * n,
                             offset=bv.get("byteOffset", 0) + a.get("byteOffset", 0)).reshape(-1, n)

    m = g["nodes"][0].get("matrix", [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
    tx, ty, tz = m[12], m[13], m[14]
    parts = []
    for mesh in g["meshes"]:
        for prim in mesh["primitives"]:
            p = acc(prim["attributes"]["POSITION"]).astype(np.float64)
            idx = acc(prim["indices"]).reshape(-1).astype(np.int64) if "indices" in prim else np.arange(len(p))
            # local (x=E, y=N, z=up) -> scene (x, y=up, z=south)
            scene = np.stack([p[:, 0] + tx - E0, p[:, 2] + ty, N0 - (p[:, 1] - tz)], axis=1)
            parts.append((scene, idx))
    img = os.path.join(os.path.dirname(path), g["images"][0]["uri"]) if g.get("images") else None
    return parts, img, (tx, -tz)


def weld(pos, idx, q=0.01):
    key = np.round(pos / q).astype(np.int64)
    uniq, inv = np.unique(key, axis=0, return_inverse=True)
    inv = inv.reshape(-1)
    tri = inv[idx].reshape(-1, 3)
    good = (tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])
    return uniq.astype(np.float64) * q, tri[good].reshape(-1)


def rasterize_tin(tri, H, x0, z0, step):
    """Sample triangle soup (n,3,3 scene coords) onto grid H[j,i] at (x0+i*step, z0+j*step)."""
    nz, nx = H.shape
    tx, tz, ty = tri[:, :, 0], tri[:, :, 2], tri[:, :, 1]
    i0 = np.clip(np.ceil((tx.min(1) - x0) / step - 1e-6), 0, nx - 1).astype(np.int64)
    i1 = np.clip(np.floor((tx.max(1) - x0) / step + 1e-6), 0, nx - 1).astype(np.int64)
    j0 = np.clip(np.ceil((tz.min(1) - z0) / step - 1e-6), 0, nz - 1).astype(np.int64)
    j1 = np.clip(np.floor((tz.max(1) - z0) / step + 1e-6), 0, nz - 1).astype(np.int64)
    w, h = np.maximum(0, i1 - i0 + 1), np.maximum(0, j1 - j0 + 1)
    cnt = w * h
    for chunk in np.array_split(np.arange(len(tri)), max(1, int(cnt.sum() // 4_000_000) + 1)):
        c = cnt[chunk]
        if c.sum() == 0:
            continue
        t = np.repeat(chunk, c)
        k = np.arange(c.sum()) - np.repeat(np.cumsum(c) - c, c)
        ii = i0[t] + k % w[t]
        jj = j0[t] + k // w[t]
        px, pz = x0 + ii * step, z0 + jj * step
        ax, az, bx, bz, qx, qz = tx[t, 0], tz[t, 0], tx[t, 1], tz[t, 1], tx[t, 2], tz[t, 2]
        d = (bz - qz) * (ax - qx) + (qx - bx) * (az - qz)
        ok = np.abs(d) > 1e-9
        d = np.where(ok, d, 1)
        l1 = ((bz - qz) * (px - qx) + (qx - bx) * (pz - qz)) / d
        l2 = ((qz - az) * (px - qx) + (ax - qx) * (pz - qz)) / d
        l3 = 1 - l1 - l2
        inside = ok & (l1 >= -1e-6) & (l2 >= -1e-6) & (l3 >= -1e-6)
        hv = l1 * ty[t, 0] + l2 * ty[t, 1] + l3 * ty[t, 2]
        H[jj[inside], ii[inside]] = hv[inside]


def quantize(pos, cx, cz):
    rel = np.stack([(pos[:, 0] - cx) / 0.02, (pos[:, 1] - 300) / 0.02, (pos[:, 2] - cz) / 0.02], axis=1)
    return np.clip(np.round(rel), -32767, 32767).astype(np.int16)


def upward_tris(p, idx):
    tri = p[idx.reshape(-1, 3)]
    nrm = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
    ln = np.linalg.norm(nrm, axis=1) + 1e-9
    return tri[np.abs(nrm[:, 1]) / ln > 0.3]


roof_tris, deck_tris = [], []
tiles, terrain_samples = [], []
pending_bld = []  # (tile, list of (P, I, cx, cz)) — styled after all footprints are known
total_b = total_i = 0
for sheet in sheets():
    zpath = os.path.join(SRC, f"{sheet}.zip")
    if not os.path.exists(zpath) or not zipfile.is_zipfile(zpath):
        print("no data for", sheet, "(sea)")
        continue
    zf = zipfile.ZipFile(zpath)
    names_ = zf.namelist()
    tile = {"name": sheet}

    tpath = next(n for n in names_ if n.startswith("TERRAIN") and n.endswith(".gltf"))
    parts, img, (ce, cn) = read_gltf(zf, tpath)
    cx, cz = ce - E0, N0 - cn
    tile.update(cx=round(cx, 2), cz=round(cz, 2))
    nx, nz = int(750 / TERRAIN_STEP) + 1, int(600 / TERRAIN_STEP) + 1
    H = np.full((nz, nx), np.nan)
    for p, idx in parts:
        rasterize_tin(p[idx.reshape(-1, 3)], H, cx - 375, cz - 300, TERRAIN_STEP)
    if np.isnan(H).any():
        _, (iy, ix) = distance_transform_edt(np.isnan(H), return_indices=True)
        H = H[iy, ix]
    tile["terrain"] = {"nx": nx, "nz": nz, "step": TERRAIN_STEP, "h": b64gz(np.round((H + 20) * 50).astype(np.uint16))}
    terrain_samples.append((cx, cz, H))
    # The aerial photo is only analysed for tree positions; it is not shipped or drawn.
    tile["photo"] = np.asarray(Image.open(io.BytesIO(zf.read(img))).convert("RGB").resize((750, 600), Image.BILINEAR))

    blds = []
    for gpath in [n for n in names_ if n.startswith("BUILDING/") and n.endswith(".gltf")]:
        bp, bi = [], []
        off = 0
        for p, idx in read_gltf(zf, gpath)[0]:
            p, idx = weld(p, idx)
            if len(idx):
                bp.append(p)
                bi.append(idx + off)
                off += len(p)
                for t in upward_tris(p, idx):
                    roof_tris.append((t[:, 1].max(), t[:, [0, 2]]))
        if bp:
            blds.append((np.concatenate(bp), np.concatenate(bi)))
    for gpath in [n for n in names_ if n.startswith("INFRASTRUCTURE/") and n.endswith(".gltf")]:
        for p, idx in read_gltf(zf, gpath)[0]:
            for t in upward_tris(p, idx):
                deck_tris.append((t[:, 1].max(), t[:, [0, 2]]))
    pending_bld.append((tile, blds))
    tiles.append(tile)
    print(sheet, "terrain", H.min().round(1), H.max().round(1), "buildings", len(blds))


def raster_tops(tris):
    img = Image.new("I", (gnx, gnz), 0)
    dr = ImageDraw.Draw(img)
    for top, xz in sorted(tris, key=lambda r: r[0]):
        dr.polygon(to_grid(xz), fill=int(top * 10), outline=int(top * 10))
    return np.clip(np.asarray(img, dtype=np.int32), 0, 65535).astype(np.uint16)


roof = raster_tops(roof_tris)
deck = raster_tops(deck_tris)


def terrain_at(x, z):
    for cx, cz, H in terrain_samples:
        if cx - 375 <= x <= cx + 375 and cz - 300 <= z <= cz + 300:
            i = min(H.shape[1] - 1, max(0, int(round((x - (cx - 375)) / TERRAIN_STEP))))
            j = min(H.shape[0] - 1, max(0, int(round((z - (cz - 300)) / TERRAIN_STEP))))
            return float(H[j, i])
    return 0.0


def grid_at(G, x, z):
    i, j = int((x - gx0) / GRID), int((z - gz0) / GRID)
    return G[j, i] / 10 if 0 <= i < gnx and 0 <= j < gnz else 0.0


def max_top(x, z, r):
    i0, i1 = int((x - r - gx0) / GRID), int((x + r - gx0) / GRID) + 1
    j0, j1 = int((z - r - gz0) / GRID), int((z + r - gz0) / GRID) + 1
    sub = roof[max(0, j0):max(0, j1), max(0, i0):max(0, i1)]
    return max(float(sub.max()) / 10 if sub.size else 0.0, terrain_at(x, z))


# ---------- OSM buildings the LandsD survey predates or skips (new hostels, open pavilions, shelters)
def ear_clip(p):
    pts = list(range(len(p)))
    area2 = sum(p[i][0] * p[i - 1][1] - p[i - 1][0] * p[i][1] for i in range(len(p)))
    sgn = 1 if area2 < 0 else -1
    tris, guard = [], 0
    while len(pts) > 3 and guard < 5000:
        guard += 1
        for k in range(len(pts)):
            a, b, c = pts[k - 1], pts[k], pts[(k + 1) % len(pts)]
            (ax, az), (bx, bz), (cx_, cz_) = p[a], p[b], p[c]
            cr = (bx - ax) * (cz_ - az) - (bz - az) * (cx_ - ax)
            if cr * sgn <= 1e-9:
                continue
            tri = Path([p[a], p[b], p[c]])
            if any(tri.contains_point(p[o], radius=-1e-6) for o in pts if o not in (a, b, c)):
                continue
            tris.append((a, b, c))
            pts.pop(k)
            break
        else:
            break
    if len(pts) == 3:
        tris.append(tuple(pts))
    return tris


def prism(p, base, top):
    """Closed shell (walls + flat roof) for footprint p between heights base and top."""
    n = len(p)
    P = [(x, base, z) for x, z in p] + [(x, top, z) for x, z in p]
    I = []
    for i in range(n):
        j = (i + 1) % n
        I += [i, j, n + j, i, n + j, n + i]
    for a, b, c in ear_clip(p):
        I += [n + a, n + b, n + c]
    return np.array(P, dtype=np.float64), np.array(I, dtype=np.int64)


def footprint_cover(p):
    xs, zs = [q[0] for q in p], [q[1] for q in p]
    pp, tot, cov = Path(p), 0, 0
    for x in np.arange(min(xs), max(xs), 1.0):
        for z in np.arange(min(zs), max(zs), 1.0):
            if pp.contains_point((x, z)):
                tot += 1
                cov += grid_at(roof, x, z) > terrain_at(x, z) + 1.5
    return tot, (cov / tot if tot else 1)


def burn_roof(G, p, top):
    img = Image.fromarray(G.astype(np.int32), "I")
    ImageDraw.Draw(img).polygon(to_grid(p), fill=int(top * 10), outline=int(top * 10))
    return np.asarray(img).astype(np.uint16)


DEFAULT_LEVELS = {"dormitory": 9, "university": 5, "house": 3, "warehouse": 2, "booth": 1, "kiosk": 1}
pavilions, added = [], 0
for e in osm["elements"]:
    t = e.get("tags", {})
    if e["type"] != "way" or not ("building" in t or t.get("amenity") == "shelter"):
        continue
    if t.get("building") in ("construction", "ruins") or t.get("location") == "underground":
        continue
    p = way_pts(e)
    if len(p) < 4 or p[0] != p[-1]:
        continue
    p = rdp(p, 0.2)[:-1]
    if len(p) < 3:
        continue
    c = centroid(p)
    if not in_campus(*c, 60):
        continue
    tot, cover = footprint_cover(p)
    if tot == 0 or cover > 0.3:
        continue
    ground = [terrain_at(x, z) for x, z in p]
    zh, en = names(t)
    if t.get("amenity") == "shelter" or t.get("building") in ("roof", "pavilion"):
        kind = "chinese" if "亭" in zh or "Pavilion" in en else "canopy"
        pavilions.append({"k": kind, "zh": zh, "en": en, "y": round(min(ground), 2), "pts": q10(p)})
        top = min(ground) + (6.5 if kind == "chinese" else 3.2)
        roof = burn_roof(roof, p, top)
        continue
    a = poly_area(p)
    lv = t.get("building:levels", "")
    levels = int(float(lv)) if lv.replace(".", "").isdigit() else \
        DEFAULT_LEVELS.get(t.get("building"), 5 if a > 600 else 2 if a > 150 else 1)
    base, top = min(ground) - 0.4, max(ground) + levels * 3.4 + 1.0
    P, I = prism(p, base, top)
    tile = min(pending_bld, key=lambda tb: abs(tb[0]["cx"] - c[0]) / 750 + abs(tb[0]["cz"] - c[1]) / 600)
    tile[1].append((P, I))
    roof = burn_roof(roof, p, top)
    added += 1
print("added OSM buildings", added, "pavilions", [(v["k"], v["en"] or v["zh"]) for v in pavilions])

# ---------- style every LandsD building, matched to OSM footprints by centroid
style_count = {}
for tile, blds in pending_bld:
    cx, cz = tile["cx"], tile["cz"]
    allp, alli, runs, off = [], [], [], 0
    for P, I in blds:
        x, z = float(P[:, 0].mean()), float(P[:, 2].mean())
        base, top = float(P[:, 1].min()), float(P[:, 1].max())
        gi, gj = int((x - gx0) / GRID), int((z - gz0) / GRID)
        oid = bid_grid[gj, gi] if 0 <= gi < gnx and 0 <= gj < gnz else 0
        tags = osm_blds[oid - 1][2] if oid else {}
        st, col = style_for(x, z, top - base, tags)
        col = np.array(col or BASE[st], dtype=np.float64) * (0.94 + rng.random() * 0.1)
        style_count[st] = style_count.get(st, 0) + 1
        runs += [len(P), st, *[int(c) for c in np.clip(col, 0, 255)], int(round(base * 10))]
        allp.append(P)
        alli.append(I + off)
        off += len(P)
    if allp:
        P = np.concatenate(allp)
        I = np.concatenate(alli).astype(np.uint32)
        tile["bld"] = {"pos": b64gz(quantize(P, cx, cz)), "idx": b64gz(I), "nv": len(P), "ni": len(I), "runs": runs}
        total_b += len(P)
        total_i += len(I)
print("styles", style_count)

# ====================================================================== ROADS / PATHS
ROAD = {  # class -> (default width, material)
    "motorway": (11, "motorway"), "motorway_link": (6.5, "oneway"), "trunk": (10, "main"), "trunk_link": (6, "oneway"),
    "primary": (10, "main"), "primary_link": (6, "oneway"), "secondary": (7.5, "main"), "secondary_link": (6, "oneway"),
    "tertiary": (7, "main"), "tertiary_link": (5.5, "oneway"), "unclassified": (6, "main"), "residential": (6, "main"),
    "living_street": (5, "service"), "service": (4.5, "service"), "track": (3, "path"), "pedestrian": (6, "plaza"),
    "footway": (2.4, "paving"), "cycleway": (2.5, "cycle"), "path": (1.6, "path"), "steps": (2.4, "steps"),
    "bridleway": (2, "path"),
}
MATS = ["main", "oneway", "service", "motorway", "paving", "plaza", "cycle", "path", "steps"]
SIDEWALK_CLASSES = {"primary", "secondary", "tertiary", "unclassified", "residential", "trunk"}
roads = []
road_mask = Image.new("L", (gnx, gnz), 0)
rm = ImageDraw.Draw(road_mask)
for w in ways.values():
    t = w.get("tags", {})
    cls = t.get("highway")
    if cls not in ROAD or t.get("area") == "yes" or t.get("tunnel") in ("yes", "building_passage", "culvert") \
            or t.get("indoor") == "yes" or t.get("layer", "0").startswith("-"):
        continue
    pts = way_pts(w)
    if len(pts) < 2 or not any(inside_area(x, z, 0) for x, z in pts):
        continue
    width = ROAD[cls][0]
    try:
        width = float(t.get("width", "").replace("m", "")) or width
    except ValueError:
        if t.get("lanes", "").isdigit() and ROAD[cls][1] in ("main", "oneway", "motorway"):
            width = max(width, int(t["lanes"]) * 3.4)
    mat = ROAD[cls][1]
    oneway = t.get("oneway") in ("yes", "1", "-1") or cls in ("motorway", "motorway_link")
    if mat == "main" and oneway:
        mat = "oneway"
    if cls == "footway" and t.get("footway") == "crossing":
        mat = "crossing"
    if cls == "path" and t.get("surface") in ("paved", "concrete", "asphalt", "paving_stones"):
        mat = "paving"
    flags = (1 if t.get("bridge") in ("yes", "viaduct", "boardwalk") else 0) | (2 if t.get("covered") == "yes" else 0)
    side = t.get("sidewalk", "both" if cls in SIDEWALK_CLASSES else "no")
    if cls in SIDEWALK_CLASSES and side not in ("no", "none", "separate"):
        flags |= {"left": 4, "right": 8}.get(side, 12)
    lanes = int(t["lanes"]) if t.get("lanes", "").isdigit() else 0
    roads.append([MATS.index(mat) if mat in MATS else len(MATS), round(width * 10), flags, lanes,
                  int(t.get("layer", "0")) if t.get("layer", "0").lstrip("-").isdigit() else 0,
                  q10(rdp(pts, 0.3))])
    if mat not in ("path",):
        rm.line(to_grid(pts), fill=1, width=max(1, int(round((width + (4 if flags & 12 else 0)) / GRID))))
MATS.append("crossing")
road_mask = np.asarray(road_mask)
print("roads", len(roads))

# ====================================================================== GROUND COVER
def area_kind(t):
    if t.get("natural") == "water" or t.get("waterway") == "riverbank" or t.get("landuse") in ("reservoir", "basin"):
        return "water"
    if t.get("leisure") == "swimming_pool":
        return "pool"
    if t.get("leisure") == "pitch":
        sp = t.get("sport", "")
        for s in ("soccer", "basketball", "tennis", "volleyball", "badminton", "athletics", "netball", "handball"):
            if s in sp:
                return "pitch:" + s
        return "pitch:other"
    if t.get("leisure") == "track":
        return "track"
    if t.get("leisure") == "stadium":
        return "stadium"
    if t.get("amenity") in ("parking",) and t.get("parking", "surface") == "surface":
        return "parking"
    if t.get("highway") == "pedestrian" or t.get("area:highway") or t.get("place") == "square" \
            or (t.get("name:en", "").endswith(("Square", "Plaza", "Piazza", "Concourse", "Forum")) and "building" not in t):
        return "plaza"
    if t.get("leisure") in ("playground",):
        return "playground"
    if t.get("leisure") in ("park", "garden", "recreation_ground", "dog_park") or t.get("landuse") in ("grass", "recreation_ground", "village_green", "flowerbed", "meadow"):
        return "flowerbed" if t.get("landuse") == "flowerbed" else "lawn"
    if t.get("natural") in ("wood",) or t.get("landuse") == "forest":
        return "wood"
    if t.get("natural") in ("scrub", "grassland", "heath"):
        return "scrub"
    if t.get("natural") in ("bare_rock", "scree", "cliff", "rock"):
        return "rock"
    if t.get("natural") in ("beach", "sand", "shingle"):
        return "sand"
    if t.get("landuse") in ("construction", "brownfield", "landfill"):
        return "dirt"
    if t.get("landuse") in ("residential", "commercial", "retail", "industrial", "railway") or t.get("amenity") in ("school", "university", "college", "kindergarten"):
        return None if t.get("amenity") in ("university", "college") else "urban"
    if t.get("landuse") == "cemetery":
        return "cemetery"
    return None


ORDER = ["urban", "wood", "scrub", "rock", "sand", "dirt", "cemetery", "lawn", "flowerbed", "stadium", "parking", "plaza",
         "playground", "track", "pitch:other", "pitch:soccer", "pitch:athletics", "pitch:basketball", "pitch:tennis",
         "pitch:volleyball", "pitch:badminton", "pitch:netball", "pitch:handball", "water", "pool"]
areas = []
open_img = Image.new("L", (gnx, gnz), 0)
od = ImageDraw.Draw(open_img)
for e in osm["elements"]:
    if e["type"] not in ("way", "relation"):
        continue
    k = area_kind(e.get("tags", {}))
    if not k:
        continue
    for p in polygons(e):
        if len(p) < 3 or not any(inside_area(x, z, -100) for x, z in p):
            continue
        a = poly_area(p)
        areas.append((ORDER.index(k), -a, k, rdp(p + [p[0]], 0.4)[:-1]))
        if k not in ("urban", "wood", "scrub", "cemetery", "lawn", "flowerbed"):
            od.polygon(to_grid(p), fill=1)


def single_infield_pitch(areas):
    """OSM maps Lingnan Stadium's infield as two side-by-side soccer pitches that spill over the lanes; the real
    infield holds one full-size pitch along the track's long axis, with basketball courts in the D areas beyond
    each goal. Replace the soccer polygons inside a track with one rectangle inside the inner lane edge."""
    out = list(areas)
    for tp in [p for _, _, k, p in areas if k == "track"]:
        # same frame as orientedFrame() in cuhk/ground.js: longest edge sets the long axis
        best, ang = 0, 0
        for (xa, za), (xb, zb) in zip(tp, tp[1:] + tp[:1]):
            L = math.hypot(xb - xa, zb - za)
            if L > best:
                best, ang = L, math.atan2(zb - za, xb - xa)
        c, s = math.cos(-ang), math.sin(-ang)
        loc = lambda x, z: (x * c - z * s, x * s + z * c)
        lp = [loc(x, z) for x, z in tp]
        u0, u1 = min(u for u, _ in lp), max(u for u, _ in lp)
        v0, v1 = min(v for _, v in lp), max(v for _, v in lp)
        cu, cv, W, H = (u0 + u1) / 2, (v0 + v1) / 2, u1 - u0, v1 - v0
        if W < 100 or H < 40:
            continue
        tpath = Path(tp)
        soccer = [a for a in out if a[2] == "pitch:soccer" and tpath.contains_point(centroid(a[3]))]
        # painted lanes (ground.js): 7 lines from H/2-0.6 inwards at 1.22 m, infield grass from H/2-9.2
        inner = H / 2 - 9.2
        bend = W / 2 - H / 2

        def on_lanes(x, z):
            u, v = loc(x, z)
            u, v = abs(u - cu), abs(v - cv)
            return v > inner or (u > bend and math.hypot(u - bend, v) > inner)

        if not soccer or (len(soccer) == 1 and not any(on_lanes(x, z) for x, z in soccer[0][3])):
            continue
        out = [a for a in out if not any(a is b for b in soccer)]
        hw = min(32, inner - 1.5)
        hl = min(50, bend + math.sqrt(max(0, (inner - 1) ** 2 - hw ** 2)))
        for a in out:
            if a[2] == "pitch:basketball" and tpath.contains_point(centroid(a[3])):
                du = min(abs(loc(x, z)[0] - cu) for x, z in a[3])
                hl = min(hl, du - 1.5)
        ca, sa = math.cos(ang), math.sin(ang)
        rect = [[(cu + u) * ca - (cv + v) * sa, (cu + u) * sa + (cv + v) * ca]
                for u, v in ((-hl, -hw), (hl, -hw), (hl, hw), (-hl, hw))]
        out.append((ORDER.index("pitch:soccer"), -poly_area(rect), "pitch:soccer", rect))
        print("track infield: %d soccer polygons -> one %.0fx%.0f pitch" % (len(soccer), 2 * hl, 2 * hw))
    return out


areas = single_infield_pitch(areas)
areas.sort()
open_ground = np.asarray(open_img)
areas_out = [[k, q10(p)] for _, _, k, p in areas]
print("areas", len(areas_out))

# ====================================================================== TREES
# Positions come from greenness in the aerial photo, masked by roads, buildings, water, pitches and plazas.
bdist = distance_transform_edt(roof == 0) * GRID
blocked = (road_mask > 0) | (open_ground > 0) | (roof > 0)


def pick_species(x, z, ornamental):
    r = rng.random()
    if ornamental:
        return 0 if r < 0.42 else 1 if r < 0.62 else 4 if r < 0.8 else 3 if r < 0.9 else 2
    return 0 if r < 0.42 else 1 if r < 0.72 else 2 if r < 0.95 else 4


trees = []
for t in tiles:
    photo = t.pop("photo").astype(np.int32)
    cx, cz = t["cx"], t["cz"]
    for _ in range(16000):
        u, v = rng.random(), rng.random()
        r, g, b = photo[int(v * 599), int(u * 749)]
        if 2 * g - r - b < 18 or g > 175 or g < 32:
            continue
        x, z = cx - 375 + u * 750, cz - 300 + v * 600
        gi, gj = int((x - gx0) / GRID), int((z - gz0) / GRID)
        if not (0 <= gi < gnx and 0 <= gj < gnz) or blocked[gj, gi] or max_top(x, z, 2.5) > terrain_at(x, z) + 1.5:
            continue
        y = terrain_at(x, z)
        if y < 1.0:
            continue
        orn = bdist[gj, gi] < 30 and in_campus(x, z, 20)
        trees.append((x, y, z, 0.7 + rng.random() * 0.8, min(1, max(0, (g - 40) / 110)), pick_species(x, z, orn)))
for e in osm["elements"]:
    t = e.get("tags", {})
    if e["type"] == "node" and t.get("natural") == "tree" and e["id"] in nodes:
        x, z = to_scene(e["id"])
        if inside_area(x, z):
            trees.append((x, terrain_at(x, z), z, 1.0 + rng.random() * 0.4, 0.6, pick_species(x, z, True)))
    if e["type"] == "way" and t.get("natural") == "tree_row":
        pts = way_pts(e)
        for (ax, az), (bx, bz) in zip(pts, pts[1:]):
            n = max(1, int(math.hypot(bx - ax, bz - az) / 9))
            for k in range(n):
                x, z = ax + (bx - ax) * k / n, az + (bz - az) * k / n
                if inside_area(x, z) and roof[int((z - gz0) / GRID), int((x - gx0) / GRID)] == 0:
                    trees.append((x, terrain_at(x, z), z, 0.9 + rng.random() * 0.4, 0.6, 4 if rng.random() < 0.3 else 0))
T = np.array(trees)
tree_arr = np.concatenate([
    np.ascontiguousarray(np.round(T[:, [0, 2]] * 10).astype(np.int16)).view(np.uint8).reshape(len(T), 4),
    np.ascontiguousarray(np.round(np.clip(T[:, 1], 0, 650) * 100).astype(np.uint16)).view(np.uint8).reshape(len(T), 2),
    np.round(T[:, [3, 4]] * [100, 255]).astype(np.uint8),
    T[:, [5]].astype(np.uint8), np.zeros((len(T), 1), np.uint8),
], axis=1)
print("trees", len(T), np.bincount(T[:, 5].astype(int)))

# ====================================================================== WALKING NETWORK (students)
WALK = {"footway", "pedestrian", "steps", "path", "living_street", "service", "residential", "unclassified",
        "tertiary", "secondary", "track", "cycleway"}
gidx, gnodes, edges = {}, [], []
for w in ways.values():
    t = w.get("tags", {})
    cls = t.get("highway")
    if cls not in WALK or t.get("tunnel") in ("yes", "culvert") or t.get("indoor") == "yes" or t.get("access") == "private":
        continue
    ids = [n for n in w["nodes"] if n in nodes]
    flag = (1 if t.get("bridge") in ("yes", "viaduct", "boardwalk") else 0) | (2 if cls in SIDEWALK_CLASSES or cls == "service" else 0)
    for a, b in zip(ids, ids[1:]):
        pa, pb = to_scene(a), to_scene(b)
        if not (in_campus(*pa, 40) and in_campus(*pb, 40)):
            continue
        for n, p in ((a, pa), (b, pb)):
            if n not in gidx:
                gidx[n] = len(gnodes)
                gnodes.append(p)
        edges += [gidx[a], gidx[b], flag]
print("walk graph", len(gnodes), "nodes", len(edges) // 3, "edges")

# ====================================================================== SHUTTLE BUS ROUTES
MAIN_ROUTES = ["1", "2", "3", "4", "5", "6A", "6B", "7", "8", "N", "H"]


def chain_route(rel):
    segs = []
    for m in rel["members"]:
        if m["type"] == "way" and m["ref"] in ways and m.get("role", "") in ("", "forward", "backward"):
            w = ways[m["ref"]]
            segs.append(([n for n in w["nodes"] if n in nodes], 1 if w.get("tags", {}).get("bridge") else 0))
    if not segs:
        return [], []
    first, br = segs[0]
    if len(segs) > 1 and first[0] in (segs[1][0][0], segs[1][0][-1]):
        first = first[::-1]
    seq, flags = list(first), [br] * len(first)
    for s, br in segs[1:]:
        if s[0] == seq[-1]:
            add = s[1:]
        elif s[-1] == seq[-1]:
            add = s[::-1][1:]
        else:  # gap in the relation: join to the nearer end
            d0 = math.dist(to_scene(seq[-1]), to_scene(s[0]))
            d1 = math.dist(to_scene(seq[-1]), to_scene(s[-1]))
            add = s if d0 <= d1 else s[::-1]
        seq += add
        flags += [br] * len(add)
    return [to_scene(n) for n in seq], flags


def project_stops(pts, stop_ids):
    cum = [0.0]
    for a, b in zip(pts, pts[1:]):
        cum.append(cum[-1] + math.dist(a, b))
    out, last = [], 0.0
    for sid, nm in stop_ids:
        sx, sz = to_scene(sid)
        best = None
        for i, (a, b) in enumerate(zip(pts, pts[1:])):
            if cum[i + 1] < last - 1:
                continue
            ab = (b[0] - a[0], b[1] - a[1])
            L2 = ab[0] ** 2 + ab[1] ** 2 or 1e-9
            u = max(0, min(1, ((sx - a[0]) * ab[0] + (sz - a[1]) * ab[1]) / L2))
            px, pz = a[0] + ab[0] * u, a[1] + ab[1] * u
            d = math.hypot(px - sx, pz - sz)
            if d < 40 and (best is None or d < best[0] - 0.5):
                best = (d, cum[i] + u * math.sqrt(L2), sx, sz)
                if d < 6:
                    break
        if best:
            last = best[1]
            out.append({"s": round(best[1], 1), "zh": nm[0], "en": nm[1], "x": round(best[2], 1), "z": round(best[3], 1)})
    return out, cum[-1]


bus_routes, stop_nodes = [], {}
for e in osm["elements"]:
    t = e.get("tags", {})
    if e["type"] != "relation" or t.get("route") != "bus" or "CUHK" not in t.get("name:en", "") or t.get("ref") not in MAIN_ROUTES:
        continue
    pts, flags = chain_route(e)
    if len(pts) < 2:
        continue
    stops = []
    for m in e["members"]:
        if m["type"] == "node" and m["ref"] in nodes and m.get("role", "").startswith(("stop", "platform")):
            nm = names(node_tags.get(m["ref"], {}))
            if m.get("role", "").startswith("platform") or not stops or stops[-1][1] != nm:
                stops.append((m["ref"], nm, m.get("role", "")))
    plat = [(sid, nm) for sid, nm, role in stops if role.startswith("platform")] or [(sid, nm) for sid, nm, _ in stops]
    proj, length = project_stops(pts, plat)
    for sid, nm in plat:
        stop_nodes[sid] = nm
    zh_name = t.get("name", "")
    bus_routes.append({"ref": t["ref"], "colour": t.get("colour", "#9b7bd4"),
                       "zh": zh_name.split("線", 1)[-1].strip() if "線" in zh_name else "", "en": t.get("name:en", "").split("Service", 1)[-1].strip(),
                       "len": round(length), "pts": q10(pts), "br": flags, "stops": proj})
bus_routes.sort(key=lambda r: MAIN_ROUTES.index(r["ref"]))
bus_stops = []
for sid, nm in stop_nodes.items():
    x, z = to_scene(sid)
    bus_stops.append({"zh": nm[0], "en": nm[1], "x": round(x, 1), "z": round(z, 1)})
print("bus routes", [(r["ref"], r["len"], len(r["stops"])) for r in bus_routes], "stops", len(bus_stops))

# ====================================================================== NAMES, PLACES, LANDMARK PROPS
def category(t, en, zh):
    if t.get("amenity") in ("restaurant", "cafe", "fast_food", "food_court", "canteen") or "Canteen" in en:
        return "food"
    if "College" in en or "書院" in zh or "學院" in zh and "College" in en:
        return "college"
    if "Library" in en or "圖書館" in zh:
        return "library"
    if t.get("leisure") in ("sports_centre", "stadium", "pitch", "swimming_pool", "track", "sports_hall") or "Stadium" in en \
            or "Sports" in en or "Pool" in en or "運動" in zh or "體育" in zh:
        return "sports"
    if t.get("railway") == "station" or t.get("amenity") in ("ferry_terminal", "bus_station") or "Station" in en or "Pier" in en:
        return "transport"
    if t.get("building") == "dormitory" or "Hall" in en and "Hostel" in en or "Hostel" in en or "宿舍" in zh or "Residence" in en \
            or ("Hall" in en and "Shaw Hall" not in en and "Hui" not in en):
        return "hostel"
    if t.get("tourism") or t.get("historic") or t.get("natural") == "water" or t.get("leisure") in ("garden", "park") \
            or t.get("man_made") in ("water_tower", "ceremonial_gate") or t.get("amenity") in ("place_of_worship", "theatre", "shelter") \
            or t.get("highway") == "pedestrian" or "building" not in t:
        return "landmark"
    return "academic"


labels = []
seen = set()
for e in osm["elements"]:
    t = e.get("tags", {})
    zh, en = names(t)
    if not (zh or en) or t.get("highway") not in (None, "pedestrian") or t.get("route") or t.get("boundary") \
            or t.get("public_transport") or t.get("type") == "route" or t.get("admin_level") or t.get("place") in ("suburb", "city", "town", "village"):
        continue
    if t.get("landuse") == "residential" and "building" not in t:
        continue
    if e["type"] == "node":
        if e["id"] not in nodes:
            continue
        x, z = to_scene(e["id"])
        r, a = 6.0, 40
        if not (t.get("tourism") or t.get("historic") or t.get("amenity") or t.get("natural") == "peak" or t.get("leisure") or t.get("railway") == "station" or t.get("man_made")):
            continue
    else:
        ps = polygons(e) if e["type"] == "relation" or e["nodes"][0] == e["nodes"][-1] else [way_pts(e)]
        ps = [p for p in ps if len(p) >= 2]
        if not ps:
            continue
        p = max(ps, key=lambda q: poly_area(q) if len(q) > 2 else 0)
        x, z = centroid(p)
        xs_, zs_ = [q[0] for q in p], [q[1] for q in p]
        r = max(max(xs_) - min(xs_), max(zs_) - min(zs_)) / 2
        a = poly_area(p) if len(p) > 2 else r * 4
        if r > 450:
            continue
    if not inside_area(x, z):
        continue
    key = (zh, en, round(x / 30), round(z / 30))
    if key in seen:
        continue
    seen.add(key)
    cat = category(t, en, zh)
    top = max_top(x, z, max(4, r * 0.6)) if "building" in t else terrain_at(x, z) + (3 if e["type"] == "node" else 1)
    if t.get("natural") == "peak":
        top = terrain_at(x, z)
    labels.append({"zh": zh, "en": en, "x": round(x, 1), "z": round(z, 1), "top": round(top, 1), "r": round(r, 1),
                   "a": round(a), "c": cat, "campus": bool(in_campus(x, z, 60))})
for s in bus_stops:
    labels.append({**s, "top": round(terrain_at(s["x"], s["z"]) + 2.5, 1), "r": 3, "a": 30, "c": "bus", "campus": bool(in_campus(s["x"], s["z"], 60))})
labels.sort(key=lambda l: -l["a"])

stations = []
for e in osm["elements"]:
    t = e.get("tags", {})
    if e["type"] == "node" and t.get("railway") == "station" and t.get("name:en"):
        x, z = to_scene(e["id"])
        if inside_area(x, z):
            stations.append({"zh": t.get("name:zh", t.get("name", "")), "en": t["name:en"], "x": round(x, 1), "z": round(z, 1),
                             "top": round(terrain_at(x, z), 1)})

# "Fly here" places: everything named on campus, grouped by category.
places, pseen = [], set()
for l in labels:
    if l["c"] in ("bus",) or not (l["campus"] or l["c"] == "transport" and "University" in l["en"]):
        continue
    if l["c"] == "food" and l["a"] < 30:
        pass
    k = l["en"] or l["zh"]
    if k in pseen:
        continue
    pseen.add(k)
    places.append({"en": l["en"], "zh": l["zh"], "x": l["x"], "z": l["z"], "top": l["top"], "r": max(10, min(60, l["r"])), "c": l["c"]})
for st in stations:
    if "University" in st["en"] and st["en"] not in pseen:
        places.insert(0, {"en": "University Station", "zh": st["zh"], "x": st["x"], "z": st["z"], "top": st["top"] + 8, "r": 30, "c": "transport"})
CAT_ORDER = ["landmark", "college", "library", "academic", "hostel", "sports", "food", "transport"]
places.sort(key=lambda p: (CAT_ORDER.index(p["c"]), p["en"] or p["zh"]))


def find_place(name):
    return next((p for p in places if p["en"] == name), None) or \
        next((p for p in places if name.lower() in (p["en"] or "").lower()), None)


route_order = ["University Station", "Sir Run Run Shaw Hall", "University Library", "Science Centre", "Chung Chi College",
               "Yasumoto International Academic Park", "United College", "Shaw College", "New Asia College",
               "Pavilion of Harmony", "Morningside College", "C. W. Chu College"]
checkpoints = []
for name in route_order:
    p = find_place(name)
    if p:
        checkpoints.append([p["x"], round(max_top(p["x"], p["z"], 14) + 14, 1), p["z"]])
print("places", len(places), "checkpoints", len(checkpoints), "missing", [n for n in route_order if not find_place(n)])

props = []
for e in osm["elements"]:
    t = e.get("tags", {})
    kind = None
    if t.get("tourism") == "artwork":
        kind = "statue" if "Statue" in t.get("name:en", "") or t.get("artwork_type") == "statue" else "sculpture"
    elif t.get("man_made") == "ceremonial_gate":
        kind = "gate"
    elif t.get("man_made") == "water_tower":
        kind = "watertower"
    elif t.get("amenity") == "fountain":
        kind = "fountain"
    if not kind:
        continue
    if e["type"] == "node":
        if e["id"] not in nodes:
            continue
        x, z = to_scene(e["id"])
        rot = 0.0
    else:
        p = way_pts(e)
        if len(p) < 2:
            continue
        x, z = centroid(p[:-1] if len(p) > 2 and p[0] == p[-1] else p)
        a, b = p[0], p[1]
        rot = math.atan2(b[0] - a[0], b[1] - a[1])
        if kind == "gate" and len(p) == 2:
            rot += math.pi / 2
    if not inside_area(x, z):
        continue
    if kind == "watertower" and grid_at(roof, x, z) > terrain_at(x, z) + 5:
        continue  # already in the LandsD building shells
    zh, en = names(t)
    props.append({"k": kind, "x": round(x, 1), "z": round(z, 1), "rot": round(rot, 2), "zh": zh, "en": en})
lake = next((a for a in areas if a[2] == "water" and in_campus(*centroid(a[3]), 0) and a[1] < -800), None)
if lake:
    lx, lz = centroid(lake[3])
    props.append({"k": "fountain", "x": round(lx, 1), "z": round(lz, 1), "rot": 0, "zh": "", "en": ""})
print("props", [(p["k"], p["en"]) for p in props])

# ====================================================================== WRITE
for t in tiles:
    t.pop("photo", None)
geo = {
    "origin": {"E0": E0, "N0": N0},
    "area": [AX0, AZ0, AX1, AZ1],
    "tiles": tiles,
    "roof": {"x0": gx0, "z0": gz0, "nx": gnx, "nz": gnz, "cell": GRID, "h": b64gz(roof)},
    "deck": {"h": b64gz(deck)},
    "trees": {"n": len(T), "data": b64gz(tree_arr)},
    "roadMats": MATS,
    "roads": roads,
    "areas": areas_out,
    "walk": {"n": q10(gnodes), "e": edges},
    "bus": {"routes": bus_routes, "stops": bus_stops},
    "labels": labels,
    "places": places,
    "checkpoints": checkpoints,
    "props": props,
    "pavilions": pavilions,
    "rails": [[[round(x, 2), round(terrain_at(x, z), 2), round(z, 2)] for x, z in way_pts(w) if inside_area(x, z)]
              for w in ways.values() if w.get("tags", {}).get("railway") == "rail" and "service" not in w.get("tags", {})],
    "stations": stations,
    "campus": [[round(x, 1), round(z, 1)] for x, z in campus],
    "attribution": "Terrain & building shells © Lands Department, HKSAR (3D Visualisation Map) · Map data © OpenStreetMap contributors",
}
geo["rails"] = [r for r in geo["rails"] if len(r) > 1]
with open(os.path.join(OUT, "geo.js"), "w") as f:
    f.write("window.CUHK_GEO=")
    json.dump(geo, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")
print(f"tiles={len(tiles)} building verts={total_b} tris={total_i // 3} labels={len(labels)} "
      f"geo.js={os.path.getsize(os.path.join(OUT, 'geo.js')) // 1024}KB")
