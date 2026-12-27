import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { symbols, symbolUrl } from '@/data/symbols'
import type { RegionSymbol } from '@/data/symbols'

const wave = (y: number, height: number) => `M0 ${y}` + `q30 ${-height} 60 0t60 0`.repeat(24) + 'V200H0Z'
const symbolImage = (slug: string) => <img src={symbolUrl(slug)} alt="" width={120} height={120} draggable={false} />

/** A river boat in the colours of its region, carrying its symbol. */
function Boat({ symbol }: { symbol: RegionSymbol }) {
  return (
    <span className="boat" aria-hidden="true">
      {symbolImage(symbol.landmark.slug)}
      <svg viewBox="0 0 200 64">
        <path d="M6 8Q20 54 56 58H142Q184 52 196 0Q160 22 100 22Q40 22 6 8Z" fill="#7b4322" />
        <path d="M6 8Q40 22 100 22Q160 22 196 0L192 14Q158 35 100 35Q40 35 11 22Z" className="boat-sash" />
        <path d="M24 42Q100 58 178 38" fill="none" stroke="#f7b21a" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
        <circle cx="188" cy="-2" r="7" className="boat-lamp" />
      </svg>
    </span>
  )
}

function Story({ index, turn, close }: { index: number; turn: (index: number) => void; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = dialog.current
    if (node && !node.open) node.showModal()
  }, [])
  const { landmark, name, urdu, story, more } = symbols[index]
  const region = landmark.slug === 'library' ? 'National Library of Pakistan' : landmark.name
  const step = (by: number) => turn((index + by + symbols.length) % symbols.length)
  return (
    <dialog
      ref={dialog}
      className="story-card"
      style={landmark.style}
      aria-labelledby="story-title"
      onClose={close}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      onKeyDown={(event) => { if (event.key === 'ArrowRight') step(1); else if (event.key === 'ArrowLeft') step(-1) }}
    >
      <div>
        <div className="story-picture" key={landmark.slug} aria-hidden="true">
          <i />
          {symbolImage(landmark.slug)}
          <svg viewBox="0 0 400 60" preserveAspectRatio="none"><path d={wave(16, 9)} /><path d={wave(34, 8)} /></svg>
        </div>
        <div className="story-words" aria-live="polite">
          <p>{region}</p>
          <h2 id="story-title">{name}</h2>
          <p lang="ur" dir="rtl">{urdu}</p>
          {story.map((line) => <p key={line}>{line}</p>)}
          <ul aria-label={landmark.slug === 'library' ? 'Also kept here' : `Also from ${region}`}>{more.map((item) => <li key={item}>{item}</li>)}</ul>
          <div>
            <Link to={landmark.path} className="button button-solid"><span>Explore <span className="sr-only">{region}</span></span><i aria-hidden="true"><ArrowRight size={18} /></i></Link>
            <button type="button" onClick={() => step(-1)} aria-label="Previous story"><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next story"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
        <button type="button" className="story-close" onClick={() => dialog.current?.close()} aria-label="Close story"><X size={22} aria-hidden="true" /></button>
      </div>
    </dialog>
  )
}

/** The Indus. Every region sends a boat down it, and each boat has a story to tell. */
export default function River({ near }: { near?: string }) {
  const [open, setOpen] = useState<number>()
  const fleet = useRef<HTMLDivElement>(null)
  const boats = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} aria-label={copy ? undefined : 'Symbols of Pakistan'}>
      {symbols.map((symbol, i) => (
        <li key={symbol.landmark.slug} data-near={near === symbol.landmark.slug} style={{ ...symbol.landmark.style, '--i': i } as CSSProperties}>
          <button type="button" tabIndex={copy ? -1 : undefined} aria-haspopup="dialog" onClick={() => setOpen(i)}>
            <Boat symbol={symbol} />
            <span>{symbol.name}</span>
          </button>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="river">
      <div className="river-water" aria-hidden="true">
        <i className="river-ghat" />
        <i className="river-glow" />
        <svg viewBox="0 0 2880 200" preserveAspectRatio="none"><path d={wave(46, 9)} /></svg>
        <svg viewBox="0 0 2880 200" preserveAspectRatio="none"><path d={wave(92, 11)} /></svg>
      </div>
      {/* Two identical fleets make the journey endless. Assistive technology meets one of them. */}
      <div className="fleet" ref={fleet} data-paused={open !== undefined} onBlur={() => { if (fleet.current) fleet.current.scrollLeft = 0 }}>
        <div>{boats(true)}{boats(false)}</div>
      </div>
      <div className="river-water is-front" aria-hidden="true">
        <svg viewBox="0 0 2880 200" preserveAspectRatio="none"><path d={wave(22, 12)} /></svg>
      </div>
      {open !== undefined && <Story index={open} turn={setOpen} close={() => setOpen(undefined)} />}
    </div>
  )
}
