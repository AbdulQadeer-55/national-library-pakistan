/** The Library's front on Constitution Avenue, drawn line by line for the end
    of every page. Windows brighten and books rise when it is pointed at. */
const pairs = [[188, 244], [443, 505], [541, 608], [825, 895], [921, 991], [1213, 1286], [1317, 1388], [1613, 1684]] as const
const top = (x: number) => 548 - 183 * Math.sqrt(Math.max(0, 1 - ((x - 894) / 584) ** 2))
const books = Array.from({ length: 41 }, (_, i) => 336 + i * 27.3)

export default function LibraryFacade() {
  return (
    <svg className="facade" viewBox="0 40 1800 556" aria-hidden="true" focusable="false">
      <g className="facade-stars">
        {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 397) % 1800} cy={44 + ((i * 53) % 190)} r={1 + (i % 3) * 0.6} style={{ animationDelay: `${(i % 9) * 0.5}s` }} />)}
      </g>
      <path className="facade-tree" d="M-20 556V430c20-60 60-70 90-40 40-10 60 40 40 76 20 30 0 70-20 90zM1830 556V430c-20-60-60-70-90-40-40-10-60 40-40 76-20 30 0 70 20 90z" />
      <g className="facade-books">
        {books.map((x, i) => {
          const y = top(x + 11) + 16 + ((i * 7) % 5) * 9
          return y < 520 ? <rect key={x} x={x} y={y} width="22" height={550 - y} data-tone={i % 5} style={{ transitionDelay: `${Math.abs(i - 20) * 14}ms` }} /> : null
        })}
      </g>
      <path className="facade-wall" fillRule="evenodd" d={`M130 168H1716V548H1478A584 183 0 0 0 310 548H130Z ${pairs.map(([a, b]) => `M${a - 6} 235H${b - 10}V305H${a - 6}Z`).join(' ')}`} />
      <path className="facade-wall" fillRule="evenodd" d={`M152 70H1724V168H152Z ${pairs.map(([a, b]) => `M${a} 114H${b}V166H${a}Z`).join(' ')}`} />
      <g className="facade-glass">
        {pairs.map(([a, b], i) => (
          <g key={a} style={{ animationDelay: `${(i * 3) % 7}s` }}>
            <path d={`M${a} 114H${b}V166H${a}Z`} /><path d={`M${a - 6} 235H${b - 10}V305H${a - 6}Z`} />
          </g>
        ))}
      </g>
      <path className="facade-canopy" d={`M22 176H1784V206H22Z ${pairs.map(([a, b]) => { const c = (a + b) / 2; return `M${c - 60} 164H${c + 60}V206H${c + 42}A42 34 0 0 0 ${c - 42} 206H${c - 60}Z` }).join(' ')}`} />
      <path className="facade-scallop" d={pairs.map(([a, b]) => { const c = (a + b) / 2; return `M${c - 42} 206A42 34 0 0 1 ${c + 42} 206Z` }).join(' ')} />
      <path className="facade-line" d={`M310 548A584 183 0 0 1 1478 548M22 206H1784M130 206V548M1716 206V548${pairs.map(([a, b]) => `M${(a + b) / 2 - 3} 114V166M${(a + b) / 2 - 8} 235V305`).join(' ')}`} />
      <text className="facade-name" x="930" y="338" textAnchor="middle">NATIONAL LIBRARY OF PAKISTAN</text>
      <path className="facade-ground" d="M0 548H1800V600H0Z" />
      <path className="facade-line" d="M210 556H1638M190 565H1658M170 574H1678" />
    </svg>
  )
}
