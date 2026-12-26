import { useId } from 'react'

// Interlaced rosette on an eight-fold khatam, the star at the centre of much
// of Pakistan's tile, wood and stone work. Drawn for this website.
const C = 300
const at = (radius: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180
  return [C + radius * Math.cos(a), C + radius * Math.sin(a)] as const
}
const path = (points: (readonly [number, number])[]) =>
  'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z'
const square = (radius: number, turn: number) =>
  path([0, 90, 180, 270].map((d) => at(radius, d + turn)))
const loops = Array.from({ length: 8 }, (_, i) => at(138, i * 45 + 22.5))
const lines = [square(276, 0), square(276, 45), square(112, 0), square(112, 45)]

function Strokes({ width, stroke }: { width: number; stroke: string }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth={width} strokeLinejoin="round">
      {loops.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={128} />)}
      {lines.map((d) => <path key={d} d={d} />)}
    </g>
  )
}

export default function KhatamEmblem({ simple = false, className = '' }: { simple?: boolean; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  if (simple)
    return (
      <svg className={className} viewBox="0 0 600 600" aria-hidden="true" focusable="false">
        <g className="khatam-draw" fill="none" stroke="currentColor" strokeWidth="9">
          {loops.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={128} pathLength={1} />)}
          {lines.map((d) => <path key={d} d={d} pathLength={1} />)}
        </g>
      </svg>
    )
  return (
    <svg className={className} viewBox="-60 -60 720 720" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="60" y1="20" x2="560" y2="590">
          <stop offset="0" stopColor="#FFE07A" />
          <stop offset=".26" stopColor="#F7A91A" />
          <stop offset=".48" stopColor="#E9452F" />
          <stop offset=".66" stopColor="#C2286C" />
          <stop offset=".84" stopColor="#3566C8" />
          <stop offset="1" stopColor="#3CCBD8" />
        </linearGradient>
        <filter id={id + 'g'} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>
      <g className="khatam-glow" filter={`url(#${id}g)`}><Strokes width={20} stroke={`url(#${id})`} /></g>
      <g className="khatam-body">
        <Strokes width={20} stroke="#04150F" />
        <Strokes width={15} stroke={`url(#${id})`} />
        <g transform="translate(-2.5 -3)" opacity=".55"><Strokes width={1.8} stroke="#FFF3D2" /></g>
      </g>
    </svg>
  )
}
