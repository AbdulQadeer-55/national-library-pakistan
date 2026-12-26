import RegionCard from '@/components/ui/RegionCard'
import { PageHead } from '@/components/ui/Kit'
import { cultures } from '@/data/cultures'

export default function CulturesPage() {
  return (
    <div className="cultures">
      <PageHead title="Seven regions, one shared shelf" here="Cultures of Pakistan" lead="Each has its own languages, poets, colours and stitches. Step into any of them, then find its books in the catalogue." />
      <ul className="wrap region-grid">
        {cultures.map((culture) => <li key={culture.slug} data-reveal><RegionCard culture={culture} level={2} /></li>)}
      </ul>
    </div>
  )
}
