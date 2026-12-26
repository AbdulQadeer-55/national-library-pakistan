/** The Library's front as a glowing line drawing, books standing in its arch. */
const pairs = [[188, 244], [443, 505], [541, 608], [825, 895], [921, 991], [1213, 1286], [1317, 1388], [1613, 1684]] as const
const top = (x: number) => 548 - 183 * Math.sqrt(Math.max(0, 1 - ((x - 894) / 584) ** 2))
const books = Array.from({ length: 21 }, (_, i) => 354 + i * 52)
const windows = pairs.map(([a, b]) => `M${a} 114H${b}V166H${a}ZM${a - 6} 235H${b - 10}V305H${a - 6}Z`).join('')
const scallops = pairs.map(([a, b]) => { const c = (a + b) / 2; return `M${c - 62} 206V160H${c + 62}V206M${c - 44} 206A44 36 0 0 1 ${c + 44} 206` }).join('')
const shelf = books.map((x, i) => { const y = top(x + 20) + 22 + ((i * 5) % 4) * 12; return y < 505 ? `M${x} 548V${y}H${x + 40}V548M${x} ${y + 18}H${x + 40}` : '' }).join('')

export default function LibraryNeon() {
  return (
    <svg className="neon" viewBox="0 40 1800 540" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="neon-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" /><stop offset=".3" stopColor="#f7b21a" /><stop offset=".62" stopColor="#f0703a" /><stop offset="1" stopColor="#4fc08a" />
        </linearGradient>
      </defs>
      <g className="neon-glow"><path d="M152 168V70H1724V168M22 176H1784V206H22ZM130 206V548M1716 206V548M310 548A584 183 0 0 1 1478 548" /></g>
      <g className="neon-lines">
        <path pathLength="1" d="M152 168V70H1724V168M22 176H1784V206H22ZM130 206V548M1716 206V548M60 548H1744" />
        <path pathLength="1" d="M310 548A584 183 0 0 1 1478 548M286 548A608 207 0 0 1 1502 548" />
        <path pathLength="1" d={windows} /><path pathLength="1" d={scallops} /><path pathLength="1" d={shelf} />
      </g>
    </svg>
  )
}
