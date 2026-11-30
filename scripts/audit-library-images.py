#!/usr/bin/env python3
from pathlib import Path
try:
 from PIL import Image
except ImportError:
 raise SystemExit('Install Pillow: sudo apt install python3-pil')
root=Path(__file__).resolve().parents[1]/'frontend/public/images'
required=['nlp-building.webp','architecture/nlp-original-facade.jpg','collections/collection-shelves.webp','manuscripts/safavid-frontispiece.webp','facilities/young-readers.webp']
required += ['leadership/'+n+'.webp' for n in ['pm','minister','state','parliament','secretary','dg']]
for name in required:
 if not (root/name).is_file():print('MISSING',name)
for p in sorted(root.rglob('*')):
 if p.suffix.lower() not in ('.jpg','.jpeg','.png','.webp'):continue
 try:
  with Image.open(p) as im:
   w,h=im.size;im.verify()
  name=str(p.relative_to(root));status='OK' if max(w,h)>=1200 else 'LOW RES'
  if name=='nlp-logo.png':status='LOGO'
  if name.startswith('leadership/'):status='OK' if w>=800 and h>=1000 else 'LOW RES'
  print(f'{status:8} {w:5} x {h:<5} {name}')
 except Exception as e:print('INVALID',p,e)
print('Dimensions alone cannot establish sharpness; visually review all selected photographs.')
