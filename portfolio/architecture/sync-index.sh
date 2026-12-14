#!/bin/bash
# Each standalone slide is the source for its section in the print document.
set -euo pipefail
cd "$(dirname "$0")"
slides=(slides/[0-9][0-9]-*.html)
[[ ${#slides[@]} -eq 13 ]] || { echo "Expected 13 slides" >&2; exit 1; }
{
  printf '%s\n' '<!doctype html>' '<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1920"><title>Solution Architecture Portfolio · Mohamad Hazeem</title><link rel="stylesheet" href="slides/theme.css"></head><body>'
  for slide in "${slides[@]}"; do
    sed -n '/^<section /,/^<\/section>/p' "$slide" | sed 's|src="../icons/|src="icons/|g; s|src="layers.svg"|src="slides/layers.svg"|g; s|src="sphere.svg"|src="slides/sphere.svg"|g'
  done
  printf '%s\n' '</body></html>'
} > index.html
