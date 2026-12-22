#!/usr/bin/env bash
# Prints scripts/cv/cv.html to public/assets/cv/mzaytoun-cv.pdf.
# Needs Google Chrome (or Chromium). Inter (OFL) is bundled in scripts/cv/fonts.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../../public/assets/cv/mzaytoun-cv.pdf"
chrome="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)}"
[ -n "$chrome" ] || { echo "Chrome or Chromium not found; set CHROME to its path" >&2; exit 1; }
url="$(python3 -c 'import pathlib,sys;print(pathlib.Path(sys.argv[1]).resolve().as_uri())' "$here/cv.html")"
"$chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$out" "$url"
echo "Wrote $out"
