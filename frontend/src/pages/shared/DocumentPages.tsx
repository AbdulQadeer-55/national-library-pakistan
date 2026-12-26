import { useEffect, useState } from 'react'
import { FileText, Download, ExternalLink, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import LibraryPhoto from '@/components/media/LibraryPhoto'
const base = import.meta.env.BASE_URL + 'documents/'
const manuscript = base + 'manuscripts/complete-manuscripts-list.pdf'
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
function DocumentCard({
  title,
  detail,
  url,
}: {
  title: string
  detail: string
  url: string
}) {
  return (
    <article className="nlp-doc-card">
      <div className="nlp-doc-icon">
        <FileText size={34} aria-hidden="true" />
      </div>
      <div>
        <p className="heritage-kicker">OFFICIAL DOCUMENT · PDF</p>
        <h3>{title}</h3>
        <p>{detail}</p>
        <div className="nlp-doc-actions">
          <a
            className="primary-button"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read PDF <ExternalLink size={17} />
          </a>
          <a className="nlp-doc-download" href={url} download>
            Download <Download size={18} />
          </a>
        </div>
      </div>
    </article>
  )
}
export function ManuscriptsDocumentPage() {
  const [preview, setPreview] = useState(false)
  return (
    <>
      <p className="service-intro">
        Explore the written heritage preserved by the National Library of
        Pakistan. The published Resources page records approximately 580
        manuscripts.
      </p>
      <LibraryPhoto
        path="manuscripts/safavid-frontispiece.webp"
        alt="Illuminated Safavid manuscript, decorative opening pages"
        width={2560}
        height={1873}
        contain
      />
      <h2>Complete manuscript catalogue</h2>
      <p>
        Consult the official 57-page catalogue, which includes manuscript
        titles, authors or scribes, dates, page counts and remarks. The original
        Urdu-script document is preserved without alteration.
      </p>
      <DocumentCard
        title="Complete Manuscripts List"
        detail="57 pages · Official catalogue · PDF"
        url={manuscript}
      />
      <button
        type="button"
        className="nlp-doc-download"
        aria-expanded={preview}
        onClick={() => setPreview(!preview)}
      >
        {preview ? 'Close preview' : 'Preview catalogue on this page'}{' '}
        <BookOpen size={18} />
      </button>
      {preview && (
        <iframe
          className="nlp-pdf-frame"
          title="Complete Manuscripts List PDF"
          src={manuscript}
        />
      )}
      <h2>Manuscript traditions</h2>
      <p>
        Historical artwork below illustrates the manuscript tradition. It is not
        identified as part of NLP holdings.
      </p>
      <LibraryPhoto
        path="manuscripts/shahnameh-folio.webp"
        alt="Illustrated historical Shahnameh folio"
        width={1360}
        height={1800}
        contain
      />
      <p>
        <Link to="/administration/rare-books" className="heritage-inline">
          Rare Books, Manuscripts & Non-books Section
        </Link>
      </p>
    </>
  )
}
export function LibraryRatesDocumentPage() {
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
      <p className="service-intro">
        Quarterly conversion and discount schedules for the purchase of books,
        journals and other library materials by libraries and institutions in
        Pakistan.
      </p>
      <div className="nlp-rate-status" role="status">
        {loading
          ? 'Loading official notices…'
          : error
            ? 'The notice directory is temporarily unavailable.'
            : current
              ? `Applicable quarter: ${current.title}`
              : 'No published notice covers the current date. Consult the Library Rates Committee for an updated schedule.'}
      </div>
      {active && (
        <>
          <h2>Published quarterly notices</h2>
          <label className="nlp-rate-label" htmlFor="rate-quarter">
            Choose a published quarter
          </label>
          <select
            id="rate-quarter"
            className="nlp-rate-select"
            value={active.id}
            onChange={(e) => {
              setSelected(e.target.value)
              setPreview(false)
            }}
          >
            {notices.map((n) => (
              <option key={n.id} value={n.id}>
                {n.title}{' '}
                {n.id === current?.id
                  ? '(applicable)'
                  : n.end < date
                    ? '(archive)'
                    : '(scheduled)'}
              </option>
            ))}
          </select>
          <DocumentCard
            title={`Library rates: ${active.title}`}
            detail={`Issued ${active.issued} · Ref. ${active.reference} · ${active.start} to ${active.end}`}
            url={base + 'library-rates/' + active.file}
          />
          <button
            type="button"
            className="nlp-doc-download"
            aria-expanded={preview}
            onClick={() => setPreview(!preview)}
          >
            {preview ? 'Close preview' : 'Preview signed notice'}{' '}
            <BookOpen size={18} />
          </button>
          {preview && (
            <iframe
              className="nlp-pdf-frame"
              title="Official library rates notice"
              src={base + 'library-rates/' + active.file}
            />
          )}
        </>
      )}
      {active?.id === '2026-q4' && (
        <>
          <h2>Imported publications</h2>
          <p>
            Amounts in Pakistani rupees per unit of foreign currency,
            transcribed from pages 1–2 of the notice dated 24 November 2026.
            These are procurement conversion rates, not live exchange rates.
          </p>
          <div
            className="service-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Quarterly imported publication rates"
          >
            <table className="nlp-rates-table">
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
          <h2>Discounts and procurement conditions</h2>
          <p>
            Imported general books: uniform 10% discount. Other imported
            categories: no discount. Pakistani general books: 15%; fiction
            including drama: 20%. Local textbook-board and government
            publications, non-profit special publications and the Holy Quran
            (text only): no discount. For ten or more copies, further discounts
            may be negotiated where applicable.
          </p>
          <p>
            Special library and audio-visual materials follow category A(iii),
            subject to supplier discounts and actual taxes or duties. The
            original signed notice governs all conditions, including pricing,
            supply and payment.
          </p>
        </>
      )}
      <h2>Previous and scheduled notices</h2>
      <div className="service-documents">
        {notices.map((n) => (
          <article key={n.id}>
            <FileText size={24} />
            <div>
              <h3>{n.title}</h3>
              <p>
                {n.start} — {n.end}
              </p>
            </div>
            <a
              href={base + 'library-rates/' + n.file}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF <ExternalLink size={16} />
            </a>
          </article>
        ))}
      </div>
      <p className="service-note">
        The signed notice is authoritative. New quarters are published only
        after approval; the previous notice remains accessible in the archive.
      </p>
    </>
  )
}
