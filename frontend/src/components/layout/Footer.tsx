import { Link } from 'react-router-dom'
import { MotionToggle, useMotionPreferences } from '@/motion/preferences'
import { ArrowRight, ArrowUp } from 'lucide-react'
import '@/styles/developer-profile.css'
const groups = [
  {
    title: 'Discover',
    links: [
      ['Collections', '/collections'],
      ['National bibliography', '/bibliography'],
      ['Manuscripts', '/manuscripts'],
    ],
  },
  {
    title: 'Library services',
    links: [
      ['Membership', '/membership'],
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
      ['Website design & development', '/website-design-development'],
      ['Leadership', '/leadership'],
      ['News & events', '/events'],
      ['Annual calendar', '/calendar'],
      ['Careers', '/careers'],
      ['Contact directory', '/contact'],
      ['Site directory', '/site-directory'],
    ],
  },
]
export default function Footer() {
  const { reduced } = useMotionPreferences()
  return (
    <footer className="heritage-footer">
      <div className="site-container">
        <div className="heritage-footer-grid">
          <div className="heritage-footer-brand">
            <img
              src={import.meta.env.BASE_URL + 'images/optimized/nlp-logo.webp'}
              alt=""
              width={65}
              height={65}
              loading="lazy"
            />
            <h2>
              National Library
              <br />
              of Pakistan
            </h2>
            <p>
              National Heritage & Culture Division
              <br />
              Government of Pakistan
            </p>
            <Link to="/contact">
              Constitution Avenue, Islamabad <ArrowRight size={16} />
            </Link>
          </div>
          {groups.map((group) => (
            <nav
              className={
                'footer-link-group' +
                (group.title === 'Institution' ? ' footer-institution' : '')
              }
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
        </div>
        <div className="dp-footer-credit">
          <div className="footer-credit-identity">
            <p className="footer-credit-label">
              Designed &amp; developed in-house by
            </p>
            <p className="footer-credit-person">
              <Link to="/website-design-development">Abdul Qadeer</Link>
              <span>Computer Programmer (BS-17) · Computer Section</span>
            </p>
          </div>
          <Link
            className="footer-credit-action"
            to="/website-design-development"
          >
            Website credits <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-tools">
          <MotionToggle />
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
        <div className="heritage-footer-bottom">
          <p>© {new Date().getFullYear()} National Library of Pakistan.</p>
          <nav className="dp-footer-legal" aria-label="Website policies">
            <Link to="/privacy">Privacy</Link>
            <Link to="/accessibility">Accessibility</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
