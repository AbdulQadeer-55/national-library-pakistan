import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Landmark,
  Code2,
  BookOpen,
  ShieldCheck,
  Workflow,
  Globe,
  CalendarDays,
  FileText,
} from 'lucide-react'
import { developer } from '@/data/developer'
import '@/styles/developer-profile.css'

function Portrait() {
  return (
    <figure className="dp-portrait">
      <div className="dp-portrait-frame">
        <img
          src={`${import.meta.env.BASE_URL}images/developer/abdul-qadeer.webp`}
          alt="Abdul Qadeer, website developer"
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
        />
      </div>
    </figure>
  )
}
function Skills() {
  return (
    <ul className="dp-skills" aria-label="Areas of expertise">
      {developer.skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  )
}
function Identity({ level = 3 }: { level?: 2 | 3 }) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <>
      <p className="heritage-kicker">IN-HOUSE DESIGN &amp; ENGINEERING</p>
      <Heading className="dp-name">{developer.name}</Heading>
      <p className="dp-role">
        {developer.designation} | {developer.responsibility}
      </p>
      <p className="dp-organization">
        {developer.organization} · Government of Pakistan
      </p>
    </>
  )
}
function Experience() {
  return (
    <dl className="dp-experience">
      <div>
        <dd>{developer.experience}</dd>
        <dt>Professional experience</dt>
      </div>
      <div>
        <dd>Public &amp; private</dd>
        <dt>Sector experience</dt>
      </div>
    </dl>
  )
}
export function DeveloperHighlight() {
  return (
    <section className="dp-home" aria-labelledby="dp-home-heading">
      <div className="site-container dp-section">
        <p className="heritage-kicker">
          DIGITAL TRANSFORMATION &amp; TECHNOLOGICAL INNOVATION
        </p>
        <h2 id="dp-home-heading">Engineering the digital future.</h2>
        <div className="dp-gold-rule" />
        <div className="dp-feature">
          <Portrait />
          <div className="dp-details">
            <Identity />
            <Experience />
            <p className="dp-copy">
              Technology professional specializing in artificial intelligence,
              enterprise software engineering, cybersecurity and digital
              transformation. Responsible for the in-house design and
              development of the National Library of Pakistan website.
            </p>
            <Skills />
            <a className="dp-email" href={`mailto:${developer.email}`}>
              <Mail size={19} aria-hidden="true" />
              {developer.email}
            </a>
            <div className="dp-actions">
              <Link className="dp-button" to="/website-design-development">
                Professional profile <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link className="dp-text-link" to="/digital-transformation">
                Explore digital initiatives{' '}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function Mast({
  title,
  subtitle,
  kicker,
}: {
  title: string
  subtitle: string
  kicker: string
}) {
  return (
    <section className="heritage-mast">
      <div className="site-container">
        <nav aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to="/who-we-are">About us</Link>
          <span> / {title}</span>
        </nav>
        <p className="heritage-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  )
}
export function DeveloperPage() {
  return (
    <div className="heritage-page dp-page">
      <Mast
        title="Website design & development"
        kicker="THE PEOPLE BEHIND THE PLATFORM"
        subtitle="In-house engineering and the expertise behind the National Library’s digital experience."
      />
      <section className="site-container dp-section">
        <div className="dp-feature">
          <Portrait />
          <div className="dp-details">
            <Identity level={2} />
            <Experience />
            <p className="dp-copy">
              Technology professional with experience across government and
              private-sector environments. His work spans intelligent software
              systems, enterprise infrastructure and technology-enabled public
              services. He designed and developed the redesigned National
              Library of Pakistan website in-house.
            </p>
            <Skills />
            <a className="dp-email" href={`mailto:${developer.email}`}>
              <Mail size={19} aria-hidden="true" />
              {developer.email}
            </a>
          </div>
        </div>
      </section>
      <section className="dp-tinted">
        <div className="site-container dp-section">
          <p className="heritage-kicker">PROFESSIONAL EXPERTISE</p>
          <h2>Technical capabilities.</h2>
          <div className="dp-capabilities">
            {developer.competencies.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-container dp-section dp-profile-end">
        <div>
          <p className="heritage-kicker">INSTITUTIONAL CONTRIBUTION</p>
          <h2>Designed for public service.</h2>
          <p>
            Website architecture, user experience, responsive interfaces,
            information organization, digital accessibility and integration of
            institutional information and services.
          </p>
          <Link className="dp-text-link" to="/digital-transformation">
            View the digital transformation initiative <ArrowRight size={20} />
          </Link>
        </div>
        <aside className="dp-links" aria-label="Professional links">
          <h3>Professional links</h3>
          <a href={`mailto:${developer.email}`}>
            <Mail size={20} />
            <span>{developer.email}</span>
          </a>
          <a
            href={developer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn profile</span>
            <ArrowUpRight size={20} />
          </a>
          <a href={developer.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub portfolio</span>
            <ArrowUpRight size={20} />
          </a>
          <p>
            External professional profiles are separate from the Library’s
            official services.
          </p>
        </aside>
      </section>
    </div>
  )
}
const features = [
  {
    title: 'Modern public website',
    text: 'A responsive editorial interface with organized navigation and a searchable page directory.',
    path: '/site-directory',
    icon: Globe,
  },
  {
    title: 'Catalogue access',
    text: 'A direct connection to the Library’s existing online public access catalogue.',
    path: '/catalogue',
    icon: BookOpen,
  },
  {
    title: 'Official documents',
    text: 'Organized manuscript catalogues and quarterly procurement rates.',
    path: '/library-rates',
    icon: FileText,
  },
  {
    title: 'News and calendar',
    text: 'Institutional updates and a calendar distinguishing observances from confirmed events.',
    path: '/calendar',
    icon: CalendarDays,
  },
  {
    title: 'Department directory',
    text: 'Centralized institutional correspondence and contact information.',
    path: '/contact',
    icon: Landmark,
  },
  {
    title: 'Feedback interface',
    text: 'A public feedback form; email delivery depends on production SMTP configuration.',
    path: '/feedback',
    icon: Mail,
  },
]
export function DigitalTransformationPage() {
  return (
    <div className="heritage-page dp-page">
      <Mast
        title="Digital transformation"
        kicker="TECHNOLOGY & PUBLIC SERVICE"
        subtitle="Connecting literary heritage with modern digital services."
      />
      <section className="site-container dp-section">
        <p className="heritage-kicker">THE WEBSITE INITIATIVE</p>
        <h2>Making knowledge easier to reach.</h2>
        <p className="dp-copy">
          The redesigned website brings institutional information, research
          resources and public service guidance together in a modern interface.
          The following capabilities are part of the website development
          edition; production availability is subject to institutional approval
          and deployment.
        </p>
        <div className="dp-capabilities">
          {features.map(({ title, text, path, icon: Icon }) => (
            <article key={title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
              <Link className="dp-text-link" to={path}>
                Explore <ArrowRight size={18} />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="dp-tinted">
        <div className="site-container dp-section">
          <p className="heritage-kicker">FUTURE DEVELOPMENT · PROPOSED</p>
          <h2>Building on the foundations.</h2>
          <div className="dp-capabilities">
            <article>
              <Workflow size={28} />
              <h3>Content management</h3>
              <p>
                Authorized publishing workflows for news, notices and
                departmental content.
              </p>
            </article>
            <article>
              <Code2 size={28} />
              <h3>Intelligent public services</h3>
              <p>
                Proposed multilingual AI assistance and digital service
                integration.
              </p>
            </article>
            <article>
              <ShieldCheck size={28} />
              <h3>Reliability and security</h3>
              <p>
                Production security validation, accessibility testing and
                operational monitoring.
              </p>
            </article>
          </div>
          <Link className="dp-text-link" to="/website-design-development">
            Website design &amp; development <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
export function WhoWeArePage() {
  return (
    <div className="heritage-page dp-page">
      <Mast
        title="Who we are"
        kicker="PAKISTAN’S NATIONAL LIBRARY"
        subtitle="Preserving literary heritage and opening knowledge to readers, researchers and future generations."
      />
      <section className="site-container dp-section">
        <p className="heritage-kicker">OUR PURPOSE</p>
        <h2>A national institution of knowledge.</h2>
        <p className="dp-copy">
          Established in 1951 and formally inaugurated in Islamabad in 1993, the
          National Library of Pakistan preserves the country’s published
          heritage and provides access to literary and scholarly resources.
        </p>
        <div className="dp-capabilities">
          {[
            ['Our history', '/about'],
            ['Functions & responsibilities', '/functions'],
            ['Leadership', '/leadership'],
            ['Administration', '/administration'],
            ['Digital transformation', '/digital-transformation'],
            ['Website design & development', '/website-design-development'],
          ].map(([title, path]) => (
            <Link className="dp-overview-link" key={path} to={path}>
              <h3>{title}</h3>
              <ArrowRight size={23} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
