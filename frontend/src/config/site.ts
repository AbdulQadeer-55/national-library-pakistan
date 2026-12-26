export const siteConfig = {
  name: 'National Library of Pakistan',
  shortName: 'NLP',
  division: 'National Heritage & Culture Division',
  government: 'Government of Pakistan',

  url: 'https://nlp.gov.pk',
  catalogueUrl: 'https://nlp.slims.pk',
  memberUrl: 'https://nlp.slims.pk/index.php?p=member',
  mapUrl: 'https://share.google/SUWX5HHf9p5I9tfzu',

  developer: {
    name: 'Abdul Qadeer',
    designation: 'Computer Programmer (BPS-17)',
    section: 'Computer Section',
    responsibility: 'IT Section Incharge',
  },


  languages: [
    { code: 'en', label: 'English', direction: 'ltr' },
    { code: 'ur', label: 'اردو', direction: 'rtl' },
  ],
} as const

export function catalogueSearch(keywords: string) {
  const url = new URL('/index.php', siteConfig.catalogueUrl)
  url.searchParams.set('keywords', keywords.trim())
  url.searchParams.set('search', 'search')
  return url.toString()
}
