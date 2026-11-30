import { PageOfficeContacts } from '@/components/contact/OfficeContacts'
import {
  ManuscriptsDocumentPage,
  LibraryRatesDocumentPage,
} from './DocumentPages'
import LibraryPhoto from '@/components/media/LibraryPhoto'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {
  AboutPage,
  InfrastructurePage,
  CollectionsPage,
  BibliographyPage,
  MembershipPage,
  ISBNPage,
  ContactPage,
  DownloadsPage,
} from './ServicePages'
import { navigation } from '@/data/navigation'
const descriptions: Record<string, string> = {
  '/about': 'Preserving the knowledge and literary heritage of Pakistan.',
  '/collections': 'Explore the national collection and its published heritage.',
  '/membership': 'Find out how to register as a library member.',
  '/isbn': 'Publisher registration and ISBN allocation in Pakistan.',
  '/bibliography': 'Browse the national record of Pakistani publications.',
  '/contact': 'Get in touch with the National Library of Pakistan.',
}
const departments = [
  [
    'Administration',
    [
      'Director General',
      'Director (Technical)',
      'Administration Section',
      'Cash & Accounts Section',
    ],
  ],
  [
    'Technical Services Wing',
    [
      'National Bibliographical Unit',
      'Serial Division',
      'Delivery of Books and Newspapers Branch',
      'Collection Development Section',
      'ISBN Agency',
      'Conservation Section',
    ],
  ],
  [
    'Readers Services Wing',
    [
      'Reader Services',
      'Record Creation Section',
      'Digital Information Division',
      'Computer Section',
      'Rare Books, Manuscripts & Non-books Section',
    ],
  ],
] as const
const functions = [
  'Serve as legal depository for Pakistani publications.',
  'Preserve national literary heritage.',
  'Compile and publish the Pakistan National Bibliography.',
  'Serve as a national and international book exchange centre.',
  'Serve as the ISBN agency for Pakistan.',
  'Represent Pakistan at relevant international forums.',
  'Promote resource sharing and bibliographic standards.',
  'Organize training, workshops, conferences and seminars.',
  'Extend professional advisory services to libraries.',
  'Collect significant works including scientific and technical material.',
  'Provide reference and research services to ministerial libraries.',
  'Provide library services to citizens and foreigners residing in Islamabad.',
]
function Items({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  )
}
function Legacy({ path, label }: { path: string; label: string }) {
  return (
    <a
      className="primary-button"
      href={`https://nlp.gov.pk/${path}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <ArrowRight size={18} />
    </a>
  )
}
function Content({ path }: { path: string }) {
  switch (path) {
    case '/about':
      return <AboutPage />
    case '/functions':
      return (
        <>
          <h2>Functions of the National Library</h2>
          <Items items={functions} />
          <Legacy path="activities.html" label="Original functions page" />
        </>
      )
    case '/infrastructure':
      return <InfrastructurePage />
    case '/collections':
      return <CollectionsPage />
    case '/administration':
      return (
        <>
          {departments.map(([name, items]) => (
            <section key={name}>
              <h2>{name}</h2>
              <Items items={items} />
            </section>
          ))}
        </>
      )
    case '/leadership':
      return <Link to="/leadership">Leadership profiles</Link>
    case '/bibliography':
      return <BibliographyPage />
    case '/manuscripts':
      return <ManuscriptsDocumentPage />
    case '/membership':
      return <MembershipPage />
    case '/rules':
      return (
        <>
          <h2>Library rules and guidelines</h2>
          <p>
            Review the published membership and library usage rules before
            visiting.
          </p>
          <Legacy
            path="downloads/membership_rules.pdf"
            label="Read official rules"
          />
        </>
      )
    case '/isbn':
      return <ISBNPage />
    case '/legal-deposit':
      return (
        <>
          <h2>Preserving published heritage</h2>
          <p>
            The Library’s published institutional history identifies the
            Copyright Ordinance 1962 and its 1992 amendment as the foundation
            for legal deposit. The published guidance calls for publishers to
            submit the best copy of publications within 30 days.
          </p>
          <p>
            Confirm the required number of copies and arrangements for serial
            publications directly with the Delivery of Books and Newspapers
            Branch before submitting material.
          </p>
          <LibraryPhoto
            path="collections/vintage-books.webp"
            alt="Historic book bindings"
          />
          <Link
            to="/administration/delivery-books-newspapers"
            className="heritage-inline"
          >
            Contact the legal deposit branch
          </Link>
          <p className="heritage-source">
            <a href="https://nlp.gov.pk/about_nlp.html">
              Source: official institutional history
            </a>
          </p>
        </>
      )
    case '/contact':
      return <ContactPage />
    case '/dg-office':
      return (
        <>
          <h2>Director General office</h2>
          <Link to="/leadership">View leadership profiles</Link>
        </>
      )
    case '/careers':
      return (
        <>
          <h2>Job opportunities</h2>
          <p>
            Check the current official recruitment announcements. No vacancies
            were shown in the supplied screenshot.
          </p>
          <Legacy path="career.html" label="Check official vacancies" />
        </>
      )
    case '/events':
      return (
        <>
          <h2>News and events</h2>
          <p>
            Visit the existing events page for current announcements. Past
            events in the supplied source include Allama Iqbal Day and Quaid Day
            in 2025.
          </p>
          <Legacy
            path="news_events.html"
            label="View official news and events"
          />
        </>
      )
    case '/new-arrivals':
      return (
        <>
          <h2>New arrivals</h2>
          <p>Browse the latest published listings.</p>
          <Legacy path="NewArrivals.html" label="View official new arrivals" />
        </>
      )
    case '/children-library':
      return (
        <>
          <p className="service-intro">
            A welcoming space for children to read, learn and discover.
          </p>
          <LibraryPhoto
            path="facilities/young-readers.webp"
            alt="Young readers with books"
          />
          <h2>Discover, learn and imagine</h2>
          <p>
            The published Children’s Library page describes a collection of more
            than 3,000 books, including science, technology, Islamic stories and
            picture books. Child-friendly computers support digital learning,
            while an activity room provides space for storytelling and
            educational activities.
          </p>
          <dl className="service-stats">
            <div>
              <dt>Membership ages</dt>
              <dd>7–13</dd>
            </div>
            <div>
              <dt>Books</dt>
              <dd>3,000+</dd>
            </div>
          </dl>
          <h2>Visiting hours</h2>
          <p>Monday to Saturday, 8:30 AM–4:30 PM. Closed Sunday.</p>
          <Link className="heritage-inline" to="/contact">
            Ask about children’s membership
          </Link>
          <p className="heritage-source">
            <a href="https://nlp.gov.pk/children_library.html">
              Source: published Children’s Library information
            </a>
          </p>
        </>
      )
    case '/library-directory':
      return (
        <>
          <h2>Electronic Directory of Libraries in Pakistan</h2>
          <p>
            Browse province-wise libraries through the existing visual search
            interface.
          </p>
          <Legacy
            path="visual_search.html"
            label="Open official library directory"
          />
        </>
      )
    case '/library-rates':
      return <LibraryRatesDocumentPage />
    case '/downloads':
      return <DownloadsPage />
    case '/quick-links':
      return (
        <>
          <h2>Related institutions</h2>
          <Items
            items={[
              'Special Investment Facilitation Council',
              'National Heritage & Culture Division',
              'Federal Public Service Commission',
              'Higher Education Commission',
              'Establishment Division',
              'Department of Libraries',
              'Pakistan Citizen Portal',
            ]}
          />
          <Legacy path="index.html" label="Official website links" />
        </>
      )
    default:
      return <p>Contact the library for further details.</p>
  }
}
export default function LibraryPage({
  path,
  title,
}: {
  path: string
  title: string
}) {
  const group = navigation.find((g) => g.links.some(([, p]) => p === path))
  const column = group?.columns.find((c) => c.links.some(([, p]) => p === path))
  return (
    <>
      <section className="nlp-page-hero">
        <div className="site-container">
          <Link to="/" className="underline">
            Home
          </Link>
          <span> / {title}</span>
          <h1>{title}</h1>
          {descriptions[path] && <p>{descriptions[path]}</p>}
        </div>
      </section>
      <div className="site-container nlp-page-body">
        <nav className="nlp-page-side" aria-label="Related pages">
          <strong>{column?.heading || group?.title || 'Explore'}</strong>
          {(column?.links || group?.links)?.map(([name, url]) => (
            <Link
              key={url}
              to={url}
              aria-current={url === path ? 'page' : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <article className="nlp-content">
          <Content path={path} />
          <PageOfficeContacts path={path} />
        </article>
      </div>
    </>
  )
}
