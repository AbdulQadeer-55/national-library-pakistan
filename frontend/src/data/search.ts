import { pageLinks } from './navigation'

// Search visitor vocabulary as well as official page names. Canonical routes
// remain the source of truth, so search cannot point at an unsupported page.
const keywords: Record<string, string> = {
  '/catalogue': 'books book author title opac slims search research',
  '/collections':
    'books resources newspapers journals theses holdings statistics',
  '/bibliography': 'publications published editions years archive',
  '/membership': 'join register registration application reader card fee',
  '/contact':
    'opening hours telephone phone email address visit directions location',
  '/infrastructure': 'building facilities auditorium floor rooms seats visit',
  '/isbn': 'publishers publishing book number registration application forms',
  '/legal-deposit':
    'publisher publications copyright copies books newspapers deposit',
  '/manuscripts': 'rare books handwritten catalogue pdf heritage',
  '/downloads': 'pdf forms documents application registration',
  '/library-rates': 'procurement conversion quarterly notices currency books',
  '/feedback': 'complaint complaints suggestion enquiry help support report',
  '/events': 'news stories activities archive programme programs',
  '/calendar': 'dates events observances annual programme programs',
  '/accessibility': 'disability access assistive keyboard support',
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-/]+/g, ' ')
    .trim()
}

export function searchPages(query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return pageLinks.filter(([name, path]) => {
    const content = normalize(`${name} ${path} ${keywords[path] || ''}`)
    return terms.every((term) => content.includes(term))
  })
}
