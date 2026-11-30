import { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/pages/home/HomePage'
import CataloguePage from '@/pages/catalogue/CataloguePage'
import LibraryPage from '@/pages/shared/LibraryPage'
import { pageLinks } from '@/data/navigation'
import './styles/phase4.css'
export default function App(){
 const {pathname}=useLocation()
 useEffect(()=>{window.scrollTo(0,0);document.title=(pageLinks.find(([,p])=>p===pathname)?.[0]||'Home')+' | National Library of Pakistan'},[pathname])
 return <div className="min-h-screen flex flex-col"><Header/><main id="main-content" tabIndex={-1} className="flex-1"><Routes><Route path="/" element={<HomePage/>}/><Route path="/catalogue" element={<CataloguePage/>}/>{pageLinks.filter(([,path])=>path!=='/catalogue').map(([title,path])=><Route key={path} path={path} element={<LibraryPage path={path} title={title}/>}/>)}<Route path="*" element={<section className="site-container py-20"><h1 className="text-5xl mb-6">Page not found</h1><Link to="/" className="primary-button">Return to homepage</Link></section>}/></Routes></main><Footer/></div>
}
