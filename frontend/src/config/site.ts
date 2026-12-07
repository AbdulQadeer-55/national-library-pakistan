export const siteConfig = {
  name: 'National Library of Pakistan',
  shortName: 'NLP',
  division: 'National Heritage & Culture Division',
  government: 'Government of Pakistan',

  url: 'https://nlp.gov.pk',
  catalogueUrl: 'https://nlp.slims.pk',
  mapUrl: 'https://share.google/SUWX5HHf9p5I9tfzu',

  developer: {
    name: 'Abdul Qadeer',
    designation: 'Computer Programmer (BPS-17)',
    section: 'Computer Section',
    responsibility: 'IT Section Incharge',
  },

  colors: {
    primary: '#146B52',
    secondary: '#249D78',
    surface: '#E5F4EE',
    white: '#FFFFFF',
    dark: '#172D27',
  },

  languages: [
    { code: 'en', label: 'English', direction: 'ltr' },
    { code: 'ur', label: 'اردو', direction: 'rtl' },
  ],
} as const
