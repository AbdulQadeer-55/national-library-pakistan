import { sections } from './sections'
export const navigation = [
  { title: 'Research & find', links: [ ['Online catalogue','/catalogue'], ['Collections & resources','/collections'], ['National bibliography','/bibliography'], ['New arrivals','/new-arrivals'], ['Manuscripts','/manuscripts'] ] },
  { title: 'Visit & membership', links: [ ['Membership','/membership'], ['Infrastructure','/infrastructure'], ['Library rules','/rules'], ['Children library','/children-library'], ['Library directory','/library-directory'], ['Islamabad public library','/islamabad-public-library'], ['Community libraries','/community-libraries'] ] },
  { title: 'Services', links: [ ['ISBN agency','/isbn'], ['Legal deposit','/legal-deposit'], ['Library rates','/library-rates'], ['Forms & downloads','/downloads'], ['Feedback & complaints','/feedback'] ] },
  { title: 'About us', links: [ ['About NLP','/about'], ['Functions','/functions'], ['Leadership','/leadership'], ['Administration','/administration'], ['Director General office','/dg-office'], ['News & events','/events'], ['Event calendar','/calendar'], ['Messages','/messages'], ['Careers','/careers'], ['Contact us','/contact'], ['Important links','/quick-links'], ['Site directory','/site-directory'], ['Privacy information','/privacy'], ['Accessibility information','/accessibility'] ] },
] as const
export const pageLinks: readonly (readonly [string,string])[] = [...navigation.flatMap(group => [...group.links] as readonly (readonly [string,string])[]), ...sections.map(([name,slug]) => [name, `/administration/${slug}`] as const)]
