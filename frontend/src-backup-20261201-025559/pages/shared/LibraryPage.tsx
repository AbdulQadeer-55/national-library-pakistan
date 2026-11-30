import LibraryPhoto from '@/components/media/LibraryPhoto'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AboutPage, InfrastructurePage, CollectionsPage, BibliographyPage, MembershipPage, ISBNPage, ContactPage, DownloadsPage } from './ServicePages'
import { navigation } from '@/data/navigation'
import { officers } from '@/data/library'
const descriptions: Record<string,string> = {
 '/about':'Preserving the knowledge and literary heritage of Pakistan.', '/collections':'Explore the national collection and its published heritage.', '/membership':'Find out how to register as a library member.', '/isbn':'Publisher registration and ISBN allocation in Pakistan.', '/bibliography':'Browse the national record of Pakistani publications.', '/contact':'Get in touch with the National Library of Pakistan.'
}
const departments = [['Administration',['Director General','Director (Technical)','Administration Section','Cash & Accounts Section']],['Technical Services Wing',['National Bibliographical Unit','Serial Division','Delivery of Books and Newspapers Branch','Collection Development Section','ISBN Agency','Conservation Section']],['Readers Services Wing',['Reader Services','Record Creation Section','Digital Information Division','Computer Section','Rare Books, Manuscripts & Non-books Section']]] as const
const functions = ['Serve as legal depository for Pakistani publications.','Preserve national literary heritage.','Compile and publish the Pakistan National Bibliography.','Serve as a national and international book exchange centre.','Serve as the ISBN agency for Pakistan.','Represent Pakistan at relevant international forums.','Promote resource sharing and bibliographic standards.','Organize training, workshops, conferences and seminars.','Extend professional advisory services to libraries.','Collect significant works including scientific and technical material.','Provide reference and research services to ministerial libraries.','Provide library services to citizens and foreigners residing in Islamabad.']
function Items({items}:{items:readonly string[]}){return <ul>{items.map(x=><li key={x}>{x}</li>)}</ul>}
function Legacy({path,label}:{path:string;label:string}){return <a className="primary-button" href={`https://nlp.gov.pk/${path}`} target="_blank" rel="noopener noreferrer">{label}<ArrowRight size={18}/></a>}
function Picture({name,alt}:{name:string;alt:string}){return <img className="nlp-content-image" src={`/images/${name}.jpg`} alt={alt}/>}
function Content({path}:{path:string}){
 switch(path){
 case '/about':return <AboutPage/>
 case '/functions':return <><h2>Functions of the National Library</h2><Items items={functions}/><Legacy path="activities.html" label="Original functions page"/></>
 case '/infrastructure':return <InfrastructurePage/>
 case '/collections':return <CollectionsPage/>
 case '/administration':return <>{departments.map(([name,items])=><section key={name}><h2>{name}</h2><Items items={items}/></section>)}</>
 case '/leadership':return <><p className="nlp-note">Profiles reproduced from the supplied website screenshot. Confirm current officeholders before publication.</p><div className="nlp-portrait-grid">{officers.map(([key,name,role])=><article key={key} className="nlp-portrait"><img src={`/images/${key}.jpg`} alt=""/><h3>{name}</h3><p>{role}</p></article>)}</div></>
 case '/bibliography':return <BibliographyPage/>
 case '/manuscripts':return <><Picture name="manuscript" alt="Manuscript collection preview"/><h2>Manuscript collection</h2><p>The existing website lists approximately 580 manuscripts.</p><h2>Explore the art of historical manuscripts</h2><p>These historical examples illustrate manuscript traditions; they are not confirmed National Library holdings.</p><div className="nlp-photo-grid"><LibraryPhoto path="manuscripts/shahnameh-folio.webp" alt="Illustrated Shahnameh folio" contain/><LibraryPhoto path="manuscripts/safavid-frontispiece.webp" alt="Illuminated Safavid manuscript opening pages" contain/></div><Legacy path="manualscript.html" label="View manuscript list and download"/></>
 case '/membership':return <MembershipPage/>
 case '/rules':return <><h2>Library rules and guidelines</h2><p>Review the published membership and library usage rules before visiting.</p><Legacy path="downloads/membership_rules.pdf" label="Read official rules"/></>
 case '/isbn':return <ISBNPage/>
 case '/legal-deposit':return <><h2>Preserving published heritage</h2><p>The supplied About page identifies the Copyright Ordinance 1962 and its 1992 amendment as the basis for legal deposit. The existing legal deposit guidance specifies delivery of books within 30 days and periodicals and newspapers upon publication. Confirm requirements with the responsible section.</p><Link to="/contact">Contact the library</Link><Legacy path="legal_deposit.html" label="Official legal deposit guidance"/></>
 case '/contact':return <ContactPage/>
 case '/dg-office':return <><h2>Director General office</h2><p>Telephone: <a href="tel:+92519202549">+92 51 9202549</a></p><p>Email: <a href="mailto:directorgeneral@nlp.gov.pk">directorgeneral@nlp.gov.pk</a></p><Link to="/leadership">View leadership profiles</Link></>
 case '/careers':return <><h2>Job opportunities</h2><p>Check the current official recruitment announcements. No vacancies were shown in the supplied screenshot.</p><Legacy path="career.html" label="Check official vacancies"/></>
 case '/events':return <><h2>News and events</h2><p>Visit the existing events page for current announcements. Past events in the supplied source include Allama Iqbal Day and Quaid Day in 2025.</p><Legacy path="news_events.html" label="View official news and events"/></>
 case '/new-arrivals':return <><h2>New arrivals</h2><p>Browse the latest published listings.</p><Legacy path="NewArrivals.html" label="View official new arrivals"/></>
 case '/children-library':return <><Picture name="children" alt="Model Children Library"/><h2>Model Children Library</h2><p>Reading and learning facilities for younger readers.</p><LibraryPhoto path="facilities/young-readers.webp" alt="Children reading books in a library"/><Legacy path="children_library.html" label="Official children library information"/></>
 case '/library-directory':return <><h2>Electronic Directory of Libraries in Pakistan</h2><p>Browse province-wise libraries through the existing visual search interface.</p><Legacy path="visual_search.html" label="Open official library directory"/></>
 case '/library-rates':return <><h2>Library rates for libraries and institutions</h2><p>The supplied screenshot shows a rate notice for 1 October to 31 December 2026. The actual rate amounts were not supplied.</p><Legacy path="library_rates.html" label="Check official library rates"/></>
 case '/downloads':return <DownloadsPage/>
 case '/quick-links':return <><h2>Related institutions</h2><Items items={['Special Investment Facilitation Council','National Heritage & Culture Division','Federal Public Service Commission','Higher Education Commission','Establishment Division','Department of Libraries','Pakistan Citizen Portal']}/><Legacy path="index.html" label="Official website links"/></>
 default:return <p>Contact the library for further details.</p>
 }
}
export default function LibraryPage({path,title}:{path:string;title:string}){const group=navigation.find(g=>g.links.some(([,p])=>p===path));return <><section className="nlp-page-hero"><div className="site-container"><Link to="/" className="underline">Home</Link><span> / {title}</span><h1>{title}</h1>{descriptions[path]&&<p>{descriptions[path]}</p>}</div></section><div className="site-container nlp-page-body"><aside className="nlp-page-side"><strong>{group?.title||'Explore'}</strong>{group?.links.map(([name,url])=><Link key={url} to={url} aria-current={url===path?'page':undefined}>{name}</Link>)}</aside><article className="nlp-content"><Content path={path}/></article></div></>}
