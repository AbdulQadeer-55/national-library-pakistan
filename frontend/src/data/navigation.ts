import { sections } from './sections'
type NavLink = readonly [string, string]
type Column = { heading: string; links: readonly NavLink[]; featured?: boolean }
const groups: { title: string; columns: readonly Column[] }[] = [
 {title:'Research & find',columns:[
  {heading:'Search in…',featured:true,links:[['Online catalogue','/catalogue'],['Collections & resources','/collections'],['National bibliography','/bibliography'],['New arrivals','/new-arrivals']]},
  {heading:'Start your research',links:[['Manuscripts','/manuscripts'],['Digital Information Division','/administration/digital-information'],['National library directory','/library-directory']]},
  {heading:'For publishers',links:[['ISBN agency','/isbn'],['Legal deposit','/legal-deposit'],['Library rates','/library-rates'],['Forms & downloads','/downloads']]}
 ]},
 {title:'Visits & membership',columns:[
  {heading:'Plan your visit',links:[['Contact & opening hours','/contact'],['Library infrastructure','/infrastructure'],['Children’s library','/children-library']]},
  {heading:'Membership',links:[['Become a member','/membership'],['Library rules','/rules'],['Reader services','/administration/reader-services']]},
  {heading:'Libraries & assistance',links:[['Islamabad public library','/islamabad-public-library'],['Community libraries','/community-libraries'],['Feedback & complaints','/feedback']]}
 ]},
 {title:'Discover & admire',columns:[
  {heading:'Discover our heritage',featured:true,links:[['Our story','/about'],['Collections & resources','/collections'],['Manuscripts','/manuscripts']]},
  {heading:'The library in action',links:[['News & events','/events'],['Annual events calendar','/calendar'],['New arrivals','/new-arrivals']]},
  {heading:'Preserving knowledge',links:[['Conservation section','/administration/conservation'],['Digital Information Division','/administration/digital-information'],['National bibliography','/bibliography']]}
 ]},
 {title:'About us',columns:[
  {heading:'Who we are',links:[['Who we are','/who-we-are'],['Our history','/about'],['Functions & responsibilities','/functions'],['Leadership','/leadership'],['Administration & departments','/administration'],['Director General office','/dg-office']]},
  {heading:'Information for…',links:[['Digital transformation','/digital-transformation'],['Website design & development','/website-design-development'],['Publishers','/isbn'],['News & media','/events'],['Official messages','/messages'],['Careers','/careers'],['Important links','/quick-links']]},
  {heading:'Public information',links:[['Contact directory','/contact'],['Feedback & complaints','/feedback'],['Site directory','/site-directory'],['Privacy information','/privacy'],['Accessibility information','/accessibility']]}
 ]}
]
// Keep the canonical route names stable for the page title and content components.
const canonical: readonly NavLink[] = [ ['Online catalogue','/catalogue'], ['Collections & resources','/collections'], ['National bibliography','/bibliography'], ['New arrivals','/new-arrivals'], ['Manuscripts','/manuscripts'], ['Membership','/membership'], ['Infrastructure','/infrastructure'], ['Library rules','/rules'], ['Children library','/children-library'], ['Library directory','/library-directory'], ['Islamabad public library','/islamabad-public-library'], ['Community libraries','/community-libraries'], ['ISBN agency','/isbn'], ['Legal deposit','/legal-deposit'], ['Library rates','/library-rates'], ['Forms & downloads','/downloads'], ['Feedback & complaints','/feedback'], ['About NLP','/about'], ['Who we are','/who-we-are'], ['Digital transformation','/digital-transformation'], ['Website design & development','/website-design-development'], ['Functions','/functions'], ['Leadership','/leadership'], ['Administration','/administration'], ['Director General office','/dg-office'], ['News & events','/events'], ['Event calendar','/calendar'], ['Messages','/messages'], ['Careers','/careers'], ['Contact us','/contact'], ['Important links','/quick-links'], ['Site directory','/site-directory'], ['Privacy information','/privacy'], ['Accessibility information','/accessibility'] ]
export const pageLinks: readonly NavLink[] = [...canonical,...sections.map(([name,slug])=>[name,`/administration/${slug}`] as const)]
const valid = new Set(pageLinks.map(([,path])=>path))
export const navigation = groups.map(group=>({ ...group,columns:group.columns.map(column=>({...column,links:column.links.filter(([,path])=>valid.has(path))})),links:group.columns.flatMap(column=>column.links).filter(([,path])=>valid.has(path)) }))
