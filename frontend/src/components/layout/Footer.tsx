import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'
import SocialLinks from '@/components/contact/SocialLinks'
import OpenStatus from '@/components/contact/OpenStatus'
import LibraryFacade from '@/components/ui/LibraryFacade'
import { Icon, iconFor } from '@/components/ui/Icon'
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
              <ul>{links.map(([label, path]) => <li key={path}><Link to={path}><Icon name={iconFor(path)} size={22} />{label}</Link></li>)}</ul>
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
      <LibraryFacade />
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
