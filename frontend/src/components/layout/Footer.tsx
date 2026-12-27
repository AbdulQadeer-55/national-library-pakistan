import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import SocialLinks from '@/components/contact/SocialLinks'
import Bookshelf from '@/components/landmarks/Bookshelf'
import { Button } from '@/components/ui/Kit'
import { developer } from '@/data/developer'
import { reception } from '@/data/officeContacts'
import { siteConfig } from '@/config/site'
import { useMotionPreferences } from '@/motion/preferences'

const links = [
  ['Catalogue', '/catalogue'], ['Collections', '/collections'], ['Manuscripts', '/manuscripts'], ['Rare books', '/rare-books'],
  ['ISBN agency', '/isbn'], ['Legal deposit', '/legal-deposit'], ['Library rates', '/library-rates'], ['Downloads', '/downloads'],
  ['Our history', '/about'], ['Leadership', '/leadership'], ['Departments', '/administration'], ['Organogram', '/administration/organizational-structure'],
  ['News & events', '/events'], ['Careers', '/careers'], ['Feedback', '/feedback'],
] as const

export default function Footer() {
  const { reduced } = useMotionPreferences()
  return (
    <footer className="footer">
      <Bookshelf />
      <div className="wrap">
        <div className="footer-main">
          <div>
            <h2>National<br />Library of<br />Pakistan</h2>
            <Button to="/membership" look="gold">Membership</Button>
          </div>
          <div>
            <address>
              <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer">Constitution Avenue, G-5/3, Islamabad <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={'tel:+9251' + reception}>+92 51 {reception}</a>
              <a href="mailto:info@nlp.gov.pk">info@nlp.gov.pk</a>
            </address>
            <SocialLinks compact />
          </div>
          <nav aria-label="Library footer links" className="footer-links">
            <ul>{links.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul>
          </nav>
          <Link to="/developer" className="developer-chip">
            <img src={import.meta.env.BASE_URL + 'images/developer/abdul-qadeer-320.webp'} alt="" width={320} height={400} loading="lazy" />
            <span>
              <small>Website designed and developed by</small>
              <strong>{developer.name}</strong>
              <span>{developer.designation}</span>
            </span>
            <i aria-hidden="true"><ArrowRight size={17} /></i>
          </Link>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} National Library of Pakistan, {siteConfig.division}, {siteConfig.government}</p>
          <nav aria-label="Website policies" className="footer-policies">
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
