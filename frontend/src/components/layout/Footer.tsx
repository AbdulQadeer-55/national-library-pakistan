import { Link } from 'react-router-dom'
import LibraryMapLink from '@/components/contact/LibraryMapLink'
import SocialLinks from '@/components/contact/SocialLinks'
import KhatamEmblem from '@/components/heritage/KhatamEmblem'
import { cultures, culturePath } from '@/data/cultures'
import { useMotionPreferences } from '@/motion/preferences'
import { ArrowUp } from 'lucide-react'
const groups = [
  {
    title: 'Cultures',
    links: cultures.map(({ name, slug }) => [name, culturePath(slug)]),
  },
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
    <footer className="site-footer">
      <KhatamEmblem className="footer-emblem" />
      <div className="site-container footer-inner">
        <h2>National Library of Pakistan</h2>
        <p className="footer-urdu" lang="ur" dir="rtl">قومی کتب خانہ پاکستان</p>
        <address>
          Constitution Avenue, G-5/3, Islamabad
          <LibraryMapLink />
        </address>
        <SocialLinks compact />
        <div className="footer-groups">
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title + ' footer links'}>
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
        <div className="footer-end">
          <p>
            © {new Date().getFullYear()} National Library of Pakistan. National
            Heritage &amp; Culture Division, Government of Pakistan.
          </p>
          <nav aria-label="Website policies">
            <Link to="/privacy">Privacy</Link>
            <Link to="/accessibility">Accessibility</Link>
            <Link to="/cultures">Photo credits</Link>
          </nav>
          <button
            type="button"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: reduced ? 'auto' : 'smooth',
              })
              document
                .querySelector<HTMLAnchorElement>('header .nav-brand')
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
