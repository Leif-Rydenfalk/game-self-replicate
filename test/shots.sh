#!/bin/sh
# Photographs every scale with headless Chrome. Opens no window. Usage: test/shots.sh [outdir]
cd "$(dirname "$0")/.." || exit 1
OUT="${1:-test/shots}"; mkdir -p "$OUT"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for d in bench floor zoom region planet; do
  "$CHROME" --headless=new --no-sandbox --hide-scrollbars --window-size=1440,900 --virtual-time-budget=4000 \
    --allow-file-access-from-files --screenshot="$OUT/$d.png" "file://$PWD/index.html?demo=$d" >/dev/null 2>&1
  echo "$OUT/$d.png"
done
