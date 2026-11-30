import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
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
            <div key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, path]) => (
                <Link to={path} key={path}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="dp-footer-credit">
          <p>
            Designed &amp; developed in-house by{' '}
            <Link to="/website-design-development">Abdul Qadeer</Link>{' '}
            <span>· Computer Programmer (BS-17), Computer Section</span>
          </p>
          <Link to="/website-design-development">
            Website credits <ArrowRight size={16} />
          </Link>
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
