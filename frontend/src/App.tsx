import { lazy, Suspense, useEffect, useRef } from 'react'
import type { ComponentType } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import PopUpBook from '@/components/ui/PopUpBook'
import PageBar from '@/components/ui/PageBar'
import { cultures, culturePath } from '@/data/cultures'
import { pageLinks } from '@/data/navigation'
import { news } from '@/data/news'
import { sections } from '@/data/sections'
import Cursor from '@/motion/Cursor'
import { Curtain, useCurtain } from '@/motion/Curtain'
import { MotionProvider } from '@/motion/preferences'
import { useMotionSystem } from '@/motion/useMotionSystem'
import HomePage from '@/pages/home/HomePage'

// Everything beyond the homepage loads when it is first opened.
const from = <Name extends string>(load: () => Promise<Record<Name, ComponentType>>, name: Name) =>
  lazy(() => load().then((module) => ({ default: module[name] })))
const about = () => import('@/pages/about/AboutPages')
const services = () => import('@/pages/services/ServicePages')
const visit = () => import('@/pages/visit/VisitPages')
const site = () => import('@/pages/site/SitePages')
const newsPages = () => import('@/pages/news/NewsPages')

const pages: Record<string, ComponentType> = {
  '/catalogue': lazy(() => import('@/pages/collections/CataloguePage')),
  '/collections': lazy(() => import('@/pages/collections/CollectionsPage')),
  '/manuscripts': lazy(() => import('@/pages/collections/ManuscriptsPage')),
  '/rare-books': lazy(() => import('@/pages/collections/RareBooksPage')),
  '/newspapers': lazy(() => import('@/pages/collections/NewspapersPage')),
  '/bibliography': lazy(() => import('@/pages/collections/BibliographyPage')),
  '/new-arrivals': from(services, 'NewArrivalsPage'),
  '/membership': lazy(() => import('@/pages/services/MembershipPage')),
  '/isbn': lazy(() => import('@/pages/services/IsbnPage')),
  '/legal-deposit': from(services, 'LegalDepositPage'),
  '/library-rates': lazy(() => import('@/pages/services/RatesPage')),
  '/downloads': from(services, 'DownloadsPage'),
  '/rules': from(services, 'RulesPage'),
  '/children-library': from(services, 'ChildrenPage'),
  '/feedback': lazy(() => import('@/pages/services/FeedbackPage')),
  '/contact': from(visit, 'ContactPage'),
  '/infrastructure': from(visit, 'BuildingPage'),
  '/community-libraries': from(visit, 'CommunityLibrariesPage'),
  '/islamabad-public-library': from(visit, 'IslamabadPublicLibraryPage'),
  '/library-directory': from(visit, 'LibraryDirectoryPage'),
  '/about': from(about, 'HistoryPage'),
  '/who-we-are': from(about, 'WhoWeArePage'),
  '/functions': from(about, 'FunctionsPage'),
  '/leadership': from(about, 'LeadershipPage'),
  '/dg-office': from(about, 'DirectorGeneralPage'),
  '/digital-transformation': from(about, 'DigitalPage'),
  '/developer': from(about, 'DeveloperPage'),
  '/careers': from(about, 'CareersPage'),
  '/messages': from(about, 'MessagesPage'),
  '/quick-links': from(about, 'LinksPage'),
  '/administration': lazy(() => import('@/pages/administration/UnitPages').then((module) => ({ default: module.AdministrationPage }))),
  '/administration/organizational-structure': lazy(() => import('@/pages/administration/OrganizationPage')),
  '/cultures': lazy(() => import('@/pages/cultures/CulturesPage')),
  '/events': from(newsPages, 'NewsPage'),
  '/calendar': lazy(() => import('@/pages/calendar/CalendarPage')),
  '/site-directory': from(site, 'SiteDirectoryPage'),
  '/privacy': from(site, 'PrivacyPage'),
  '/accessibility': from(site, 'AccessibilityPage'),
  '/photo-credits': from(site, 'PhotoCreditsPage'),
}
const CulturePage = lazy(() => import('@/pages/cultures/CulturePage'))
const UnitPage = lazy(() => import('@/pages/administration/UnitPages').then((module) => ({ default: module.UnitPage })))
const NewsArticle = from(newsPages, 'NewsArticle')
const NotFoundPage = from(site, 'NotFoundPage')

function SiteApp() {
  const location = useLocation()
  const { shown, phase } = useCurtain(location)
  const { pathname } = shown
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
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      previousPath.current = pathname
    }
  }, [pathname])
  return (
    <div className="site">
      <Header />
      <main
        data-path={pathname}
        id="main-content"
        tabIndex={-1}
      >
        <Suspense fallback={<div className="page-loading" role="status"><PopUpBook /><p>Opening the page</p></div>}>
          <Routes location={shown}>
            <Route path="/" element={<HomePage />} />
            {Object.entries(pages).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
            {cultures.map((culture) => (
              <Route key={culture.slug} path={culturePath(culture.slug)} element={<CulturePage key={culture.slug} culture={culture} />} />
            ))}
            {sections.map(([, slug]) => (
              <Route key={slug} path={'/administration/' + slug} element={<UnitPage key={slug} slug={slug} />} />
            ))}
            <Route path="/events/:slug" element={<NewsArticle />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <PageBar path={pathname} />
      <Footer />
      <Curtain phase={phase} path={location.pathname} />
      <Cursor />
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
