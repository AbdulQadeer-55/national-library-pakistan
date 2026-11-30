import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Search,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react'

const navigation = [
  {
    title: 'Research & find',
    links: [
      { title: 'Online Catalogue', path: '/catalogue' },
      { title: 'Collections', path: '/collections' },
      { title: 'National Bibliography', path: '/bibliography' },
      { title: 'Manuscripts', path: '/manuscripts' },
    ],
  },
  {
    title: 'Visit & membership',
    links: [
      { title: 'Membership', path: '/membership' },
      { title: 'Infrastructure', path: '/infrastructure' },
      { title: 'Children Library', path: '/children-library' },
    ],
  },
  {
    title: 'Services',
    links: [
      { title: 'ISBN Agency', path: '/isbn' },
      { title: 'Legal Deposit', path: '/legal-deposit' },
      { title: 'Downloads', path: '/downloads' },
    ],
  },
  {
    title: 'About us',
    links: [
      { title: 'About NLP', path: '/about' },
      { title: 'Administration', path: '/administration' },
      { title: 'News & Events', path: '/events' },
      { title: 'Careers', path: '/careers' },
      { title: 'Contact', path: '/contact' },
    ],
  },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-white">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
        className="sr-only focus:not-sr-only"
      >
        Skip to main content
      </a>

      <div className="bg-primary text-white text-sm">
        <div className="site-container py-2 flex justify-between">
          <span>Government of Pakistan</span>

          <div className="flex gap-6">
            <Link to="/contact">Contact</Link>
            <Link to="/catalogue">Catalogue</Link>
          </div>
        </div>
      </div>

      <div className="site-container py-7 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-4">
          <BookOpen size={48} className="text-primary" />

          <div>
            <span className="block font-heading text-3xl text-primary">
              NLP
            </span>

            <span className="block text-lg leading-tight">
              National Library of Pakistan
            </span>
          </div>
        </Link>

        <Link
          to="/catalogue"
          className="hidden md:flex items-center gap-2"
        >
          <Search size={22} />
          Search catalogue
        </Link>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          aria-controls="main-navigation"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={`${mobileOpen ? 'block' : 'hidden'} lg:block border-y border-gray-200`}
      >
        <div className="site-container flex flex-col lg:flex-row lg:gap-12">

          {navigation.map((group) => (
            <details key={group.title} className="relative">

              <summary className="flex cursor-pointer items-center gap-3 py-5 font-semibold list-none">
                {group.title}
                <ChevronDown size={16} />
              </summary>

              <div className="lg:absolute lg:top-full lg:left-0 lg:w-72 bg-white border border-gray-200 z-50">

                {group.links.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-5 py-3 hover:bg-surface"
                    onClick={(event) => {
                      event.currentTarget.closest('details')?.removeAttribute('open')
                      setMobileOpen(false)
                    }}
                  >
                    {item.title}
                  </Link>
                ))}

              </div>
            </details>
          ))}

        </div>
      </nav>
    </header>
  )
}
