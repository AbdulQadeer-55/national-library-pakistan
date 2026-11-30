#!/usr/bin/env bash
set -euo pipefail
# Run only after confirming permission to republish both source images.
cd "$(dirname "$0")/.."
mkdir -p frontend/public/images/events
command -v cwebp >/dev/null || { echo 'Install cwebp: sudo apt install webp'; exit 1; }
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
fetch() {
  local url="$1" name="$2"
  if curl --fail --location --max-time 40 --retry 1 "$url" -o "$work/photo" && cwebp -q 85 "$work/photo" -o "frontend/public/images/events/$name.webp"; then
    echo "Imported $name.webp; visually review before publishing."
  else
    echo "Could not import $name; use the original approved photo instead." >&2
  fi
}
fetch 'https://heritage.pakistan.gov.pk/SiteImage/NewsEvents/Library%2001-10-2026.jpg' 'beyond-the-syllabus'
fetch 'https://newsimage.radio.gov.pk/20260610/5421664091781078576.jpg' 'romanian-bookshelf'
