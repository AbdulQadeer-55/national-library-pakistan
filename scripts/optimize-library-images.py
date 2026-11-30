#!/usr/bin/env python3
"""Create responsive WebP derivatives, retaining every original and its credits.

Requires cwebp. Run from any directory; output stays under public/images/optimized.
"""
from pathlib import Path
import shutil
import subprocess

root = Path(__file__).resolve().parents[1] / 'frontend/public/images'
if not shutil.which('cwebp'):
    raise SystemExit('cwebp is required to generate image derivatives.')

for folder in ['architecture', 'collections', 'digital-services', 'facilities', 'heritage', 'manuscripts', 'students']:
    for source in sorted((root / folder).glob('*')):
        if source.suffix.lower() not in {'.webp', '.jpg', '.jpeg', '.png'}:
            continue
        destination = root / 'optimized/photos' / folder
        destination.mkdir(parents=True, exist_ok=True)
        for width in [640, 1280]:
            output = destination / f'{source.stem}-{width}.webp'
            subprocess.run(['cwebp', '-quiet', '-q', '82', '-resize', str(width), '0', str(source), '-o', str(output)], check=True)
        print(source.relative_to(root))
