import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'
import SocialLinks from '@/components/contact/SocialLinks'
import OpenStatus from '@/components/contact/OpenStatus'
import { developer } from '@/data/developer'
import { siteConfig } from '@/config/site'
import { useMotionPreferences } from '@/motion/preferences'

const groups = [
  ['Collections', [
    ['Search the catalogue', '/catalogue'], ['The collections', '/collections'], ['Manuscripts', '/manuscripts'],
    ['Rare books', '/rare-books'], ['Newspapers', '/newspapers'], ['National bibliography', '/bibliography'],
  ]],
  ['Services', [
    ['Membership portal', '/membership'], ['ISBN agency', '/isbn'], ['Legal deposit', '/legal-deposit'],
    ['Library rates', '/library-rates'], ['Forms & downloads', '/downloads'], ['Feedback & complaints', '/feedback'],
  ]],
  ['Institution', [
    ['Our history', '/about'], ['Leadership', '/leadership'], ['Departments', '/administration'],
    ['Organogram', '/administration/organizational-structure'], ['Cultures of Pakistan', '/cultures'], ['Careers', '/careers'],
  ]],
] as const

export default function Footer() {
  const { reduced } = useMotionPreferences()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <h2>National Library of Pakistan</h2>
            <p className="footer-urdu" lang="ur" dir="rtl">قومی کتب خانہ پاکستان</p>
            <Link to="/membership" className="button button-gold">
              <span>Become a member</span><i aria-hidden="true"><ArrowUpRight size={18} /></i>
            </Link>
          </div>
          <address>
            <OpenStatus />
            <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer">
              Constitution Avenue, G-5/3, Islamabad <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="tel:+92519202549"><Phone size={16} aria-hidden="true" /> +92 51 9202549</a>
            <a href="mailto:apstodg@nlp.gov.pk"><Mail size={16} aria-hidden="true" /> apstodg@nlp.gov.pk</a>
          </address>
        </div>
        <div className="footer-links">
          {groups.map(([title, links]) => (
            <nav key={title} aria-label={title + ' footer links'}>
              <h3>{title}</h3>
              <ul>{links.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul>
            </nav>
          ))}
          <div className="footer-side">
            <SocialLinks compact />
            <Link to="/developer" className="developer-chip">
              <img src={import.meta.env.BASE_URL + 'images/developer/abdul-qadeer-320.webp'} alt="" width={320} height={320} loading="lazy" />
              <span>
                <small>Website designed and developed by</small>
                <strong>{developer.name}</strong>
                <span>{developer.designation}</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <Facade />
      <div className="footer-end">
        <div className="wrap">
          <p>© {new Date().getFullYear()} National Library of Pakistan, {siteConfig.division}, {siteConfig.government}</p>
          <nav aria-label="Website policies">
            <Link to="/privacy">Privacy</Link>
            <Link to="/accessibility">Accessibility</Link>
            <Link to="/photo-credits">Photo credits</Link>
            <Link to="/site-directory">Site directory</Link>
          </nav>
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
              document.querySelector<HTMLAnchorElement>('header .nav-brand')?.focus({ preventScroll: true })
            }}
          >
            Back to top <ArrowUp size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

/**
 * The Library's own front on Constitution Avenue: a wide, low arch in a white
 * wall. The fins behind the arch are drawn here as the spines of books.
 */
function Facade() {
  const spines = Array.from({ length: 37 }, (_, i) => {
    const x = 262 + i * 24.6
    const from = Math.abs(i - 18) / 18
    const top = 42 + 150 * (1 - Math.sqrt(Math.max(0, 1 - from * from * 0.98)))
    return { x, top: top + ((i * 7) % 5) * 5, tone: i % 7 }
  })
  return (
    <svg className="facade" viewBox="0 0 1440 236" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g className="facade-books">
        {spines.map(({ x, top, tone }, i) => (
          <g key={x} data-tone={tone} style={{ transitionDelay: `${Math.abs(i - 18) * 22}ms` }}>
            <rect x={x} y={top} width="20.6" height={236 - top} rx="1.5" />
            <path d={`M${x + 4} ${top + 14}h12.6M${x + 4} ${top + 20}h12.6`} />
          </g>
        ))}
      </g>
      <path className="facade-wall" d="M0 0H1440V236H1182C1182 118 978 30 720 30S258 118 258 236H0Z" />
    </svg>
  )
}
