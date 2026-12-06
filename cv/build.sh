#!/usr/bin/env bash
# Rebuilds assets/Mohamad-Hazeem-CV.pdf from cv/index.html with headless Chrome.
# Usage: ./cv/build.sh [output.pdf]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${1:-$ROOT/assets/Mohamad-Hazeem-CV.pdf}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
"$CHROME" --headless=new --disable-gpu --no-first-run --no-default-browser-check \
  --user-data-dir="$PROFILE" --hide-scrollbars --run-all-compositor-stages-before-draw \
  --virtual-time-budget=15000 --no-pdf-header-footer \
  --print-to-pdf="$OUT" "file://$ROOT/cv/index.html" 2>/dev/null
echo "Wrote $OUT ($(pdfinfo "$OUT" 2>/dev/null | awk '/^Pages/{print $2}') pages)"
