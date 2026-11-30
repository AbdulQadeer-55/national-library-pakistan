export const siteConfig = {
  name: 'National Library of Pakistan',
  shortName: 'NLP',
  division: 'National Heritage & Culture Division',
  government: 'Government of Pakistan',

  url: 'https://nlp.gov.pk',
  catalogueUrl: 'https://nlp.slims.pk',

  developer: {
    name: 'Abdul Qadeer',
    designation: 'Computer Programmer (BPS-17)',
    section: 'Computer Section',
    responsibility: 'IT Section Incharge',
  },

  colors: {
    primary: '#01411C',
    secondary: '#A9CDB4',
    surface: '#E4EBE4',
    white: '#FFFFFF',
    dark: '#111111',
  },

  languages: [
    { code: 'en', label: 'English', direction: 'ltr' },
    { code: 'ur', label: 'اردو', direction: 'rtl' },
  ],
} as const
