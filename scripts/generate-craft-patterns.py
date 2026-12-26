#!/usr/bin/env python3
"""Draw the seven original regional pattern tiles used across the website.

They are new drawings inspired by craft traditions, not copies of any artefact.
Run from anywhere: python3 scripts/generate-craft-patterns.py
"""
import math
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[1] / 'frontend/public/images/patterns'
OUT.mkdir(parents=True, exist_ok=True)


def save(name, size, body, background):
    (OUT / f'{name}.svg').write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
        f'viewBox="0 0 {size} {size}"><rect width="{size}" height="{size}" fill="{background}"/>{body}</svg>\n')


def pt(cx, cy, r, deg):
    a = math.radians(deg)
    return cx + r * math.cos(a), cy + r * math.sin(a)


def poly(points, **attrs):
    extra = ' '.join(f'{k.replace("_", "-")}="{v}"' for k, v in attrs.items())
    return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in points)}" {extra}/>'


def star(cx, cy, outer, inner, n, turn=0):
    return [pt(cx, cy, outer if i % 2 == 0 else inner, turn + i * 180 / n) for i in range(n * 2)]


# Punjab: phulkari. Diamonds of floss, each quarter stitched in a new direction.
def phulkari():
    s, out = 120, []
    for cx, cy, colours in [(60, 60, ('#F6A21A', '#FFD27A')), (0, 0, ('#F0614F', '#FF9FB6')),
                            (120, 0, ('#F0614F', '#FF9FB6')), (0, 120, ('#F0614F', '#FF9FB6')),
                            (120, 120, ('#F0614F', '#FF9FB6'))]:
        for i in range(-13, 14):
            half = 52 - abs(i) * 4
            if half <= 0:
                continue
            a, b = colours if i < 0 else colours[::-1]
            x = cx + i * 4
            out.append(f'<path d="M{x} {cy - half}V{cy - 1}" stroke="{a}"/>')
            out.append(f'<path d="M{x} {cy + 1}V{cy + half}" stroke="{b}"/>')
        d = 15
        out.append(poly([(cx, cy - d), (cx + d, cy), (cx, cy + d), (cx - d, cy)], fill='#7A1238'))
        d = 7
        out.append(poly([(cx, cy - d), (cx + d, cy), (cx, cy + d), (cx - d, cy)], fill='#FFF3D6'))
    save('punjab', s, f'<g stroke-width="2.6" stroke-linecap="round">{"".join(out)}</g>', '#7A1238')


# Sindh: ajrak. Resist-dotted medallions on indigo with madder grounds.
def ajrak():
    s, out = 160, []

    def medallion(cx, cy):
        g = f'<circle cx="{cx}" cy="{cy}" r="55" fill="#A81C33" stroke="#F6E9DD" stroke-width="2.5"/>'
        for i in range(28):
            x, y = pt(cx, cy, 48, i * 360 / 28)
            g += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="1.9" fill="#F6E9DD"/>'
        g += poly(star(cx, cy, 42, 24, 8), fill='#1B2360', stroke='#F6E9DD', stroke_width=2)
        for i in range(8):
            x, y = pt(cx, cy, 30, i * 45)
            g += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.6" fill="#F6E9DD"/>'
        g += poly(star(cx, cy, 20, 9, 8, 22.5), fill='#F6E9DD')
        return g + f'<circle cx="{cx}" cy="{cy}" r="6" fill="#A81C33"/>'
    out.append(medallion(80, 80))
    for cx in (0, 160):
        for cy in (0, 160):
            out.append(medallion(cx, cy))
    for cx, cy in [(80, 0), (0, 80), (160, 80), (80, 160)]:
        out.append(poly(star(cx, cy, 21, 9, 4), fill='#F6E9DD'))
        out.append(poly(star(cx, cy, 12, 5, 4), fill='#A81C33'))
    save('sindh', s, ''.join(out), '#1B2360')


# Balochistan: doch needlework. Stepped triangles, zigzag seams and mirrors.
def doch():
    s, out = 120, []
    for y, colours in [(0, ('#F2791F', '#17100E')), (60, ('#FFE1C2', '#17100E'))]:
        for x in (0, 60):
            for step in range(5):
                w = 50 - step * 10
                out.append(f'<rect x="{x + 30 - w / 2}" y="{y + 44 - step * 7}" width="{w}" height="7" '
                           f'fill="{colours[step % 2]}"/>')
        zig = 'M0 %d' % (y + 57) + ''.join(f'l7.5 {-5 if i % 2 == 0 else 5}' for i in range(16))
        out.append(f'<path d="{zig}" fill="none" stroke="#F6E9DD" stroke-width="2.4"/>')
        for x in (0, 60, 120):
            out.append(f'<circle cx="{x}" cy="{y + 22}" r="8.5" fill="#17100E"/>'
                       f'<circle cx="{x}" cy="{y + 22}" r="5.6" fill="#EAF3FA"/>'
                       f'<path d="M{x - 3} {y + 23}l5 -4" stroke="#fff" stroke-width="1.6"/>')
    save('balochistan', s, ''.join(out), '#C2251C')


# Khyber Pakhtunkhwa: Peshawar truck art. Enamel rosettes in tape-striped frames.
def truck():
    s, out = 160, []

    def flower(cx, cy, r, petal, tip, heart):
        g = ''
        for i in range(8):
            x, y = pt(cx, cy, r * .62, i * 45)
            g += (f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{r * .38:.1f}" ry="{r * .24:.1f}" fill="{petal}" '
                  f'stroke="#FFFFFF" stroke-width="1.6" transform="rotate({i * 45} {x:.1f} {y:.1f})"/>')
            x, y = pt(cx, cy, r * .8, i * 45)
            g += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.6" fill="{tip}"/>'
        return g + (f'<circle cx="{cx}" cy="{cy}" r="{r * .27:.1f}" fill="{heart}" stroke="#FFFFFF" stroke-width="1.6"/>'
                    f'<circle cx="{cx}" cy="{cy}" r="{r * .11:.1f}" fill="#BE1577"/>')
    out.append('<path d="M80 0L160 80L80 160L0 80Z" fill="#BE1577" stroke="#FFD23F" stroke-width="5"/>'
               '<path d="M80 0L160 80L80 160L0 80Z" fill="none" stroke="#064C57" stroke-width="5" stroke-dasharray="7 7"/>')
    out.append(flower(80, 80, 44, '#12B5C0', '#FFD23F', '#FFD23F'))
    for cx in (0, 160):
        for cy in (0, 160):
            out.append(flower(cx, cy, 44, '#F25CA8', '#FFFFFF', '#FFD23F'))
    save('khyber-pakhtunkhwa', s, ''.join(out), '#0A7C88')


# Gilgit-Baltistan: cap embroidery. Counted cross-stitch in stepped diamonds.
def cap():
    n, u, out = 18, 8, []
    palette = ['#7FC4F5', '#FFFFFF', '#F39AC7', '#5A3FAE', '#7FC4F5', '#FFFFFF', '#5A3FAE', '#F39AC7', '#7FC4F5', '#5A3FAE']
    for ix in range(n):
        for iy in range(n):
            ring = abs(ix - (n - 1) / 2) + abs(iy - (n - 1) / 2)
            wrapped = min(ring, n - ring)
            colour = palette[int(wrapped) % len(palette)]
            x, y = ix * u, iy * u
            out.append(f'<path d="M{x + 1.4} {y + 1.4}l{u - 2.8} {u - 2.8}m0 {2.8 - u}l{2.8 - u} {u - 2.8}" stroke="{colour}"/>')
    save('gilgit-baltistan', n * u, f'<g stroke-width="2.5" stroke-linecap="round" fill="none">{"".join(out)}</g>', '#2B1B66')


# Azad Jammu & Kashmir: shawl work. Flowering boteh in alternating rows.
def boteh():
    s, out = 140, []

    def motif(cx, cy, flip, ground):
        body = ('M0 40C-30 38 -34 4 -14 -12C-2 -22 8 -30 4 -42C24 -34 32 -8 26 14C22 32 12 41 0 40Z')
        g = f'<g transform="translate({cx} {cy}) scale({flip * .76} .76)">'
        g += f'<path d="{body}" fill="{ground}" stroke="#FFF1E4" stroke-width="2.4"/>'
        g += f'<path d="{body}" transform="translate(0 6) scale(.68)" fill="none" stroke="#FFD27A" stroke-width="2.6"/>'
        for dx, dy, r in [(0, 14, 6), (-9, 6, 3.4), (10, 6, 3.4), (-7, 23, 3.4), (8, 23, 3.4), (4, -7, 3), (9, -18, 2.4)]:
            g += f'<circle cx="{dx}" cy="{dy}" r="{r}" fill="#FFF1E4"/>'
        return g + '<circle cx="0" cy="14" r="2.6" fill="#D13C6A"/></g>'
    out.append(motif(35, 36, 1, '#D13C6A'))
    out.append(motif(105, 106, -1, '#B98426'))
    for cx, cy in [(105, 36), (35, 106)]:
        for i in range(5):
            x, y = pt(cx, cy, 9, i * 72 - 90)
            out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.5" fill="#F3A6BF"/>')
        out.append(f'<circle cx="{cx}" cy="{cy}" r="4.4" fill="#FFD27A"/>')
        out.append(f'<path d="M{cx} {cy + 15}q-3 12 -13 15M{cx} {cy + 15}q3 12 13 15" fill="none" stroke="#E3B65E" stroke-width="2.4" stroke-linecap="round"/>')
    save('azad-jammu-kashmir', s, ''.join(out), '#4A1031')


# Islamabad: triangles from the folded planes of the Faisal Mosque.
def capital():
    s, out, tones = 120, [], ['#1648C4', '#FFFFFF', '#7FA3F2', '#0B2370', '#FFFFFF', '#1648C4', '#C9D8FB', '#1648C4']
    for ix in range(2):
        for iy in range(2):
            x, y, k = ix * 60, iy * 60, (ix + iy * 2) * 2
            out.append(poly([(x, y + 60), (x + 30, y), (x + 60, y + 60)], fill=tones[k % 8]))
            out.append(poly([(x + 30, y), (x + 30, y + 60), (x + 60, y + 60)], fill=tones[(k + 3) % 8], fill_opacity='.55'))
            out.append(poly([(x + 20, y + 60), (x + 30, y + 38), (x + 40, y + 60)], fill='#FFFFFF'))
    save('islamabad', s, ''.join(out), '#E9EFFD')


# The Library itself: its low arch and fins, repeated like a woven border.
def arches():
    s, out = 120, []
    for x, y in [(0, 0), (-60, 60), (60, 60)]:
        out.append(f'<path d="M{x + 6} {y + 56}a54 44 0 0 1 108 0z" fill="#0B5D3B"/>')
        for i, (dx, h) in enumerate([(18, 18), (32, 30), (46, 37), (60, 40), (74, 37), (88, 30), (102, 18)]):
            out.append(f'<rect x="{x + dx - 4}" y="{y + 56 - h}" width="8" height="{h}" fill="{["#F7B21A", "#FFFFFF"][i % 2]}"/>')
        out.append(f'<path d="M{x} {y + 57}h120" stroke="#F7B21A" stroke-width="3"/>')
    save('library', s, ''.join(out), '#06231A')


for draw in (phulkari, ajrak, doch, truck, cap, boteh, capital, arches):
    draw()
print('Wrote', *sorted(p.name for p in OUT.glob('*.svg')))
