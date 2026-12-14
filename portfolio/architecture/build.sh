#!/bin/bash
# Local, sequential render. Run from any directory.
set -euo pipefail
cd "$(dirname "$0")"
root="$PWD"
slides=(slides/[0-9][0-9]-*.html)
[[ ${#slides[@]} -eq 13 ]] || { echo "Expected 13 HTML slides" >&2; exit 1; }
./sync-index.sh
mkdir -p out/png
pdf=Mohamad-Hazeem-Solution-Architecture-Portfolio.pdf
tmp=$(mktemp -d "$root/.render.XXXXXXXX")
trap 'find "$tmp" -depth -delete' EXIT
export TMPDIR="$tmp"

mode="${1:-auto}"
if [[ "$mode" == auto ]]; then
  if command -v node >/dev/null && node -e 'require.resolve("playwright")' 2>/dev/null; then
    mode=--playwright
  else
    mode=--chrome
  fi
fi
case "$mode" in
  --playwright)
    node render.cjs "$tmp" "${slides[@]}"
    ;;
  --chrome)
    chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
    [[ -x "$chrome" ]] || { echo "Chrome executable missing: $chrome" >&2; exit 1; }
    flags=(--headless=new "--user-data-dir=$tmp/profile" --virtual-time-budget=15000
      --disable-background-networking --no-first-run --no-default-browser-check --disable-extensions
      --disable-sync --disable-component-update --disable-breakpad --no-pdf-header-footer)
    base="file://${root// /%20}"
    "$chrome" "${flags[@]}" "--print-to-pdf=$tmp/$pdf" "$base/index.html"
    for file in "${slides[@]}"; do
      slug=$(basename "$file" .html)
      "$chrome" "${flags[@]}" --window-size=1920,1080 --force-device-scale-factor=2 \
        "--screenshot=$tmp/$slug.png" "$base/$file"
    done
    ;;
  --from-playwright)
    # A connected browser can call render() when local browser launch is unavailable.
    src="${2:?Pass the directory of freshly rendered Playwright files}"
    cp "$src/$pdf" "$tmp/"
    for file in "${slides[@]}"; do
      cp "$src/$(basename "$file" .html).png" "$tmp/"
    done
    ;;
  *) echo "Usage: ./build.sh [--playwright | --chrome | --from-playwright DIR]" >&2; exit 2 ;;
esac
[[ -s "$tmp/$pdf" && $(wc -c < "$tmp/$pdf") -lt 15000000 ]] || { echo "PDF missing or too large" >&2; exit 1; }
if command -v pdfinfo >/dev/null; then
  pdfinfo "$tmp/$pdf" | grep -Eq '^Pages:[[:space:]]+13$' || { echo "Expected 13 pages" >&2; exit 1; }
fi
for file in "${slides[@]}"; do
  png="$tmp/$(basename "$file" .html).png"
  # IHDR width and height as big-endian hexadecimal integers.
  [[ $(od -An -tx1 -j16 -N8 "$png" | tr -d '[:space:]') == 00000f0000000870 ]] ||
    { echo "Expected a 3840 × 2160 PNG at $png" >&2; exit 1; }
done
mv "$tmp/$pdf" out/
mv "$tmp"/*.png out/png/
echo "Built $pdf and 13 PNGs in out/"
