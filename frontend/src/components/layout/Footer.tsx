import { Link } from 'react-router-dom'
import LibraryMapLink from '@/components/contact/LibraryMapLink'
import SocialLinks from '@/components/contact/SocialLinks'
import { useMotionPreferences } from '@/motion/preferences'
import { ArrowUp, MapPin } from 'lucide-react'
const groups = [
  {
    title: 'Discover',
    links: [
      ['Collections', '/collections'],
      ['National bibliography', '/bibliography'],
      ['Manuscripts', '/manuscripts'],
      ['News & events', '/events'],
      ['Annual calendar', '/calendar'],
    ],
  },
  {
    title: 'Library services',
    links: [
      ['ISBN agency', '/isbn'],
      ['Legal deposit', '/legal-deposit'],
      ['Library rates', '/library-rates'],
      ['Forms & downloads', '/downloads'],
      ['Feedback & complaints', '/feedback'],
    ],
  },
  {
    title: 'Institution',
    links: [
      ['Who we are', '/who-we-are'],
      ['Our history', '/about'],
      ['Digital transformation', '/digital-transformation'],
      ['Leadership', '/leadership'],
      ['Careers', '/careers'],
      ['Site directory', '/site-directory'],
    ],
  },
]
export default function Footer() {
  const { reduced } = useMotionPreferences()
  return (
    <footer className="heritage-footer">
      <div className="site-container">
        <div className="footer-masthead">
          <div className="footer-identity">
            <img
              src={import.meta.env.BASE_URL + 'images/optimized/nlp-logo.webp'}
              alt=""
              width={65}
              height={65}
              loading="lazy"
            />
            <div>
              <h2>National Library of Pakistan</h2>
              <p>National Heritage &amp; Culture Division · Government of Pakistan</p>
            </div>
          </div>
          <div className="footer-visit">
            <MapPin size={20} aria-hidden="true" />
            <div>
              <Link className="footer-visit-details" to="/contact">Plan your visit</Link>
              <p>Constitution Avenue, Islamabad</p>
              <LibraryMapLink />
            </div>
          </div>
        </div>
        <div className="heritage-footer-grid">
          {groups.map((group) => (
            <nav
              className="footer-link-group"
              key={group.title}
              aria-label={group.title + ' footer links'}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.links.map(([label, path]) => (
                  <li key={path}>
                    <Link to={path}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="footer-connect">
            <SocialLinks compact />
          </div>
        </div>
      </div>
      <div className="footer-utility">
        <div className="site-container heritage-footer-bottom">
          <p>© {new Date().getFullYear()} National Library of Pakistan.</p>
          <nav className="footer-policies" aria-label="Website policies">
            <Link to="/privacy">Privacy</Link>
            <Link to="/accessibility">Accessibility</Link>
          </nav>
          <button
            className="footer-back-top"
            type="button"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: reduced ? 'auto' : 'smooth',
              })
              document
                .querySelector<HTMLAnchorElement>('header .kb-brand')
                ?.focus({ preventScroll: true })
            }}
          >
            Back to top <ArrowUp size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
