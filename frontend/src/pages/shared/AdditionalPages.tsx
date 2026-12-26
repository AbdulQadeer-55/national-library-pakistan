import {
  PageOfficeContacts,
  OtherOfficeContacts,
} from '@/components/contact/OfficeContacts'
import LibraryPhoto from '@/components/media/LibraryPhoto'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { sections } from '@/data/sections'
import { pageLinks } from '@/data/navigation'
import '@/styles/feedback.css'
const departmentPhotos: Record<string, readonly [string, string][]> = {
  conservation: [
    [
      'digital-services/book-digitization.webp',
      'Book scanning in the Czech National Library',
    ],
  ],
  'digital-information': [
    [
      'digital-services/digital-research.webp',
      'Readers using books and laptops',
    ],
  ],
  'computer-section': [
    ['students/research-together.webp', 'Students using laptops and books'],
  ],
  'reader-services': [
    ['students/quiet-reading.webp', 'A reader studying quietly'],
    ['students/study-group.webp', 'Group studying in a library'],
  ],
  'collection-development': [
    ['collections/archive-aisle.webp', 'Library aisle with bookshelves'],
  ],
  'record-creation': [
    ['students/research-desk.webp', 'Reader working at a desk'],
  ],
}
const publishedContext: Record<string, string> = {
  'national-bibliographical-unit':
    'The institutional mandate includes national bibliographic control and publication of the Pakistan National Bibliography, with editions listed from 1947–1961 through 2023.',
  'serial-division':
    'The Resources page lists 56,000 bound newspaper volumes, 380 current newspaper titles and 1,300 magazines or journals per month.',
  'delivery-books-newspapers':
    'Legal deposit preserves the country’s published heritage. The published institutional history describes a 30-day deposit requirement for publishers.',
  'collection-development':
    'The published resource inventory includes acquired books, gifts, international deposits, personal collections and legal deposits.',
  conservation:
    'The published Reader Services page records a conservation laboratory and bindery, treatment against insect damage, manuscript microfilming and plans for newspaper digitization.',
  'reader-services':
    'The Library provides reference and study facilities for scholars and students, and published reader services include photocopying, microfilming and internet access for eligible members.',
  'record-creation':
    'The national institutional mandate includes bibliographic control and promotion of shared bibliographic standards. For specific cataloguing procedures, consult the responsible office.',
  'digital-information':
    'The published building guide places the Digital Information Division on the ground floor. Readers may consult the library catalogue online.',
  'rare-books':
    'Published resource figures include approximately 10,000 rare books and 580 manuscripts. The institutional history describes Urdu, Arabic and Persian holdings and special donations.',
}
const groups = [
  'Administration',
  'Technical Services Wing',
  'Readers Services Wing',
]
function Frame({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <>
      <section className="nlp-page-hero">
        <div className="site-container">
          <Link to="/">Home</Link> / {title}
          <h1>{title}</h1>
        </div>
      </section>
      <section className="site-container nlp-content phase9-content">
        {children}
      </section>
    </>
  )
}
function Legacy({ path, label }: { path: string; label: string }) {
  return (
    <a
      href={'https://nlp.gov.pk/' + path}
      target="_blank"
      rel="noopener noreferrer"
      className="primary-button"
    >
      {label}
      <ExternalLink size={17} />
    </a>
  )
}
function Card({
  to,
  title,
  description,
  level = 3,
}: {
  to: string
  title: string
  description?: string
  level?: 2 | 3
}) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <Link to={to} className="phase9-card">
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
      <ArrowRight size={20} />
    </Link>
  )
}
export function AdministrationPage() {
  return (
    <Frame title="Administration">
      <p className="service-intro">
        Explore the library’s administrative and service wings.
      </p>
      <Card to="/administration/organizational-structure" title="Organizational Structure" description="Explore reporting lines and basic pay scales." level={2} />
      {groups.map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          <div className="phase9-grid">
            {group === 'Administration' && (
              <Card to="/dg-office" title="Director General office" />
            )}
            {group === 'Technical Services Wing' && (
              <Card to="/isbn" title="ISBN Agency" />
            )}
            {sections
              .filter((s) => s[2] === group)
              .map(([name, slug, , description]) => (
                <Card
                  key={slug}
                  to={'/administration/' + slug}
                  title={name}
                  description={description}
                />
              ))}
          </div>
        </section>
      ))}
      <OtherOfficeContacts />
    </Frame>
  )
}
const community = [
  ['National Library of Pakistan', 'Shahrah-e-Jamhuriat, G-5'],
  ['Islamabad Public Library', '9th Avenue, H-9'],
  ['Children Library', '9th Avenue, H-9'],
  ['Quaid Public Library', 'Fatima Jinnah Park, F-9'],
  ['Islamabad Community Library', 'F-11 Markaz'],
  ['Islamabad Community Library', 'G-7 near Iqbal Hall'],
  ['Islamabad Community Library', 'Street 9, G-8/2'],
  ['Islamabad Community Library', 'G-11 Markaz'],
  ['Islamabad Community Library', 'I-8 Markaz'],
  ['Islamabad Community Library', 'Street 57, I-10/1'],
]
export function AdditionalPage({
  path,
  title,
}: {
  path: string
  title: string
}) {
  const section = sections.find((s) => path === '/administration/' + s[1])
  return (
    <Frame title={title}>
      {section ? (
        <>
          <p className="service-intro">{section[2]}</p>
          <p>{section[3]}</p>
          {publishedContext[section[1]] && (
            <>
              <h2>Service context</h2>
              <p>{publishedContext[section[1]]}</p>
              <p className="heritage-source">
                Based on the published{' '}
                <a href="https://nlp.gov.pk/about_nlp.html">
                  institutional history
                </a>
                ,{' '}
                <a href="https://nlp.gov.pk/resources.html">
                  resource inventory
                </a>{' '}
                and{' '}
                <a href="https://nlp.gov.pk/reading.html">reader services</a>;
                not a complete departmental policy.
              </p>
            </>
          )}
          {departmentPhotos[section[1]] && (
            <div className="nlp-photo-grid">
              {departmentPhotos[section[1]].map(([image, alt]) => (
                <LibraryPhoto key={image} path={image} alt={alt} />
              ))}
            </div>
          )}
          <p>
            For current staff details and service procedures, contact the
            relevant office. This page is a service overview, not a verified
            staff roster.
          </p>
          <PageOfficeContacts path={path} />
          <div className="phase9-grid">
            <Card to="/administration" title="All departments" />
            <Card to="/contact" title="Contact directory" />
            <Card to="/feedback" title="Send an enquiry" />
          </div>
          <Legacy path={section[4]} label="Existing department page" />
        </>
      ) : path === '/community-libraries' ? (
        <>
          <p>
            Community libraries listed by the National Library. Confirm
            locations and opening times before visiting.
          </p>
          <h2>Libraries in Islamabad</h2>
          <div className="phase9-grid">
            {community.map(([name, location]) => (
              <article className="phase9-card" key={name + location}>
                <h3>{name}</h3>
                <p>{location}, Islamabad</p>
              </article>
            ))}
          </div>
          <Legacy path="isb_public_library.html" label="Published directory" />
        </>
      ) : path === '/islamabad-public-library' ? (
        <>
          <p>
            The Central Secretariat Library was converted to Islamabad Public
            Library on 1 July 1996 to serve the residents of Islamabad. The
            published history records a collection of 34,000 books.
          </p>
          <h2>Membership and borrowing</h2>
          <p>
            The historical published rules provide for a Rs. 500 security fee,
            identity verification, annual renewal and exemption for government
            servants and senior citizens. College and university students
            require an institutional recommendation. Current fees, location and
            hours should be confirmed with the library; historic and directory
            entries differ.
          </p>
          <Legacy
            path="Islamabad%20_pub_lib.html"
            label="Published library rules and history"
          />
          <Card to="/community-libraries" title="Community library directory" />
        </>
      ) : path === '/messages' ? (
        <>
          <p>Official messages and institutional statements.</p>
          <h2>Institutional information</h2>
          <div className="phase9-grid">
            <Card to="/leadership" title="Leadership" />
            <Card to="/events" title="Official news and events" />
          </div>
          <Legacy path="Massage.html" label="Existing messages archive" />
        </>
      ) : path === '/calendar' ? (
        <>
          <p>
            Browse dated library activities. Only confirmed upcoming events
            should appear on the calendar.
          </p>
          <Card to="/events" title="News and events archive" />
          <p>Check the official announcements for forthcoming programmes.</p>
        </>
      ) : path === '/site-directory' ? (
        <>
          <h2>Explore library information</h2>
          <div className="phase9-grid">
            {pageLinks
              .filter(([, url]) => url !== path)
              .map(([name, url]) => (
                <Card key={url} to={url} title={name} />
              ))}
          </div>
        </>
      ) : path === '/privacy' ? (
        <>
          <p>
            This feedback service requests your name, email, enquiry category
            and message to route correspondence to the Director General’s
            office. Do not submit CNIC numbers, passwords or confidential
            documents.
          </p>
          <p>
            Final retention, access and privacy policy require institutional
            approval before launch.
          </p>
          <Card level={2} to="/feedback" title="Feedback and complaints" />
        </>
      ) : (
        <>
          <p>
            We aim to make library information usable with keyboard navigation,
            readable text and reduced motion preferences. Accessibility
            conformance has not yet been certified.
          </p>
          <Card
            level={2}
            to="/feedback"
            title="Report an accessibility issue"
          />
        </>
      )}
    </Frame>
  )
}
