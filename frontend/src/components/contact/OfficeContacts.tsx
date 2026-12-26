import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { SearchField } from '@/components/ui/Kit'
import { officeContacts, pageOfficeIds } from '@/data/officeContacts'
import type { OfficeContact } from '@/data/officeContacts'

function Office({ office, showPage = false }: { office: OfficeContact; showPage?: boolean }) {
  return (
    <article className="office">
      <h3>{showPage && office.path ? <Link to={office.path}>{office.title} <ArrowRight size={17} aria-hidden="true" /></Link> : office.title}</h3>
      {office.email && (
        <a href={'mailto:' + encodeURIComponent(office.email).replace(/%40/g, '@')}><Mail size={16} aria-hidden="true" /> {office.email}</a>
      )}
      {office.phone && <a href={'tel:+9251' + office.phone}><Phone size={16} aria-hidden="true" /> +92 51 {office.phone}</a>}
      {!office.email && !office.phone && <p className="small">Reach this office through the main switchboard.</p>}
    </article>
  )
}

/** The offices responsible for the page being read. */
export function OfficeContacts({ path }: { path: string }) {
  const offices = (pageOfficeIds[path] ?? []).flatMap((id) => officeContacts.filter((office) => office.id === id))
  if (!offices.length) return null
  return (
    <section className="offices" aria-label="Relevant office contacts">
      {offices.map((office) => <Office key={office.id} office={office} />)}
      <Link className="text-link" to="/contact">Every office <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>
  )
}

export function OfficeDirectory() {
  const [query, setQuery] = useState('')
  const wanted = query.trim().toLowerCase()
  const list = officeContacts.filter((office) =>
    [office.title, office.email, office.phone].join(' ').toLowerCase().includes(wanted),
  )
  return (
    <div className="office-directory">
      <SearchField id="office-query" label="Search offices" value={query} onChange={setQuery} placeholder="e.g. ISBN, accounts, programmer" />
      <p role="status" className="small">{list.length} {list.length === 1 ? 'office' : 'offices'}</p>
      <div className="offices">{list.map((office) => <Office key={office.id} office={office} showPage />)}</div>
      {!list.length && <p>No offices match your search.</p>}
    </div>
  )
}
