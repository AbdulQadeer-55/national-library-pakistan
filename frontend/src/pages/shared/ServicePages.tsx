import LibraryPhoto from '@/components/media/LibraryPhoto'
import AnimatedNumber from '@/motion/AnimatedNumber'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ExternalLink,
  Search,
  FileText,
  Phone,
  BookOpen,
} from 'lucide-react'
import { resources } from '@/data/library'
import '@/styles/service-pages.css'
import { OfficeDirectory } from '@/components/contact/OfficeContacts'

const official = 'https://nlp.gov.pk/'
const years = [
  '1947–1961',
  '1963–1964',
  '1969',
  ...Array.from({ length: 52 }, (_, i) => String(1972 + i)),
].reverse()
const membership = 'downloads/Membership_form_of_NLP.pdf'

function OfficialLink({ path, children }: { path: string; children: string }) {
  return (
    <a
      className="primary-button"
      href={official + path}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ExternalLink size={17} />
    </a>
  )
}
function RouteLink({ to, children }: { to: string; children: string }) {
  return (
    <Link className="service-link" to={to}>
      {children}
      <ArrowRight size={18} />
    </Link>
  )
}
function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (s: string) => void
  placeholder: string
}) {
  return (
    <div className="service-filter">
      <label htmlFor={id}>{label}</label>
      <div className="service-search">
        <Search size={20} aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}
function Intro({ children }: { children: string }) {
  return <p className="service-intro">{children}</p>
}
function Steps({ items }: { items: readonly string[] }) {
  return (
    <ol className="service-steps">
      {items.map((item, i) => (
        <li key={item}>
          <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>{item}</div>
        </li>
      ))}
    </ol>
  )
}
function Stats({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="service-stats">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <AnimatedNumber value={value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
function Note({ children }: { children: string }) {
  return <p className="service-note">{children}</p>
}
export function CollectionsPage() {
  const [query, setQuery] = useState('')
  const rows = resources.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <Intro>
        Explore the published, scholarly and historical heritage held by the
        National Library of Pakistan.
      </Intro>
      <LibraryPhoto
        path="collections/collection-shelves.webp"
        alt="Rows of books on library shelves"
      />
      <Stats
        items={[
          ['Total collections', '500,000'],
          ['Rare books', '10,000'],
          ['Manuscripts', '580'],
          ['Ph.D. theses', '6,000'],
        ]}
      />
      <h2>Explore the collection</h2>
      <div className="service-link-grid">
        <RouteLink to="/catalogue">Search the catalogue</RouteLink>
        <RouteLink to="/manuscripts">Manuscripts</RouteLink>
        <RouteLink to="/bibliography">National bibliography</RouteLink>
        <RouteLink to="/new-arrivals">New arrivals</RouteLink>
      </div>
      <div className="nlp-photo-grid">
        <LibraryPhoto
          path="collections/rare-books-detail.webp"
          alt="Antique book bindings"
        />
        <LibraryPhoto
          path="collections/antique-display.webp"
          alt="Ornate historical book display"
        />
      </div>
      <h2>Collection statistics</h2>
      <SearchField
        id="collection-filter"
        label="Filter collection statistics"
        value={query}
        onChange={setQuery}
        placeholder="e.g. manuscripts"
      />
      <div role="status" className="service-count">
        {rows.length} categories
      </div>
      <div
        className="service-table-wrap"
        role="region"
        aria-label="Collection statistics"
        tabIndex={0}
      >
        <table>
          <caption className="sr-only">Published collection statistics</caption>
          <thead>
            <tr>
              <th scope="col">Description</th>
              <th scope="col">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, value]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>No matching collection categories.</p>}
      <Note>
        Figures are reproduced from the existing Resources page and require
        confirmation before publication.
      </Note>
    </>
  )
}
export function BibliographyPage() {
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState('new')
  const filtered = years.filter((y) => y.includes(query.trim()))
  const list = order === 'old' ? [...filtered].reverse() : filtered
  return (
    <>
      <Intro>
        Browse the National Bibliography of Pakistan, a record of the country's
        published heritage.
      </Intro>
      <LibraryPhoto
        path="collections/vintage-books.webp"
        alt="Stack of vintage books"
      />
      <h2>Published editions</h2>
      <div className="service-toolbar">
        <SearchField
          id="bib-filter"
          label="Search by year"
          value={query}
          onChange={setQuery}
          placeholder="e.g. 2023"
        />
        <div className="service-filter">
          <label htmlFor="bib-sort">Sort editions</label>
          <select
            id="bib-sort"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
          </select>
        </div>
      </div>
      <p role="status" className="service-count">
        {list.length} listed editions
      </p>
      <div className="service-editions">
        {list.map((year) => (
          <article key={year}>
            <BookOpen size={25} aria-hidden="true" />
            <div>
              <h3>{year}</h3>
              <p>National Bibliography of Pakistan</p>
            </div>
          </article>
        ))}
      </div>
      {!list.length && <p>No editions match that year.</p>}
      <Note>
        The years reflect the supplied archive screenshot. Individual PDF
        destinations have not been migrated; use the existing archive to access
        documents.
      </Note>
      <OfficialLink path="booking.html">
        Open existing bibliography archive
      </OfficialLink>
    </>
  )
}
export function MembershipPage() {
  return (
    <>
      <Intro>
        Register to use the National Library's reading and research facilities.
      </Intro>
      <LibraryPhoto
        path="students/south-asian-reader.webp"
        alt="A reader in a library"
      />
      <div className="service-feature">
        <FileText size={40} />
        <div>
          <h2>Member registration form</h2>
          <p>
            The official form includes library rules and regulations on its
            second page.
          </p>
          <OfficialLink path={membership}>
            Open registration form (PDF)
          </OfficialLink>
        </div>
      </div>
      <h2>Membership conditions</h2>
      <p>
        The published membership rules specify identity verification, a
        non-refundable Rs. 500 registration fee, exemption for senior citizens
        and a three-year card validity. Foreign residents may apply for a
        reader’s ticket with legal proof of residence. Confirm current
        eligibility and fees with Reader Services before applying.
      </p>
      <h2>Prepare your application</h2>
      <Steps
        items={[
          'Complete the official member registration form with your name, date of birth and qualification.',
          'Provide CNIC details or passport number for foreign nationals, as applicable.',
          'Provide contact details, postal and permanent addresses, and area of research.',
          'Prepare two 1 × 1 inch photographs. Read the rules and sign the undertaking.',
          'Contact Reader Services for submission instructions and confirmation of eligibility.',
        ]}
      />
      <div className="service-link-grid">
        <RouteLink to="/rules">Library rules and guidelines</RouteLink>
        <RouteLink to="/contact">Contact Reader Services</RouteLink>
      </div>
      <Note>
        Online registration and document upload are not yet available in this
        prototype. Do not enter identity information into an unapproved service.
      </Note>
    </>
  )
}
export function ISBNPage() {
  return (
    <>
      <Intro>
        The National ISBN Agency supports standardized identification of
        publications, publisher registration and bibliographic control in
        Pakistan.
      </Intro>
      <Stats
        items={[
          ['ISBNs issued (1985–2025)', '121,000+'],
          ['Registered publishers (1985–2025)', '≈ 5,000'],
        ]}
      />
      <h2>ISBN in Pakistan</h2>
      <p>
        The ISBN system was introduced in 1984, when the National Library was
        designated the National ISBN Agency. Operational activities began on 16
        May 1985.
      </p>
      <h2>For publishers</h2>
      <Steps
        items={[
          'First-time publishers and self-publishers should contact the ISBN Section and complete the prescribed registration form.',
          'Sign the registration form, affix the organization stamp where applicable and send the original hard copy.',
          'After registration, complete a separate Form 2 for each publication format, including paperback, hardback or e-book.',
          'For previously published books, provide the details using Form 1 in English or Urdu.',
          'Allow reasonable processing time and notify the Agency of any changes to publisher contact details.',
        ]}
      />
      <div className="service-feature">
        <FileText size={36} />
        <div>
          <h2>ISBN forms and guidance</h2>
          <OfficialLink path="downloads.html">
            Official registration and assignment forms
          </OfficialLink>
        </div>
      </div>
      <Note>
        Historical figures are reproduced from the supplied ISBN page.
        Application tracking and online allocation require an approved backend
        and workflow.
      </Note>
    </>
  )
}
export function ContactPage() {
  return (
    <>
      <Intro>
        Contact the relevant section for library services, research assistance
        and general enquiries.
      </Intro>
      <div className="service-feature">
        <Phone size={34} />
        <div>
          <h2>Visit the library</h2>
          <p>Constitution Avenue, G-5/3, Islamabad, Pakistan.</p>
          <p>Monday to Saturday: 8 AM to 9 PM. Sunday: closed.</p>
          <p>
            Prayer and lunch break: 1 PM to 1:30 PM; Friday: 12:30 PM to 2 PM.
          </p>
          <RouteLink to="/infrastructure">Explore facilities</RouteLink>
        </div>
      </div>
      <OfficeDirectory />
      <h2>Feedback and complaints</h2>
      <p>Send a question, suggestion or complaint to the designated office.</p>
      <RouteLink to="/feedback">Open feedback and complaints form</RouteLink>
      <Note>
        Previously published telephone numbers and hours should be verified
        before launch.
      </Note>
    </>
  )
}
const documents = [
  ['Membership registration form', 'Reader services', membership],
  [
    'Library rules and regulations',
    'Reader services',
    'downloads/membership_rules.pdf',
  ],
  ['ISBN registration and publication forms', 'ISBN agency', 'isbn_form.html'],
  ['National bibliography archive', 'Research', 'booking.html'],
  [
    'Complete Manuscripts List',
    'Research',
    'documents/manuscripts/complete-manuscripts-list.pdf',
  ],
  ['Library rate notices', 'Public information', '/library-rates'],
] as const
export function DownloadsPage() {
  const [query, setQuery] = useState('')
  const list = documents.filter(([name, group]) =>
    (name + ' ' + group).toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <Intro>
        Find official forms, publications and reference documents in one place.
      </Intro>
      <h2>Available documents</h2>
      <SearchField
        id="doc-filter"
        label="Search forms and documents"
        value={query}
        onChange={setQuery}
        placeholder="e.g. membership"
      />
      <p role="status" className="service-count">
        {list.length} resources
      </p>
      <div className="service-documents">
        {list.map(([name, group, path]) => (
          <article key={name}>
            <FileText size={26} aria-hidden="true" />
            <div>
              <h3>{name}</h3>
              <p>
                {group} ·{' '}
                {path.endsWith('.pdf') ? 'PDF' : 'Existing service page'}
              </p>
            </div>
            <a
              href={
                path === '/library-rates'
                  ? '#/library-rates'
                  : path.startsWith('documents/')
                    ? import.meta.env.BASE_URL + path
                    : official + path
              }
              target={path === '/library-rates' ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={`Open ${name}`}
            >
              Open <ExternalLink size={16} />
            </a>
          </article>
        ))}
      </div>
      {!list.length && <p>No matching documents.</p>}
      <OfficialLink path="downloads.html">
        Open existing downloads page
      </OfficialLink>
      <Note>
        Legacy links are for the development stage. Migrate approved documents
        and update destinations before replacing the live site.
      </Note>
    </>
  )
}
export function InfrastructurePage() {
  return (
    <>
      <Intro>
        Explore the National Library's facilities for readers, researchers and
        library professionals.
      </Intro>
      <LibraryPhoto
        path="architecture/nlp-original-facade.jpg"
        alt="National Library of Pakistan facade"
        caption="National Library of Pakistan, Islamabad · Original photograph"
        contain
      />
      <Stats
        items={[
          ['Covered area (sq. ft.)', '168,844'],
          ['Floors', '4'],
          ['Reading seats', '500'],
          ['Research rooms', '14'],
        ]}
      />
      <h2>Floor-by-floor guide</h2>
      <div className="service-floor-list">
        {[
          ['Second floor', 'General stacks and 14 research rooms.'],
          [
            'First floor',
            'OPAC, reading halls, manuscripts and rare books, seminar room and offices.',
          ],
          [
            'Ground floor',
            'Reception, digital information, canteen, acquisition, ISBN agency and Model Children Library.',
          ],
          [
            'Basement',
            'Serials Division, Delivery of Books and Newspapers Branch, utilities and telephone exchange.',
          ],
        ].map(([floor, description]) => (
          <details key={floor}>
            <summary>{floor}</summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
      <h2>Auditorium</h2>
      <p>
        The existing About page describes an auditorium with approximately 400
        seats for cultural and educational events.
      </p>
      <div className="service-link-grid">
        <RouteLink to="/membership">Membership</RouteLink>
        <RouteLink to="/children-library">Children Library</RouteLink>
        <RouteLink to="/contact">Plan your visit</RouteLink>
      </div>
      <Note>
        Facility figures are based on the supplied About and Infrastructure
        screenshots.
      </Note>
    </>
  )
}
export function AboutPage() {
  return (
    <>
      <Intro>
        The National Library of Pakistan preserves the nation's published
        heritage and provides access to knowledge for present and future
        generations.
      </Intro>
      <LibraryPhoto
        path="architecture/nlp-original-facade.jpg"
        alt="National Library of Pakistan facade"
        caption="National Library of Pakistan, Islamabad · Original photograph"
        contain
      />
      <h2>Our vision</h2>
      <p>
        To become a world class national library of the region for inspiring
        creativity and innovation in the country.
      </p>
      <h2>Our history</h2>
      <ol className="service-timeline">
        {[
          [
            '1951',
            'Foundation under the former Archives and Libraries Department.',
          ],
          ['1954', 'Merger with Liaquat Memorial Library.'],
          [
            '1963',
            'Formal plan for the Islamabad National Library approved by ECNEC.',
          ],
          ['1982', 'Construction began following design approval in 1980.'],
          [
            '1988',
            'Major civil works completed and collections and staff relocated.',
          ],
          ['1993', 'Official inauguration on 24 August.'],
        ].map(([year, text]) => (
          <li key={year}>
            <strong>{year}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <h2>Our institution</h2>
      <div className="service-link-grid">
        <RouteLink to="/functions">Functions and mandate</RouteLink>
        <RouteLink to="/administration">Administration</RouteLink>
        <RouteLink to="/leadership">Leadership</RouteLink>
        <RouteLink to="/infrastructure">Building and facilities</RouteLink>
      </div>
    </>
  )
}
