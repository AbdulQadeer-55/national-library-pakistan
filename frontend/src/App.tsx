import { Routes, Route, Link } from 'react-router-dom'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/pages/home/HomePage'
import CataloguePage from '@/pages/catalogue/CataloguePage'

const pages = [
  { path: '/about', title: 'About NLP' },
  { path: '/administration', title: 'Administration' },
  { path: '/collections', title: 'Collections' },
  { path: '/bibliography', title: 'National Bibliography' },
  { path: '/manuscripts', title: 'Manuscripts' },
  { path: '/membership', title: 'Membership' },
  { path: '/infrastructure', title: 'Infrastructure' },
  { path: '/children-library', title: 'Children Library' },
  { path: '/isbn', title: 'ISBN Agency' },
  { path: '/legal-deposit', title: 'Legal Deposit' },
  { path: '/downloads', title: 'Downloads' },
  { path: '/events', title: 'News & Events' },
  { path: '/careers', title: 'Careers' },
  { path: '/contact', title: 'Contact Us' },
]

function ContentPage({ title }: { title: string }) {
  return (
    <>
      <section className="bg-surface py-16">
        <div className="site-container">
          <Link to="/">Home</Link>
          <span> / {title}</span>

          <h1 className="text-5xl mt-6">{title}</h1>
        </div>
      </section>

      <section className="site-container py-16 min-h-[40vh]">
        <p className="text-xl">
          This page is currently being developed.
        </p>
      </section>
    </>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Routes>

          <Route path="/" element={<HomePage />} />

          <Route path="/catalogue" element={<CataloguePage />} />

          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<ContentPage title={page.title} />}
            />
          ))}

          <Route
            path="*"
            element={
              <section className="site-container py-20">
                <h1 className="text-5xl mb-6">Page not found</h1>
                <Link to="/" className="primary-button">
                  Return to homepage
                </Link>
              </section>
            }
          />

        </Routes>
      </main>

      <Footer />
    </div>
  )
}
