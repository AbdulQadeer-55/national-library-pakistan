import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Download, Maximize2, Minus, Plus } from 'lucide-react'
import { Band, Button, Facts, PageHead } from '@/components/ui/Kit'
import { Credit } from '@/components/ui/Photo'
import { folios } from '@/data/folios'
import { OfficeContacts } from '@/components/contact/OfficeContacts'

const catalogue = import.meta.env.BASE_URL + 'documents/manuscripts/complete-manuscripts-list.pdf'
const levels = [1, 1.6, 2.5, 4] as const

function FolioViewer() {
  const [index, setIndex] = useState(0)
  const [level, setLevel] = useState(0)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [turn, setTurn] = useState<'next' | 'back'>('next')
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const folio = folios[index]
  const zoom = levels[level]
  const clamp = (x: number, y: number, scale: number) => {
    const box = stage.current?.getBoundingClientRect()
    if (!box) return { x: 0, y: 0 }
    const limitX = (box.width * (scale - 1)) / 2
    const limitY = (box.height * (scale - 1)) / 2
    return { x: Math.max(-limitX, Math.min(limitX, x)), y: Math.max(-limitY, Math.min(limitY, y)) }
  }
  function open(next: number) {
    setTurn(next < index ? 'back' : 'next')
    setIndex((next + folios.length) % folios.length)
    setLevel(0)
    setOffset({ x: 0, y: 0 })
  }
  function scale(next: number) {
    const bounded = Math.max(0, Math.min(levels.length - 1, next))
    setLevel(bounded)
    setOffset(({ x, y }) => clamp((x * levels[bounded]) / zoom, (y * levels[bounded]) / zoom, levels[bounded]))
  }
  function keys(event: KeyboardEvent<HTMLDivElement>) {
    const step = 70
    const move = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[event.key]
    if (event.key === '+' || event.key === '=') scale(level + 1)
    else if (event.key === '-') scale(level - 1)
    else if (move && level > 0) setOffset(({ x, y }) => clamp(x + move[0], y + move[1], zoom))
    else return
    event.preventDefault()
  }
  function down(event: PointerEvent<HTMLDivElement>) {
    if (!level) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY, left: offset.x, top: offset.y }
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const from = drag.current
    if (from) setOffset(clamp(from.left + event.clientX - from.x, from.top + event.clientY - from.y, zoom))
  }
  useEffect(() => {
    const again = () => setOffset((value) => clamp(value.x, value.y, zoom))
    window.addEventListener('resize', again)
    return () => window.removeEventListener('resize', again)
  }, [zoom])
  return (
    <section className="viewer" aria-label="Manuscript viewer">
      <div
        className="viewer-stage"
        ref={stage}
        role="group"
        tabIndex={0}
        aria-label={`${folio.title}. Use plus and minus to zoom, and the arrow keys to move.`}
        data-zoomed={level > 0}
        onKeyDown={keys}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={() => { drag.current = null }}
        onPointerCancel={() => { drag.current = null }}
        onDoubleClick={() => scale(level ? 0 : 2)}
      >
        <div className="viewer-leaf" key={folio.picture.id} data-turn={turn}>
          <img
            src={folio.picture.src}
            alt={folio.picture.alt}
            width={folio.picture.width}
            height={folio.picture.height}
            draggable={false}
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}
          />
        </div>
      </div>
      <div className="viewer-bar">
        <div className="viewer-tools" role="group" aria-label="Zoom">
          <button type="button" onClick={() => scale(level - 1)} disabled={level === 0} aria-label="Zoom out"><Minus size={20} aria-hidden="true" /></button>
          <output aria-label="Zoom level">{Math.round(zoom * 100)}%</output>
          <button type="button" onClick={() => scale(level + 1)} disabled={level === levels.length - 1} aria-label="Zoom in"><Plus size={20} aria-hidden="true" /></button>
          <button type="button" onClick={() => scale(0)} disabled={level === 0} aria-label="Show the whole page"><Maximize2 size={18} aria-hidden="true" /></button>
        </div>
        <div className="viewer-note" aria-live="polite">
          <h2>{folio.title}</h2>
          <p>{folio.note} <Credit picture={{ ...folio.picture, illustrative: false }} /></p>
        </div>
        <div className="viewer-tools" role="group" aria-label="Folios">
          <button type="button" onClick={() => open(index - 1)} aria-label="Previous folio"><ArrowLeft size={20} aria-hidden="true" /></button>
          <output>{index + 1} of {folios.length}</output>
          <button type="button" onClick={() => open(index + 1)} aria-label="Next folio"><ArrowRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <ul className="viewer-thumbs">
        {folios.map(({ picture, title }, i) => (
          <li key={picture.id}>
            <button type="button" aria-current={i === index ? 'true' : undefined} aria-label={`Open ${title}`} onClick={() => open(i)}>
              <img src={picture.thumb} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <p className="viewer-disclaimer">
        These public-domain folios show the tradition. They come from other collections and are not holdings of the National Library.
      </p>
    </section>
  )
}

export default function ManuscriptsPage() {
  const [preview, setPreview] = useState(false)
  return (
    <div className="manuscripts">
      <PageHead title="Written by hand" here="Manuscripts" lead="Ink, gold and patience. Look closely at the manuscript tradition, then open the catalogue of the works the Library holds.">
        <a className="button button-solid" href="#manuscript-catalogue" onClick={(event) => { event.preventDefault(); document.getElementById('manuscript-catalogue')?.scrollIntoView() }}>
          <span>Go to the catalogue</span><i aria-hidden="true"><BookOpen size={18} /></i>
        </a>
      </PageHead>
      <FolioViewer />
      <Band title="The complete manuscripts list" tab="Catalogue" id="manuscript-catalogue" intro="The official catalogue records titles, authors or scribes, dates, page counts and remarks in the original Urdu script.">
        <Facts items={[['Manuscripts in the collection', '580'], ['Pages in the catalogue', '57']]} />
        <div className="actions">
          <a className="button button-solid" href={catalogue} target="_blank" rel="noopener noreferrer"><span>Read the catalogue (PDF)</span><i aria-hidden="true"><ArrowRight size={18} /></i></a>
          <a className="button button-quiet" href={catalogue} download><span>Download</span><i aria-hidden="true"><Download size={18} /></i></a>
          <button type="button" className="button button-quiet" aria-expanded={preview} onClick={() => setPreview(!preview)}>
            <span>{preview ? 'Close preview' : 'Preview here'}</span><i aria-hidden="true"><BookOpen size={18} /></i>
          </button>
        </div>
        {preview && <iframe className="pdf" title="Complete Manuscripts List PDF" src={catalogue} />}
      </Band>
      <Band title="See one in person" look="split" tab="Visit" tone="gold" intro="Manuscripts and rare books are on the first floor. Contact the Library before you travel to ask what can be shown.">
        <div className="actions"><Button to="/administration/rare-books">Rare books and manuscripts section</Button></div>
        <OfficeContacts path="/manuscripts" />
      </Band>
    </div>
  )
}
