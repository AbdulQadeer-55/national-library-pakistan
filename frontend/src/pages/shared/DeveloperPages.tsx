import { Link } from 'react-router-dom'
import {
  ArrowRight,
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
import '@/styles/developer-profile.css'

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
