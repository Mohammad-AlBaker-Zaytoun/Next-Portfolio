#!/usr/bin/env bash
# Prints scripts/cv/cv.html to public/assets/cv/mzaytoun-cv.pdf.
# Needs Google Chrome (or Chromium). Inter (OFL) is bundled in scripts/cv/fonts.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../../public/assets/cv/mzaytoun-cv.pdf"
chrome="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
"$chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$out" "file://$here/cv.html"
echo "Wrote $out"
