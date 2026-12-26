import { useEffect, useState } from 'react'
import { ArrowUpRight, BookOpen, Download } from 'lucide-react'
import { Band, Notice, PageHead } from '@/components/ui/Kit'

const base = import.meta.env.BASE_URL + 'documents/'
type RateNotice = {
  id: string
  title: string
  start: string
  end: string
  issued: string
  reference: string
  file: string
}
const rows = [
  ['U.S. Dollar', 277.51, 313.59, 319.14, 327.46, 327.46],
  ['British Pound Sterling', 375.21, 423.99, 431.49, 442.75, 442.75],
  ['Australian Dollar', 198.84, 224.69, 228.67, 234.63, 234.63],
  ['Swedish Krona', 28.82, 32.57, 33.14, 34, 34],
  ['Swiss Franc', 341.66, 386.07, 392.91, 403.15, 403.15],
  ['Indian Rupee', 2.91, 3.29, 3.35, 3.43, 3.43],
  ['Saudi Riyal', 73.87, 83.47, 84.95, 87.16, 87.16],
  ['Singapore Dollar', 218.4, 246.79, 251.16, 257.71, 257.71],
  ['Euro', 321.82, 363.65, 370.09, 379.75, 379.75],
] as const

export default function RatesPage() {
  const [notices, setNotices] = useState<RateNotice[]>([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState('')
  const [preview, setPreview] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch(base + 'library-rates/index.json', {
      cache: 'no-cache',
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok) throw Error('Manifest unavailable')
        return r.json()
      })
      .then((data: RateNotice[]) => {
        if (!Array.isArray(data)) throw Error('Invalid manifest')
        const valid = data
          .filter(
            (n) => /^\d{4}-q[1-4]$/.test(n.id) && n.file === n.id + '.pdf',
          )
          .sort((a, b) => b.start.localeCompare(a.start))
        setNotices(valid)
        setLoading(false)
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError(true)
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const date = ['year', 'month', 'day']
    .map((t) => today.find((p) => p.type === t)?.value)
    .join('-')
  const current = notices.find((n) => n.start <= date && n.end >= date)
  const active = notices.find((n) => n.id === selected) || current || notices[0]
  return (
    <>
      <PageHead
        title="Library rates"
        lead="Quarterly conversion and discount schedules for libraries and institutions buying books, journals and other materials in Pakistan."
      />
      <Band className="rates">
        <p className="rate-status" role="status" data-current={Boolean(current)}>
          {loading
            ? 'Loading official notices…'
            : error
              ? 'The notice directory is temporarily unavailable.'
              : current
                ? `Applicable quarter: ${current.title}`
                : 'No published notice covers today’s date. Please ask the Library Rates Committee for the updated schedule.'}
        </p>
        {active && (
          <article className="document">
            <div className="field">
              <label htmlFor="rate-quarter">Quarter</label>
              <select id="rate-quarter" value={active.id} onChange={(event) => { setSelected(event.target.value); setPreview(false) }}>
                {notices.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.title} {n.id === current?.id ? '(applicable)' : n.end < date ? '(archive)' : '(scheduled)'}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <h2>{active.title}</h2>
              <p>Issued {active.issued}, reference {active.reference}. Valid {active.start} to {active.end}.</p>
              <div className="actions">
                <a className="button button-solid" href={base + 'library-rates/' + active.file} target="_blank" rel="noopener noreferrer"><span>Read the signed notice</span><i aria-hidden="true"><ArrowUpRight size={18} /></i></a>
                <a className="button button-quiet" href={base + 'library-rates/' + active.file} download><span>Download</span><i aria-hidden="true"><Download size={18} /></i></a>
                <button type="button" className="button button-quiet" aria-expanded={preview} onClick={() => setPreview(!preview)}><span>{preview ? 'Close preview' : 'Preview here'}</span><i aria-hidden="true"><BookOpen size={18} /></i></button>
              </div>
            </div>
          </article>
        )}
        {active && preview && <iframe className="pdf" title="Official library rates notice" src={base + 'library-rates/' + active.file} />}
      </Band>
      {active?.id === '2026-q4' && (
        <Band title="Imported publications" tone="mist" intro="Pakistani rupees for one unit of foreign currency, from the notice dated 24 November 2026. These are procurement rates, not live exchange rates.">
          <div
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label="Quarterly imported publication rates"
          >
            <table>
              <caption>October–December 2026</caption>
              <thead>
                <tr>
                  {[
                    'Currency',
                    'Bank selling average',
                    'General books (13%)',
                    'Current journals (15%)',
                    'Learned bodies (18%)',
                    'Back volumes (18%)',
                  ].map((x) => (
                    <th key={x} scope="col">
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([name, ...values]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {values.map((v, i) => (
                      <td key={i}>{v.toFixed(2)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="columns">
            <section>
              <h3>Discounts</h3>
              <ul className="plain-list">
                <li>Imported general books: a uniform 10%. Other imported categories: none.</li>
                <li>Pakistani general books: 15%. Fiction, including drama: 20%.</li>
                <li>Textbook-board and government publications, non-profit special publications and the Holy Quran (text only): none.</li>
                <li>For ten or more copies, further discounts may be negotiated where applicable.</li>
              </ul>
            </section>
            <section>
              <h3>Other materials</h3>
              <p>Special library and audio-visual materials follow category A(iii), subject to supplier discounts and actual taxes or duties.</p>
              <Notice>The signed notice is authoritative on pricing, supply and payment.</Notice>
            </section>
          </div>
        </Band>
      )}
    </>
  )
}
