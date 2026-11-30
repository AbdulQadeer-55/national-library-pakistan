import CalendarPage from '@/pages/calendar/CalendarPage'
import { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/pages/home/HomePage'
import CataloguePage from '@/pages/catalogue/CataloguePage'
import LibraryPage from '@/pages/shared/LibraryPage'
import { pageLinks } from '@/data/navigation'
import './styles/phase4.css'
import './styles/heritage.css'
import './styles/photo-editorial.css'
import './styles/heritage-premium.css'
import { HeritagePage, LeadershipPage } from '@/pages/shared/HeritagePages'
import { AdditionalPage, AdministrationPage } from '@/pages/shared/AdditionalPages'
import FeedbackPage from '@/pages/shared/FeedbackPage'
import { NewsPage, NewsArticle } from '@/pages/news/NewsPages'
export default function App(){
 const {pathname}=useLocation()
 useEffect(()=>{window.scrollTo(0,0);document.title=(pathname.startsWith('/events/')?'News & events':pageLinks.find(([,p])=>p===pathname)?.[0]||'Home')+' | National Library of Pakistan'},[pathname])
 return <div className="min-h-screen flex flex-col"><Header/><main id="main-content" tabIndex={-1} className="flex-1"><Routes><Route path="/" element={<HomePage/>}/><Route path="/catalogue" element={<CataloguePage/>}/><Route path="/calendar" element={<CalendarPage/>}/><Route path="/events" element={<NewsPage/>}/><Route path="/events/:slug" element={<NewsArticle/>}/>{pageLinks.filter(([,path])=>path!=='/catalogue'&&path!=='/events'&&path!=='/calendar').map(([title,path])=><Route key={path} path={path} element={path==='/about'?<HeritagePage/>:path==='/leadership'?<LeadershipPage/>:path==='/feedback'?<FeedbackPage/>:path==='/administration'?<AdministrationPage/>:path.startsWith('/administration/')||['/islamabad-public-library','/community-libraries','/messages','/calendar','/site-directory','/privacy','/accessibility'].includes(path)?<AdditionalPage path={path} title={title}/>:<LibraryPage path={path} title={title}/>}/>)}<Route path="*" element={<section className="site-container py-20"><h1 className="text-5xl mb-6">Page not found</h1><Link to="/" className="primary-button">Return to homepage</Link></section>}/></Routes></main><Footer/></div>
}
