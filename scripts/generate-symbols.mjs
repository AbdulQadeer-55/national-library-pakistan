// Draws the symbol of each region, and of the Library, that sails on the
// homepage river. Every drawing uses a 120 by 120 box and rests on y=112.
// Run: node scripts/generate-symbols.mjs
import { mkdirSync, writeFileSync } from 'node:fs'

const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`
const L = (d, c, w = 2, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
const E = (x, y, rx, ry, f, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${t}/>`
const turn = (degrees, art, x = 60, y = 60) => `<g transform="rotate(${degrees} ${x} ${y})">${art}</g>`
const ring = (n, r, x, y, draw) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return draw((x + Math.cos(a) * r).toFixed(1), (y + Math.sin(a) * r).toFixed(1), i) }).join('')
const gold = '#F7B21A', cream = '#FFF3DC', wood = '#8A4B22', dark = '#4A2412'

const symbols = {
  // One string over a gourd, with a tassel.
  sindh: turn(24,
    P('M56 8H64V84H56Z', wood) + P('M60 8H64V84H60Z', dark, 'opacity=".45"') +
    E(60, 90, 25, 22, '#D9792B') + P('M60 68A25 22 0 0 1 60 112Z', '#A84E17', 'opacity=".55"') + E(60, 88, 17, 14, cream) + ring(12, 13, 60, 88, (x, y) => C(x, y, 1.5, '#A81C33')) + C(60, 88, 3, dark) +
    L('M60 14V98', '#1B2360', 1.6) + P('M53 94H67V98H53Z', dark) + P('M64 14h13v5H64z', '#A81C33') + C(79, 16.5, 4.5, gold) + C(60, 7, 5, gold) +
    L('M56 30Q42 36 44 50', '#A81C33', 2.5) + P('M39 49H49L47 66H41Z', '#1B2360') + P('M39 49h10v4H39z', gold)),
  // A barrel drum on its side, laced, with its two sticks.
  punjab:
    L('M14 26L48 44', wood, 5) + L('M106 22Q92 44 76 42', dark, 5) +
    P('M22 58Q60 34 98 58V96Q60 120 22 96Z', '#F0614F') + P('M22 80Q60 98 98 80V96Q60 120 22 96Z', '#B73A2C', 'opacity=".6"') +
    [30, 44, 58, 72, 86].map((x, i) => L(`M${x - 5} ${53 - (i === 2 ? 6 : i % 2 ? 4 : 0)}L${x + 5} ${102 + (i === 2 ? 5 : i % 2 ? 3 : 0)}L${x + 12} ${53 - (i === 2 ? 5 : i % 2 ? 4 : 0)}`, cream, 2)).join('') +
    P('M34 74h52v10H34z', gold) + Array.from({ length: 5 }, (_, i) => P(`M${36 + i * 10} 79l4-4 4 4-4 4z`, i % 2 ? '#C9187F' : '#0B8A4A')).join('') +
    E(22, 77, 9, 21, cream) + E(22, 77, 5, 13, '#E8C48E') + E(98, 77, 9, 21, cream) + E(98, 77, 5, 13, '#C98F55') +
    ['#C9187F', gold, '#12B5C0'].map((c, i) => L(`M${54 + i * 6} 108v6`, c, 4)).join(''),
  // Bowed upright: a pierced body, side pegs, and its bow.
  balochistan:
    turn(-8,
      P('M54 6H66L68 46H52Z', wood) + P('M60 6H66L68 46H60Z', dark, 'opacity=".4"') + C(60, 6, 6, '#F2791F') +
      [14, 24, 34].map((y) => L(`M48 ${y}H72`, gold, 4)).join('') +
      P('M44 46Q60 38 76 46Q82 58 70 66Q86 82 74 102Q60 114 46 102Q34 82 50 66Q38 58 44 46Z', '#B9541A') + P('M60 42Q72 42 76 46Q82 58 70 66Q86 82 74 102Q68 108 60 109Z', '#7A2B0C', 'opacity=".5"') +
      P('M46 74Q60 66 74 74Q80 88 70 98Q60 104 50 98Q40 88 46 74Z', cream) + P('M50 50h7v10h-7zM63 50h7v10h-7z', dark) +
      [56, 60, 64].map((x) => L(`M${x} 12V96`, '#fff', 1.2)).join('') + P('M50 90h20v4H50z', dark) + ring(7, 5, 60, 80, (x, y) => C(x, y, 1.1, '#F2791F')), 52, 60) +
    L('M96 20Q116 62 92 104', dark, 4) + L('M96 20L92 104', cream, 2.4) + P('M88 100l10 2-4 10z', '#F2791F'),
  // A deep waisted body, a short neck and many pegs, inlaid with pearl.
  'khyber-pakhtunkhwa': turn(38,
    P('M52 14H68V56H52Z', wood) + P('M60 14H68V56H60Z', dark, 'opacity=".4"') + P('M50 2H70L74 18H46Z', '#BE1577') + C(60, 9, 3, gold) +
    [6, 14, 24].map((y) => L(`M42 ${y + 2}H48M72 ${y + 2}H78`, gold, 4)).join('') +
    P('M50 52Q34 56 42 70Q24 78 30 98Q42 116 60 115Q78 116 90 98Q96 78 78 70Q86 56 70 52Z', '#A3562A') + P('M60 52H70Q86 56 78 70Q96 78 90 98Q78 116 60 115Z', '#6B3014', 'opacity=".5"') +
    E(60, 90, 23, 18, cream) + ring(16, 27, 60, 88, (x, y, i) => (i > 9 && i < 15 ? '' : C(x, y, 1.9, '#fff'))) +
    [54, 58, 62, 66].map((x) => L(`M${x} 10V98`, '#fff', 1.1)).join('') + P('M48 94h24v4H48z', dark) + P('M54 60l6-6 6 6-6 6z', '#12B5C0')),
  // The reed pipe above a pair of kettledrums.
  'gilgit-baltistan':
    turn(-62, P('M56 -2H64L66 58L78 78H42L54 58Z', wood) + P('M60 -2H64L66 58L78 78H60Z', dark, 'opacity=".45"') + P('M42 78h36v5H42z', gold) + P('M54 8h12v5H54zM53 50h14v5H53z', gold) + [18, 26, 34, 42].map((y) => C(60, y, 2.2, '#1B0D05')).join('') + P('M57 -12h6v11h-6z', cream), 60, 32) +
    [34, 86].map((x, i) => P(`M${x - 25} 76H${x + 25}Q${x + 22} 112 ${x} 113Q${x - 22} 112 ${x - 25} 76Z`, i ? '#3B7FC4' : '#5A3FAE') + P(`M${x} 76H${x + 25}Q${x + 22} 112 ${x} 113Z`, '#1B1147', 'opacity=".35"') +
      L(`M${x - 23} 80L${x - 13} 104L${x - 4} 80L${x + 4} 106L${x + 13} 80L${x + 20} 98`, cream, 1.8) + E(x, 76, 25, 8.5, cream) + E(x, 76, 14, 4.500, '#E6CFA2')).join('') +
    L('M100 50L84 74', wood, 4) + C(83.5, 74.500, 4, gold),
  // A bamboo flute laid across a chinar leaf in its autumn red.
  'azad-jammu-kashmir':
    P('M60 112L58 92Q44 100 34 95L38 86Q20 86 12 72L24 69Q10 56 14 40L27 45Q28 28 40 20L46 34Q50 18 60 8Q70 18 74 34L80 20Q92 28 93 45L106 40Q110 56 96 69L108 72Q100 86 82 86L86 95Q76 100 62 92Z', '#D8452E') +
    P('M60 8Q70 18 74 34L80 20Q92 28 93 45L106 40Q110 56 96 69L108 72Q100 86 82 86L86 95Q76 100 62 92L60 112Z', '#9C2436', 'opacity=".5"') +
    L('M60 96V24M60 74L30 48M60 74L90 48M60 84L30 76M60 84L90 76', '#F7C08A', 2) +
    turn(-24, P('M4 58H116V69H4Z', '#E0B45C') + P('M4 64H116V69H4Z', '#A97526', 'opacity=".6"') + [14, 34, 92, 108].map((x) => P(`M${x} 57h4v13h-4z`, '#7C2452')).join('') + [26, 48, 56, 64, 74, 82].map((x) => C(x, 62, 2.6, dark)).join('')) + L('M108 40Q118 52 110 64', '#7C2452', 2.500) + C(110, 66, 4, gold),
  // The Pakistan Monument: four large petals and three smaller ones.
  islamabad:
    E(60, 106, 52, 7, '#8FA9D8') + P('M12 98H108V106H12Z', '#DCE6FB') +
    ['#C9824E', '#E3A36B', '#A8623A', '#BE7A4A'].map((colour, i) => {
      const petal = i % 2 ? P('M40 98Q24 72 30 20Q62 42 60 98Z', colour) : P('M28 98Q6 72 8 46Q46 62 48 98Z', colour)
      return i < 2 ? petal : `<g transform="translate(120 0) scale(-1 1)">${petal}</g>`
    }).join('') +
    P('M50 98Q44 72 48 52Q58 66 60 98ZM70 98Q76 72 72 52Q62 66 60 98Z', '#8C4C2B') + P('M54 98Q53 78 60 62Q67 78 66 98Z', '#F2C08F') +
    P('M60 40l2.200 4.600 5 .7-3.600 3.500.8 5-4.400-2.300-4.400 2.300.8-5-3.600-3.500 5-.7z', gold),
  // An open book with a reed pen.
  library:
    P('M8 46Q36 34 60 48Q84 34 112 46V104Q84 92 60 106Q36 92 8 104Z', '#0B5D3B') + P('M13 42Q38 30 60 45V99Q38 86 13 96Z', '#FFFDF6') + P('M107 42Q82 30 60 45V99Q82 86 107 96Z', '#EFE6CE') +
    [54, 63, 72, 81].map((y, i) => L(`M22 ${y - 1}Q38 ${y - 7} 52 ${y + 1}`, i ? '#A9B7A6' : '#C9187F', 2.200) + (i < 2 ? '' : L(`M68 ${y + 1}Q82 ${y - 7} 98 ${y - 1}`, '#A9B7A6', 2.200))).join('') +
    turn(38, P('M76 -4H85V62L80.500 76L76 62Z', '#C98842') + P('M80.500 -4H85V62L80.500 76Z', '#7A4418', 'opacity=".6"') + P('M76 62H85L80.500 76Z', dark) + P('M75 6h11v5H75z', gold), 80, 40) + L('M70 66q8 4 14-2t12 0', '#0B2219', 2.600),
}
const out = new URL('../frontend/public/images/symbols/', import.meta.url)
mkdirSync(out, { recursive: true })
for (const [name, art] of Object.entries(symbols))
  writeFileSync(new URL(`${name}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${art}</svg>\n`)
