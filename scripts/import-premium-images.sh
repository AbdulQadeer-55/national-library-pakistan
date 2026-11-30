#!/usr/bin/env bash
set -u
set -o pipefail
ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
MANIFEST="$ROOT/docs/premium-image-sources.tsv"
TARGET="$ROOT/frontend/public/images"
for tool in curl cwebp python3; do
  command -v "$tool" >/dev/null || { echo "Missing $tool. Install curl webp python3." >&2; exit 1; }
done
[[ -f "$MANIFEST" && -d "$ROOT/frontend" ]] || { echo 'Extract the package into the project root first.' >&2; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
ok=0; skip=0; failed=0
while IFS=$'\t' read -r dest url source credit license caption edge; do
  [[ "$dest" == destination ]] && continue
  out="$TARGET/$dest"
  mkdir -p -- "$(dirname -- "$out")"
  if [[ -s "$out" ]]; then echo "SKIP $dest"; ((skip+=1)); continue; fi
  echo "GET $dest"
  if curl --fail --location --silent --show-error --connect-timeout 12 --max-time 90 --retry 1 -A 'NLPWebsiteImageImporter/1.0 (institutional website asset preparation)' --output "$tmp/input.jpg" "$url" && 
    python3 - "$tmp/input.jpg" "$edge" "$tmp/size" <<'PY'
import sys,struct
# Parse JPEG dimensions without additional Python packages.
f=open(sys.argv[1],'rb'); assert f.read(2)==b'\xff\xd8', 'Not a JPEG'
while True:
 b=f.read(1)
 if not b: raise ValueError('Missing JPEG dimensions')
 if b!=b'\xff': continue
 while b==b'\xff': b=f.read(1)
 if not b: raise ValueError('Truncated JPEG')
 m=b[0]
 if m in (0xd8,0x01) or 0xd0<=m<=0xd7: continue
 if m in (0xd9,0xda): raise ValueError('Missing JPEG dimensions')
 n=struct.unpack('>H',f.read(2))[0]
 if m in (0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf):
  _,h,w=struct.unpack('>BHH',f.read(5)); break
 f.seek(n-2,1)
edge=int(sys.argv[2]); ratio=min(1,edge/max(w,h)); open(sys.argv[3],'w').write(f'{max(1,round(w*ratio))} {max(1,round(h*ratio))}\n')
PY
  then
    read -r w h < "$tmp/size"
    if cwebp -quiet -q 86 -resize "$w" "$h" "$tmp/input.jpg" -o "$tmp/output.webp"; then
      mv -- "$tmp/output.webp" "$out"; echo "OK $dest (${w}x${h})"; ((ok+=1)); continue
    fi
  fi
  echo "FAILED $dest; manual source: $source" >&2; ((failed+=1))
done < "$MANIFEST"
printf '\nDownloaded: %s | Existing: %s | Failed: %s\n' "$ok" "$skip" "$failed"
((failed==0))
