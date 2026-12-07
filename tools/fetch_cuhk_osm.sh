#!/usr/bin/env bash
# Download OpenStreetMap names / buildings / railways for the CUHK map into data/cuhk/osm_raw.json.
set -euo pipefail
cd "$(dirname "$0")/.."
BBOX=$(python3 -c "
import sys; sys.path.insert(0, 'tools')
from hk80 import hk80_to_wgs84
from cuhk_area import E_MIN, E_MAX, N_MIN, N_MAX
s, w = hk80_to_wgs84(E_MIN - 200, N_MIN - 200)
n, e = hk80_to_wgs84(E_MAX + 200, N_MAX + 200)
print(f'{s:.5f},{w:.5f},{n:.5f},{e:.5f}')")
B="($BBOX)"
Q="[out:json][timeout:240];(nwr[\"name\"]$B;way[\"building\"]$B;way[\"building:part\"]$B;way[\"railway\"]$B;way[\"highway\"]$B;way[\"area:highway\"]$B;way[\"landuse\"]$B;way[\"natural\"]$B;way[\"leisure\"]$B;way[\"amenity\"]$B;way[\"waterway\"]$B;way[\"man_made\"]$B;way[\"barrier\"=\"retaining_wall\"]$B;relation[\"natural\"]$B;relation[\"landuse\"]$B;relation[\"route\"=\"bus\"]$B;node[\"highway\"=\"bus_stop\"]$B;node[\"public_transport\"]$B;node[\"natural\"=\"tree\"]$B;nwr[\"tourism\"]$B;nwr[\"historic\"]$B;relation[\"amenity\"=\"university\"]$B;);out body;>;out skel qt;"
mkdir -p data/cuhk
for attempt in 1 2 3 4 5 6; do
for u in https://maps.mail.ru/osm/tools/overpass/api/interpreter https://overpass-api.de/api/interpreter; do
  if curl -sf -m 300 -A "cuhk-drone-map/1.0" --data-urlencode "data=$Q" "$u" -o data/cuhk/osm_raw.json.tmp \
     && python3 -c "import json; json.load(open('data/cuhk/osm_raw.json.tmp'))['elements'][0]"; then
    mv data/cuhk/osm_raw.json.tmp data/cuhk/osm_raw.json
    echo "OSM ok from $u ($BBOX)"
    exit 0
  fi
done
  echo "Overpass busy, retrying in $((attempt * 20)) s" >&2
  sleep $((attempt * 20))
done
echo "OSM download failed" >&2
exit 1
