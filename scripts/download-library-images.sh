#!/usr/bin/env bash
# Run from the project root. Downloads reference assets for review only.
set -u
cd "$(dirname "$0")/.." || exit 1
for cmd in curl cwebp; do command -v "$cmd" >/dev/null || { echo "Missing $cmd. Install curl and webp."; exit 1; }; done
root='frontend/public/images'
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
fetch(){
  local path="$1" url="$2" out="$root/$1"
  mkdir -p "$(dirname "$out")"
  if [[ -e "$out" ]]; then echo "SKIP existing $path"; return; fi
  if curl -fLsS --proto '=https' --proto-redir '=https' --connect-timeout 12 --max-time 60 -A 'NLP-Website-Asset-Review/1.0' "$url" -o "$tmp/image" && cwebp -quiet -resize 1600 0 -q 88 "$tmp/image" -o "$tmp/converted.webp"; then
    mv "$tmp/converted.webp" "$out"; echo "OK $path"
  else echo "FAILED $path (use source list for manual download)"; fi
}
fetch 'architecture/nlp-front-2021.webp' 'https://commons.wikimedia.org/wiki/Special:FilePath/National_Library_of_Pakistan-Front_View.jpg'
# Existing official NLP asset URLs, identified in supplied source. Save separately for review.
fetch 'originals/nlp-facade.webp' 'https://nlp.gov.pk/nlp.jpg'
fetch 'originals/children-library.webp' 'https://nlp.gov.pk/images/children.gif'
fetch 'originals/pm.webp' 'https://nlp.gov.pk/images/pm.jpg'
fetch 'originals/minister.webp' 'https://nlp.gov.pk/images/minister.jpg'
fetch 'originals/state.webp' 'https://nlp.gov.pk/images/huzaifa.jpg'
fetch 'originals/parliament.webp' 'https://nlp.gov.pk/images/farah.jpg'
fetch 'originals/secretary.webp' 'https://nlp.gov.pk/images/secretary.jpg'
fetch 'originals/dg.webp' 'https://nlp.gov.pk/images/dg.png'
echo 'Review all images and credits before using on public website. See docs/library-image-sources.md.'
