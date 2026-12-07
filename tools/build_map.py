"""Convert the raw OpenStreetMap export into a compact metre-based map for the 3D scene.

Usage: python3 tools/build_map.py   (reads data/osm_raw.json, writes data/tinyiu.json)
Coordinates: x = metres east, z = metres south (Three.js convention), origin = Tin Yiu Plaza centroid.
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "osm_raw.json"
OUT = ROOT / "data" / "tinyiu.json"
RADIUS = 750
FLOOR_H = 2.8

raw = json.loads(RAW.read_text())
els = raw["elements"]
nodes = {e["id"]: (e["lat"], e["lon"]) for e in els if e["type"] == "node"}
ways = {e["id"]: e for e in els if e["type"] == "way"}

plaza = next(w for w in ways.values() if w.get("tags", {}).get("name:en") == "Tin Yiu Plaza")
pp = [nodes[n] for n in plaza["nodes"]]
LAT0 = sum(p[0] for p in pp) / len(pp)
LON0 = sum(p[1] for p in pp) / len(pp)
KX = 111320 * math.cos(math.radians(LAT0))
KY = 110540


def xz(nid):
    lat, lon = nodes[nid]
    return [round((lon - LON0) * KX, 2), round(-(lat - LAT0) * KY, 2)]


def pts(way):
    return [xz(n) for n in way["nodes"] if n in nodes]


def near(p):
    return any(math.hypot(x, z) < RADIUS for x, z in p)


def pip(x, z, poly):
    inside = False
    for i in range(len(poly)):
        x1, z1 = poly[i]
        x2, z2 = poly[i - 1]
        if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1:
            inside = not inside
    return inside


def height(t):
    if "height" in t:
        try:
            return float(str(t["height"]).split()[0])
        except ValueError:
            pass
    lv = t.get("building:levels")
    floor_h = {"retail": 5.5, "school": 3.6, "other": 3.6}.get(kind(t), FLOOR_H)
    if lv:
        try:
            return max(1.0, float(lv)) * floor_h + (2.0 if float(lv) > 10 else 0)
        except ValueError:
            pass
    return {"roof": 5, "school": 18, "retail": 9}.get(t.get("building"), 8)


def kind(t):
    b = t.get("building", "")
    if b in ("apartments", "residential"):
        return "residential"
    if b in ("retail", "commercial") or t.get("shop") == "mall":
        return "retail"
    if b in ("school", "kindergarten", "university"):
        return "school"
    if b == "roof":
        return "roof"
    return "other"


est_way = next(w for w in ways.values() if w.get("tags", {}).get("name:en") == "Tin Yiu Estate")
estate = pts(est_way)

buildings = []
for w in ways.values():
    t = w.get("tags", {})
    if "building" not in t or t.get("building") == "no" or w["nodes"][0] != w["nodes"][-1]:
        continue
    p = pts(w)[:-1]
    if len(p) < 3 or not near(p):
        continue
    cx = sum(q[0] for q in p) / len(p)
    cz = sum(q[1] for q in p) / len(p)
    b = {
        "id": w["id"],
        "kind": kind(t),
        "h": round(height(t), 1),
        "min": round(float(t.get("min_height", 0)), 1) if t.get("min_height", "0").replace(".", "").isdigit() else 0,
        "poly": p,
        "c": [round(cx, 1), round(cz, 1)],
        "estate": pip(cx, cz, estate),
    }
    if t.get("name:en") or t.get("name"):
        b["en"] = t.get("name:en", "")
        b["zh"] = t.get("name:zh", t.get("name", "")).split(" ")[0]
    buildings.append(b)

ROAD_W = {
    "motorway": 14, "trunk": 14, "primary": 12, "secondary": 11, "tertiary": 9,
    "residential": 7, "unclassified": 7, "service": 5, "living_street": 5,
    "pedestrian": 5, "footway": 2.5, "path": 2, "cycleway": 2.5, "steps": 2,
}
roads, rails, areas = [], [], []
for w in ways.values():
    t = w.get("tags", {})
    p = pts(w)
    if len(p) < 2 or not near(p):
        continue
    if "highway" in t and t["highway"] in ROAD_W and t.get("area") != "yes":
        lvl = int(t.get("layer", "0")) if t.get("layer", "0").lstrip("-").isdigit() else 0
        roads.append({"w": ROAD_W[t["highway"]], "foot": t["highway"] in ("footway", "path", "cycleway", "steps", "pedestrian"),
                      "bridge": t.get("bridge") == "yes" or lvl > 0, "pts": p})
    elif t.get("railway") == "light_rail":
        rails.append({"pts": p, "bridge": t.get("bridge") == "yes"})
    elif w["nodes"][0] == w["nodes"][-1] and len(p) > 3:
        cls = None
        if t.get("leisure") in ("park", "garden", "playground", "pitch", "sports_centre", "recreation_ground") or \
           t.get("landuse") in ("grass", "recreation_ground", "village_green", "forest", "meadow") or \
           t.get("natural") in ("wood", "scrub", "grassland", "tree_row"):
            cls = "pitch" if t.get("leisure") == "pitch" else "green"
        elif t.get("natural") == "water" or t.get("landuse") in ("basin", "reservoir"):
            cls = "water"
        elif t.get("amenity") == "parking":
            cls = "paved"
        if cls:
            areas.append({"cls": cls, "poly": p[:-1]})

stop = next((e for e in els if e["type"] == "node" and e.get("tags", {}).get("name:en") == "Tin Yiu"
             and e["tags"].get("railway") == "station"), None)
lrt_stop = [round((stop["lon"] - LON0) * KX, 1), round(-(stop["lat"] - LAT0) * KY, 1)] if stop else None


def blocked(x, z, y):
    return any(y < b["h"] + 4 and pip(x, z, b["poly"]) for b in buildings)


# Race checkpoints: a loop through the gaps between the 12 estate blocks, then over the plaza.
towers = [b for b in buildings if b["estate"] and b["kind"] == "residential"]
ex = sum(b["c"][0] for b in towers) / len(towers)
ez = sum(b["c"][1] for b in towers) / len(towers)
towers.sort(key=lambda b: math.atan2(b["c"][1] - ez, b["c"][0] - ex))
checkpoints = []
for i, b in enumerate(towers):
    n = towers[(i + 1) % len(towers)]
    x, z = (b["c"][0] + n["c"][0]) / 2, (b["c"][1] + n["c"][1]) / 2
    y = 35 + (i % 3) * 12
    while blocked(x, z, y):
        y += 6
    ang = math.atan2(n["c"][1] - b["c"][1], n["c"][0] - b["c"][0])
    checkpoints.append({"p": [round(x, 1), y, round(z, 1)], "yaw": round(ang, 3)})
checkpoints.append({"p": [0, 22, 0], "yaw": 0})

data = {
    "origin": {"lat": LAT0, "lon": LON0},
    "radius": RADIUS,
    "estate": estate,
    "buildings": buildings,
    "roads": roads,
    "rails": rails,
    "areas": areas,
    "lrtStop": lrt_stop,
    "checkpoints": checkpoints,
    "attribution": "© OpenStreetMap contributors (ODbL)",
}
OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
print(f"buildings={len(buildings)} estate_towers={len(towers)} roads={len(roads)} rails={len(rails)} "
      f"areas={len(areas)} checkpoints={len(checkpoints)} size={OUT.stat().st_size // 1024}KB")
