import {
  DigitalTransformationPage,
  WhoWeArePage,
} from '@/pages/shared/DeveloperPages'
import CalendarPage from '@/pages/calendar/CalendarPage'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { news } from '@/data/news'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/pages/home/HomePage'
import { pageLinks } from '@/data/navigation'
import './styles/phase4.css'
import './styles/heritage.css'
import './styles/photo-editorial.css'
import './styles/heritage-premium.css'
import './styles/kb-editorial.css'
import { HeritagePage, LeadershipPage } from '@/pages/shared/HeritagePages'
import { NewsPage, NewsArticle } from '@/pages/news/NewsPages'
import './styles/service-pages.css'
import './styles/feedback.css'
import './styles/office-contacts.css'
import './styles/design-system.css'
import './styles/contemporary.css'
import './styles/motion.css'
import './styles/interactions.css'
import './styles/footer.css'
import './styles/editorial-refinement.css'
import './styles/organization.css'
import { MotionProvider } from '@/motion/preferences'
import { useMotionSystem } from '@/motion/useMotionSystem'

// Keep service-only code out of the homepage's initial JavaScript. Shared
// presentation stays eager so route chunks cannot change the cascade order.
const LibraryPage = lazy(() => import('@/pages/shared/LibraryPage'))
const OrganizationPage = lazy(() => import('@/pages/organization/OrganizationPage'))
const CataloguePage = lazy(() => import('@/pages/catalogue/CataloguePage'))
const FeedbackPage = lazy(() => import('@/pages/shared/FeedbackPage'))
const AdditionalPage = lazy(() =>
  import('@/pages/shared/AdditionalPages').then((module) => ({
    default: module.AdditionalPage,
  })),
)
const AdministrationPage = lazy(() =>
  import('@/pages/shared/AdditionalPages').then((module) => ({
    default: module.AdministrationPage,
  })),
)
function SiteApp() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)
  useMotionSystem(pathname)
  useEffect(() => {
    const article = pathname.startsWith('/events/')
      ? news.find((item) => pathname === '/events/' + item.slug)
      : undefined
    const title =
      pathname === '/'
        ? 'Home'
        : article?.title ||
          pageLinks.find(([, path]) => path === pathname)?.[0] ||
          'Page not found'
    document.title = title + ' | National Library of Pakistan'
    if (previousPath.current !== pathname) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      previousPath.current = pathname
    }
  }, [pathname])
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main
        data-path={pathname}
        id="main-content"
        tabIndex={-1}
        className="flex-1"
      >
        <Suspense
          fallback={
            <section className="site-container heritage-section">
              <p role="status">Loading library information…</p>
            </section>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalogue" element={<CataloguePage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/events" element={<NewsPage />} />
            <Route path="/events/:slug" element={<NewsArticle />} />
            {pageLinks
              .filter(
                ([, path]) =>
                  path !== '/catalogue' &&
                  path !== '/events' &&
                  path !== '/calendar',
              )
              .map(([title, path]) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    path === '/digital-transformation' ? (
                      <DigitalTransformationPage />
                    ) : path === '/who-we-are' ? (
                      <WhoWeArePage />
                    ) : path === '/about' ? (
                      <HeritagePage />
                    ) : path === '/leadership' ? (
                      <LeadershipPage />
                    ) : path === '/feedback' ? (
                      <FeedbackPage />
                    ) : path === '/administration' ? (
                      <AdministrationPage />
                    ) : path === '/administration/organizational-structure' ? (
                      <OrganizationPage />
                    ) : path.startsWith('/administration/') ||
                      [
                        '/islamabad-public-library',
                        '/community-libraries',
                        '/messages',
                        '/calendar',
                        '/site-directory',
                        '/privacy',
                        '/accessibility',
                      ].includes(path) ? (
                      <AdditionalPage path={path} title={title} />
                    ) : (
                      <LibraryPage path={path} title={title} />
                    )
                  }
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
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <MotionProvider>
      <SiteApp />
    </MotionProvider>
  )
}
