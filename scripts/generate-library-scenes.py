"""Make the dawn, sunset and night views of the Library from its edited day view.

The day and dusk pictures line up exactly. Their difference shows which panes
are lit, so every view keeps the same building. Needs Pillow and NumPy.
Run: python3 scripts/generate-library-scenes.py
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

FOLDER = Path(__file__).resolve().parent.parent / 'frontend/public/images/optimized'
WIDTHS = (2172, 1400, 800)


def load(name):
    return np.asarray(Image.open(FOLDER / f'nlp-{name}-2172.webp').convert('RGB'), dtype=np.float32) / 255


def blur(mask, radius):
    image = Image.fromarray((np.clip(mask, 0, 1) * 255).astype('uint8'))
    return np.asarray(image.filter(ImageFilter.GaussianBlur(radius)), dtype=np.float32) / 255


def hexes(*stops):
    """A vertical gradient from (position, colour) stops, one row per pixel."""
    rows = np.linspace(0, 1, H)
    colours = np.array([[int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)] for _, c in stops])
    return np.stack([np.interp(rows, [p for p, _ in stops], colours[:, k]) for k in range(3)], axis=1)[:, None, :]


day, dusk = load('day'), load('dusk')
H, W, _ = day.shape
r, g, b = day[..., 0], day[..., 1], day[..., 2]
rows = np.linspace(0, 1, H)[:, None]
sky = ((b - r > .16) & (b > .45) & (b >= g) & (rows < .93)).astype(np.float32)
sky = blur(sky, 1.1)[..., None]
# Lit panes: dark by day, yellow at dusk.
lit = ((dusk[..., 0] - r > .22) & (dusk[..., 0] - dusk[..., 2] > .2) & (r < .55) & (rows > .5)).astype(np.float32)
# Close the small gaps that window bars leave.
lit = Image.fromarray((lit * 255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))
lit = blur(np.asarray(lit, dtype=np.float32) / 255, 1.0)[..., None]
glow = blur(lit[..., 0], 26)[..., None]
light = day.mean(axis=2, keepdims=True)
speck = np.random.default_rng(1993)


def scene(name, gradient, tint, contrast, lamps, warm=0, stars=0, disc=None):
    back = np.broadcast_to(hexes(*gradient), day.shape).copy()
    y, x = np.mgrid[0:H, 0:W]
    if disc:
        cx, cy, radius, colour, halo = disc
        away = np.hypot(x - cx * W, y - cy * H)
        colour = np.array(colour)
        back += (colour - back) * (halo * np.exp(-(away / (radius * 5)) ** 2))[..., None]
        back += (colour - back) * np.clip(radius - away + .5, 0, 1)[..., None]
    for _ in range(stars):
        sx, sy = speck.integers(2, W - 2), int(speck.random() ** 1.5 * H * .46)
        back[sy:sy + 2, sx:sx + 2] += (1 - back[sy:sy + 2, sx:sx + 2]) * speck.uniform(.25, .9)
    # Take some colour out of the building and plants, then light them with the sky.
    ground = (light * .45 + day * .55) ** contrast * np.array(tint)
    if warm:  # low sun from the left
        ground *= 1 + warm * np.linspace(1, -.35, W)[None, :, None] * np.array([1, .55, .1])
    lamp = np.array([1, .77, .3])
    # The dusk view already shows the bars and curtains behind the glass.
    pane = np.clip(dusk ** 1.5 * np.array([1.12, 1.0, .8]), 0, 1)
    ground = ground * (1 - lit * lamps) + pane * lit * lamps
    ground += glow * lamp * .34 * lamps * (1 - lit)
    # Dither, so the sky shows no bands.
    out = back * sky + ground * (1 - sky) + speck.normal(0, .004, (H, W, 1))
    picture = Image.fromarray((np.clip(out, 0, 1) * 255).astype('uint8'))
    for width in WIDTHS:
        picture.resize((width, round(H * width / W)), Image.LANCZOS).save(FOLDER / f'nlp-{name}-{width}.webp', quality=82, method=6)


scene('dawn', [(0, '#3f5f9e'), (.2, '#8b8fc4'), (.36, '#e7a9b4'), (.48, '#ffcf9f'), (.75, '#ffe9bf'), (1, '#ffe9bf')],
      (.98, .86, .84), 1.12, 0, warm=.10, disc=(.045, .60, 46, (1, .95, .78), .8))
scene('sunset', [(0, '#3a2a63'), (.18, '#8a3d74'), (.33, '#e2604f'), (.47, '#f89a3c'), (.75, '#ffd07a'), (1, '#ffd07a')],
      (.93, .70, .60), 1.25, .9, warm=.16, disc=(.955, .60, 50, (1, .93, .66), .85))
scene('night', [(0, '#020f0d'), (.25, '#06261f'), (.48, '#0d4439'), (.75, '#1a5f4e'), (1, '#1a5f4e')],
      (.34, .43, .44), 1.2, 1, stars=240, disc=(.62, .27, 38, (.98, .97, .88), .32))
