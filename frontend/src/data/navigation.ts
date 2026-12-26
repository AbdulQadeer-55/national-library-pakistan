import { sections } from './sections'
import { cultures, culturePath } from './cultures'
type NavLink = readonly [string, string]
type Column = { heading: string; links: readonly NavLink[]; featured?: boolean }
const cultureLinks: readonly NavLink[] = cultures.map(({name,slug})=>[name,culturePath(slug)] as const)
const groups: { title: string; columns: readonly Column[] }[] = [
 {title:'Collections',columns:[
  {heading:'Search and browse',links:[['Online catalogue','/catalogue'],['The collections','/collections'],['National bibliography','/bibliography'],['New arrivals','/new-arrivals']]},
  {heading:'Treasures',links:[['Manuscripts','/manuscripts'],['Rare books','/rare-books'],['Newspapers & periodicals','/newspapers']]}
 ]},
 {title:'Services',columns:[
  {heading:'For readers',links:[['Membership portal','/membership'],['Children’s library','/children-library'],['Library rules','/rules'],['Feedback & complaints','/feedback']]},
  {heading:'For publishers',links:[['ISBN agency','/isbn'],['Legal deposit','/legal-deposit'],['Library rates','/library-rates'],['Forms & downloads','/downloads']]}
 ]},
 {title:'Visit',columns:[
  {heading:'Plan a visit',links:[['Contact & opening hours','/contact'],['Inside the building','/infrastructure'],['News & events','/events'],['2027 calendar','/calendar']]},
  {heading:'Other libraries',links:[['Islamabad Public Library','/islamabad-public-library'],['Community libraries','/community-libraries'],['Library directory','/library-directory']]}
 ]},
 {title:'Cultures',columns:[
  {heading:'Cultures of Pakistan',links:[['All regions','/cultures'],...cultureLinks]}
 ]},
 {title:'About',columns:[
  {heading:'The institution',links:[['Who we are','/who-we-are'],['Our history','/about'],['Functions','/functions'],['Leadership','/leadership'],['Director General office','/dg-office']]},
  {heading:'How we work',links:[['Departments','/administration'],['Organogram','/administration/organizational-structure'],['Digital transformation','/digital-transformation'],['Website developer','/developer'],['Careers','/careers']]}
 ]}
]
// Keep the canonical route names stable for the page title and content components.
const canonical: readonly NavLink[] = [ ['Online catalogue','/catalogue'], ['Collections & resources','/collections'], ['National bibliography','/bibliography'], ['New arrivals','/new-arrivals'], ['Manuscripts','/manuscripts'], ['Rare books','/rare-books'], ['Newspapers & periodicals','/newspapers'], ['Membership portal','/membership'], ['Website developer','/developer'], ['Photo credits','/photo-credits'], ['Infrastructure','/infrastructure'], ['Library rules','/rules'], ['Children library','/children-library'], ['Library directory','/library-directory'], ['Islamabad public library','/islamabad-public-library'], ['Community libraries','/community-libraries'], ['ISBN agency','/isbn'], ['Legal deposit','/legal-deposit'], ['Library rates','/library-rates'], ['Forms & downloads','/downloads'], ['Feedback & complaints','/feedback'], ['Our history','/about'], ['Who we are','/who-we-are'], ['Digital transformation','/digital-transformation'],  ['Functions','/functions'], ['Leadership','/leadership'], ['Administration','/administration'], ['Organizational Structure','/administration/organizational-structure'], ['Director General office','/dg-office'], ['News & events','/events'], ['Event calendar','/calendar'], ['Messages','/messages'], ['Careers','/careers'], ['Contact us','/contact'], ['Important links','/quick-links'], ['Site directory','/site-directory'], ['Privacy information','/privacy'], ['Accessibility information','/accessibility'], ['Cultures of Pakistan','/cultures'], ...cultureLinks ]
export const pageLinks: readonly NavLink[] = [...canonical,...sections.map(([name,slug])=>[name,`/administration/${slug}`] as const)]
const valid = new Set(pageLinks.map(([,path])=>path))
export const navigation = groups.map(group=>({ ...group,columns:group.columns.map(column=>({...column,links:column.links.filter(([,path])=>valid.has(path))})),links:group.columns.flatMap(column=>column.links).filter(([,path])=>valid.has(path)) }))
