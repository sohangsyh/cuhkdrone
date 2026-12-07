#!/bin/bash
# Download LandsD 3D Visualisation Map (non-textured glTF) sheets covering CUHK.
# Source: https://3d.map.gov.hk  (Lands Department open data, see geodata.gov.hk terms)
set -u
OUT="${1:-/tmp/hk3d/cuhk}"
mkdir -p "$OUT"
cd "$(dirname "$0")"
SHEETS=$(python3 -c "
from cuhk_area import sheets
print(' '.join(sheets()))
")
echo "Sheets: $SHEETS"
fetch() {
  local f="$OUT/$1.zip"
  local url="https://download.map.gov.hk/api/3d-zip/GLTF0/$1.zip"
  if [ -s "$f" ] && unzip -tq "$f" >/dev/null 2>&1; then echo "have $1"; return; fi
  # Sheets that are entirely sea have no data and return 404.
  if [ "$(curl -s -o /dev/null -r 0-0 -w '%{http_code}' "$url")" = 404 ]; then rm -f "$f"; echo "none $1 (no data)"; return; fi
  # The server lets long transfers stall, so drop slow connections and resume.
  for _ in $(seq 1 60); do
    curl -sf -C - --speed-limit 60000 --speed-time 15 -m 900 "$url" -o "$f"
    if unzip -tq "$f" >/dev/null 2>&1; then echo "got $1 $(du -h "$f" | cut -f1)"; return; fi
  done
  echo "FAILED $1"
}
i=0
for s in $SHEETS; do
  fetch "$s" &
  i=$((i + 1))
  [ $((i % 4)) -eq 0 ] && wait
done
wait
echo DONE
