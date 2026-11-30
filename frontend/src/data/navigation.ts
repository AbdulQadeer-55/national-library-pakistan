export const navigation = [
  { title: 'Research & find', links: [ ['Online catalogue','/catalogue'], ['Collections & resources','/collections'], ['National bibliography','/bibliography'], ['New arrivals','/new-arrivals'], ['Manuscripts','/manuscripts'] ] },
  { title: 'Visit & membership', links: [ ['Membership','/membership'], ['Infrastructure','/infrastructure'], ['Library rules','/rules'], ['Children library','/children-library'], ['Library directory','/library-directory'] ] },
  { title: 'Services', links: [ ['ISBN agency','/isbn'], ['Legal deposit','/legal-deposit'], ['Library rates','/library-rates'], ['Forms & downloads','/downloads'] ] },
  { title: 'About us', links: [ ['About NLP','/about'], ['Functions','/functions'], ['Leadership','/leadership'], ['Administration','/administration'], ['Director General office','/dg-office'], ['News & events','/events'], ['Careers','/careers'], ['Contact us','/contact'], ['Important links','/quick-links'] ] },
] as const
export const pageLinks = navigation.flatMap(group => [...group.links] as readonly (readonly [string,string])[])
