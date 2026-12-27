import { pageLinks } from './navigation'

// Search visitor vocabulary as well as official page names. Canonical routes
// remain the source of truth, so search cannot point at an unsupported page.
const keywords: Record<string, string> = {
  '/catalogue': 'books book author title opac slims search research',
  '/collections':
    'books resources newspapers journals theses holdings statistics',
  '/bibliography': 'publications published editions years archive',
  '/contact':
    'opening hours time timings reception security emergency holiday telephone phone email address visit directions location map google maps',
  '/infrastructure': 'building facilities auditorium floor rooms seats visit',
  '/isbn': 'publishers publishing book number registration application forms',
  '/legal-deposit':
    'publisher publications copyright copies books newspapers deposit',
  '/manuscripts': 'rare books handwritten catalogue pdf heritage',
  '/membership': 'join register account card apply application member login sign in reader borrow',
  '/rare-books': 'antique old books special collections gazette census theses microfiche',
  '/newspapers': 'serials periodicals magazines journals press archive gazette',
  '/developer': 'abdul qadeer computer programmer website it section',
  '/photo-credits': 'images photographs licence attribution',
  '/cultures/islamabad': 'culture capital faisal mosque margalla lok virsa',
  '/administration/organizational-structure': 'organogram organization chart hierarchy posts bps',
  '/downloads': 'pdf forms documents application registration',
  '/library-rates': 'procurement conversion quarterly notices currency books',
  '/feedback': 'complaint complaints suggestion enquiry help support report',
  '/events': 'news stories activities archive programme programs',
  '/calendar': 'dates events observances annual programme programs',
  '/cultures': 'culture heritage provinces regions crafts languages music festivals',
  '/cultures/punjab': 'culture phulkari multan lahore saraiki bulleh shah waris',
  '/cultures/sindh': 'culture ajrak ralli mohenjo daro latif bhittai sindhi',
  '/cultures/balochistan': 'culture balochi brahui embroidery mehrgarh quetta',
  '/cultures/khyber-pakhtunkhwa': 'culture kpk kp pashto peshawar swat kalash chitral',
  '/cultures/gilgit-baltistan': 'culture gb hunza balti skardu shina burushaski',
  '/cultures/azad-jammu-kashmir': 'culture ajk kashmiri pahari neelum sharda shawl',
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
  const phrase = terms.join(' ')
  return pageLinks
    .flatMap((page) => {
      const [name, path] = page
      const title = normalize(name)
      const content = normalize(`${name} ${path} ${keywords[path] || ''}`)
      if (!terms.every((term) => content.includes(term))) return []
      const score = title === phrase ? 100 : title.startsWith(phrase) ? 80 : title.includes(phrase) ? 60 :
        terms.filter((term) => title.includes(term)).length * 10
      return [{ page, score }]
    })
    .sort((a, b) => b.score - a.score)
    .map(({ page }) => page)
}
