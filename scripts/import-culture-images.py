"""Build the regional photographs from openly licensed originals.

Usage: python3 -I scripts/import-culture-images.py ORIGINALS_DIR

Reads scripts/culture-images.json. ORIGINALS_DIR holds each source file as
<region>-<shot>.jpg, downloaded from the entry's `source` page. Every image is
cropped, colour graded and written to frontend/public/images/cultures as WebP;
credits go to frontend/src/data/cultureImages.json. Requires Pillow.
"""
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'frontend/public/images/cultures'
MANIFEST = ROOT / 'frontend/src/data/cultureImages.json'
WIDTHS = {
    'landmark': (640, 1400, 2400), 'wide': (640, 1200, 2000), 'detail': (640, 1400),
    'craft': (640, 1400), 'people': (640, 1400),
}
RATIO = {'landmark': 16 / 9, 'wide': 3 / 2, 'detail': 4 / 3, 'craft': 4 / 3, 'people': 4 / 3}


def grade(image, light=1.0, colour=1.1, contrast=1.03, range_=0.5):
    """Recover range, lift shadows (light > 1), then adjust colour and contrast.

    People keep natural skin tones: their entries use colour <= 1.
    """
    if range_:
        toned = ImageOps.autocontrast(image, cutoff=(0.3, 0.3), preserve_tone=True)
        image = Image.blend(image, toned, range_)
    if light != 1:
        curve = [round(255 * (v / 255) ** (1 / light)) for v in range(256)]
        image = image.point(curve * 3)
    image = ImageEnhance.Color(image).enhance(colour)
    return ImageEnhance.Contrast(image).enhance(contrast)


def crop(image, ratio, focus):
    width, height = image.size
    if width / height > ratio:
        size = (round(height * ratio), height)
    else:
        size = (width, round(width / ratio))
    left = round((width - size[0]) * focus[0])
    top = round((height - size[1]) * focus[1])
    return image.crop((left, top, left + size[0], top + size[1]))


def build(entry, originals):
    region, shot = entry['region'], entry['shot']
    name = f'{region}-{shot}'
    image = ImageOps.exif_transpose(Image.open(originals / f'{name}.jpg')).convert('RGB')
    image = crop(image, entry.get('ratio', RATIO[shot]), entry['focus'])
    widths = [w for w in WIDTHS[shot] if w <= image.width] or [image.width]
    if image.width >= widths[-1] + 200 and widths[-1] < WIDTHS[shot][-1]:
        widths.append(image.width)
    if image.width > widths[-1]:
        image = image.resize((widths[-1], round(widths[-1] * image.height / image.width)), Image.LANCZOS)
    image = grade(image, **entry.get('grade', {}))
    for width in widths:
        small = image.resize((width, round(width * image.height / image.width)), Image.LANCZOS)
        if width < 1000:
            small = small.filter(ImageFilter.UnsharpMask(0.8, 40, 2))
        quality = 72 if width < 1000 else 62 if width < 2000 else 52
        small.save(OUT / f'{name}-{width}.webp', quality=quality, method=6)
    return region, shot, {
        'file': name,
        'widths': widths,
        'width': image.width,
        'height': image.height,
        **{key: entry[key] for key in ('alt', 'credit', 'license', 'licenseUrl', 'source')},
    }


def main():
    originals = Path(sys.argv[1])
    OUT.mkdir(parents=True, exist_ok=True)
    entries = json.loads((ROOT / 'scripts/culture-images.json').read_text())
    manifest = {}
    with ProcessPoolExecutor() as pool:
        for region, shot, image in pool.map(build, entries, [originals] * len(entries)):
            manifest.setdefault(region, {})[shot] = image
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')


if __name__ == '__main__':
    main()
