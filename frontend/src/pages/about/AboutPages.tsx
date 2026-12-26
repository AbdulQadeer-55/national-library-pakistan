import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Band, Button, Go, Notice, PageHead, Rows, officialSite } from '@/components/ui/Kit'
import { Figure, Photo } from '@/components/ui/Photo'
import { OfficeContacts } from '@/components/contact/OfficeContacts'
import { developer } from '@/data/developer'
import { milestones } from '@/data/heritage'
import { officers } from '@/data/library'
import { libraryPicture } from '@/data/pictures'

const image = (path: string) => import.meta.env.BASE_URL + 'images/' + path
const facade = () => libraryPicture('originals/nlp-facade.webp', 'The white front of the National Library of Pakistan', 1600, 537)

export function HistoryPage() {
  return (
    <div className="history">
      <PageHead title="From an idea in 1951 to a national landmark" here="Our history" lead="It took forty-two years, two cities and several plans to build a home for the nation’s books." />
      <div className="building-front" data-reveal="uncover"><Photo picture={facade()} sizes="100vw" eager /></div>
      <section className="band">
        <div className="wrap">
          <ol className="timeline">
            {milestones.map((item) => (
              <li key={item.year} data-reveal><time>{item.year}</time><div><h2>{item.title}</h2><p>{item.text}</p></div></li>
            ))}
          </ol>
          <p className="small">Chronology: <a href={officialSite + 'about_nlp.html'} target="_blank" rel="noopener noreferrer">official institutional history</a>.</p>
        </div>
      </section>
      <Band tone="lapis" className="vision">
        <blockquote>To become a world class national library of the region for inspiring creativity and innovation in the country.</blockquote>
        <p>The Library’s vision</p>
      </Band>
      <Band title="Read on"><Rows items={[['What we do', 'Twelve functions set out in our mandate.', '/functions'], ['Inside the building', 'Four floors, 500 seats and 14 research rooms.', '/infrastructure'], ['Special donations', 'Among them, 1,806 volumes from Hafeez Hoshiarpuri.', '/rare-books']]} /></Band>
    </div>
  )
}

export function WhoWeArePage() {
  return (
    <>
      <PageHead title="The library that belongs to everyone" here="Who we are" tone="lapis" lead="We keep the published heritage of Pakistan and put it in front of readers, students and researchers." />
      <Band>
        <div className="prose-photo">
          <div className="prose">
            <p>The National Library was established in 1951 and formally opened in Islamabad on 24 August 1993.</p>
            <p>It is the country’s legal depository, its ISBN agency and the publisher of the Pakistan National Bibliography. It is also a reading room with a seat for you.</p>
            <p>We work under the National Heritage &amp; Culture Division of the Government of Pakistan.</p>
          </div>
          <Figure picture={libraryPicture('heritage/classic-library.webp', 'Wooden shelves around a reading hall')} shape="arch" />
        </div>
      </Band>
      <Band title="Get to know us" tone="mist">
        <Rows items={[['Our history', 'From 1951 to Constitution Avenue.', '/about'], ['Functions', 'What the Library is asked to do.', '/functions'], ['Leadership', 'The people who guide the institution.', '/leadership'], ['Departments', 'Three wings and their sections.', '/administration'], ['Organogram', 'Who reports to whom.', '/administration/organizational-structure']]} />
      </Band>
    </>
  )
}

const functions = [
  ['Preserve', ['Serve as legal depository for Pakistani publications.', 'Preserve the national literary heritage.', 'Collect significant works, including scientific and technical material.', 'Compile and publish the Pakistan National Bibliography.']],
  ['Connect', ['Serve as the ISBN agency for Pakistan.', 'Act as a national and international book exchange centre.', 'Promote resource sharing and bibliographic standards.', 'Represent Pakistan at relevant international forums.']],
  ['Serve', ['Provide library services to citizens and foreigners residing in Islamabad.', 'Provide reference and research services to ministerial libraries.', 'Extend professional advice to other libraries.', 'Organize training, workshops, conferences and seminars.']],
] as const

export function FunctionsPage() {
  return (
    <>
      <PageHead title="Preserve, connect, serve" here="Functions" lead="Twelve functions define the National Library’s mandate." />
      <div className="mandate">
        {functions.map(([name, items], i) => (
          <section key={name} data-tone={(['lapis', 'mist', 'gold'] as const)[i]}>
            <div className="wrap"><h2 data-reveal>{name}</h2><ul>{items.map((item) => <li key={item} data-reveal>{item}</li>)}</ul></div>
          </section>
        ))}
      </div>
      <Band><Button to={officialSite + 'activities.html'} look="quiet">Original functions page</Button></Band>
    </>
  )
}

export function LeadershipPage() {
  return (
    <div className="leadership">
      <PageHead title="Leadership" lead="The office holders responsible for national heritage, and the Director General who leads the Library." />
      <Band>
        <ul className="people">
          {officers.map(([key, name, role], i) => (
            <li key={key} data-reveal style={{ '--i': i % 3 } as CSSProperties}>
              <div className="person-photo"><img src={image(`originals/${key}.webp`)} alt={name} width={1600} height={1800} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" /></div>
              <h2>{name}</h2>
              <p>{role}</p>
            </li>
          ))}
        </ul>
      </Band>
      <Band tone="mist" title="The Library’s own team" action={<Button to="/administration/organizational-structure">Open the organogram</Button>}><OfficeContacts path="/leadership" /></Band>
    </div>
  )
}

export function DirectorGeneralPage() {
  const [, name, role] = officers[officers.length - 1]
  return (
    <>
      <PageHead title={name.replace('Mr. ', '')} here="Director General office" lead={`${role}, National Library of Pakistan`} tone="mist" aside={<div className="person-photo is-large"><img src={image('originals/dg.webp')} alt={name} width={1600} height={1851} /></div>} />
      <Band title="Write to the office" intro="Feedback and complaints reach the Director General through the office of the Assistant Private Secretary."><OfficeContacts path="/dg-office" /></Band>
      <Band tone="mist"><Rows items={[['Send feedback', 'A form that goes straight to the office.', '/feedback'], ['Leadership', 'National and institutional office holders.', '/leadership'], ['Organogram', 'The two directorates and their sections.', '/administration/organizational-structure']]} /></Band>
    </>
  )
}

export function DigitalPage() {
  return (
    <>
      <PageHead title="Making knowledge easier to reach" here="Digital transformation" lead="The Library’s records, documents and services are moving online, one careful step at a time." aside={<Figure picture={libraryPicture('digital-services/book-digitization.webp', 'A printed page being scanned by hand')} />} />
      <Band title="Available on this website">
        <Rows items={[
          ['Catalogue search', 'Every search opens in the online public access catalogue.', '/catalogue'],
          ['Membership portal', 'Apply from home and keep a reference number.', '/membership'],
          ['Manuscript viewer', 'Zoom into folios and open the official list.', '/manuscripts'],
          ['ISBN checker', 'Test a number before it goes to print.', '/isbn'],
          ['Rates and documents', 'Signed quarterly notices, with previews.', '/library-rates'],
        ]} />
      </Band>
      <Band title="Proposed next" tone="lapis" intro="These ideas need institutional approval before work begins.">
        <div className="columns">
          <section><h3>Publishing tools</h3><p>Authorized workflows for news, notices and department pages.</p></section>
          <section><h3>Multilingual help</h3><p>Assistance for readers in Urdu, English and regional languages.</p></section>
          <section><h3>Security and access</h3><p>Independent testing, monitoring and an accessibility audit.</p></section>
        </div>
      </Band>
      <Band className="developer-band"><DeveloperCard /></Band>
    </>
  )
}

export function DeveloperCard() {
  return (
    <Link to="/developer" className="developer-card" data-tilt>
      <img src={image('developer/abdul-qadeer-900.webp')} alt={developer.name} width={900} height={1125} loading="lazy" />
      <span>
        <small>Website designed and developed by</small>
        <strong>{developer.name}</strong>
        <span>{developer.designation}, {developer.responsibility}</span>
        <em>See profile <ArrowRight size={18} aria-hidden="true" /></em>
      </span>
    </Link>
  )
}

export function DeveloperPage() {
  return (
    <div className="developer">
      <section className="developer-hero">
        <div className="wrap">
          <div className="developer-photo" data-reveal="uncover"><img src={image('developer/abdul-qadeer-900.webp')} alt={`Portrait of ${developer.name}`} width={900} height={1125} /></div>
          <div>
            <PageHead title={developer.name} here="Website developer" lead={`${developer.designation} and ${developer.responsibility} at the ${developer.organization}. Designer and developer of this website.`} />
            <ul className="developer-links">
              <li><a href={'mailto:' + developer.email}><Mail size={18} aria-hidden="true" /> {developer.email}</a></li>
              <li><Go to={developer.linkedin}>LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></Go></li>
              <li><Go to={developer.github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></Go></li>
            </ul>
          </div>
        </div>
      </section>
      <Band title="Skills behind the work" tone="mist">
        <dl className="skills">{developer.competencies.map(([name, text]) => <div key={name} data-reveal><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      </Band>
      <Band title="The work, and the section"><Rows items={[['Digital transformation', 'What is online now, and what is proposed.', '/digital-transformation'], ['Computer Section', 'Website, information technology and infrastructure.', '/administration/computer-section'], ['Organogram', 'Where the post sits in the Library.', '/administration/organizational-structure']]} /></Band>
    </div>
  )
}

export function CareersPage() {
  return (
    <>
      <PageHead title="Work among books" here="Careers" lead="Vacancies are announced on the Library’s official recruitment page." aside={<Figure picture={libraryPicture('students/research-desk.webp', 'A reader at a desk')} />}>
        <Button to={officialSite + 'career.html'}>Check current vacancies</Button>
      </PageHead>
      <Band title="Before you apply" tone="mist">
        <Notice title="Stay safe">Rely only on official announcements. If someone asks you to pay for a post, contact the Administration Section.</Notice>
        <OfficeContacts path="/careers" />
      </Band>
    </>
  )
}
export function MessagesPage() {
  return (
    <>
      <PageHead title="Messages from the office" here="Official messages" lead="Statements by the Library and the Division are kept in the official archive.">
        <Button to={officialSite + 'Massage.html'}>Open the archive</Button>
      </PageHead>
      <Band tone="mist"><Rows items={[['Leadership', 'Who speaks for the institution.', '/leadership'], ['News & events', 'Announcements and stories.', '/events'], ['Director General office', 'Write to the office directly.', '/dg-office']]} /></Band>
    </>
  )
}

const institutions = [
  ['National Heritage & Culture Division', 'The Library’s parent division.', 'https://heritage.pakistan.gov.pk/'],
  ['Higher Education Commission', 'Universities, theses and digital library access.', 'https://www.hec.gov.pk/'],
  ['Federal Public Service Commission', 'Competitive examinations and recruitment.', 'https://www.fpsc.gov.pk/'],
  ['Establishment Division', 'Federal civil service matters.', 'https://establishment.gov.pk/'],
  ['Special Investment Facilitation Council', 'Investment facilitation.', 'https://www.sifc.gov.pk/'],
  ['Pakistan Citizen’s Portal', 'Complaints to government departments.', 'https://citizenportal.gov.pk/'],
] as const
export function LinksPage() {
  return (
    <>
      <PageHead title="Useful places beyond our walls" here="Important links" lead="Related public institutions. Each opens in a new tab." />
      <Band><Rows items={institutions} /></Band>
    </>
  )
}
