import { Cta, PageHead } from '@/components/ui/Kit'
import RegionCard from '@/components/ui/RegionCard'
import { cultures } from '@/data/cultures'
import { libraryAtDusk } from '@/data/pictures'

export default function CulturesPage() {
  return (
    <div className="cultures">
      <PageHead title="Seven regions, one shared shelf" here="Cultures of Pakistan" lead="Each has its own languages, poets, colours and stitches. Step into any of them, then find its books." />
      <section className="regions-all">
        <ul className="wrap">{cultures.map((culture) => <li key={culture.slug} data-reveal><RegionCard culture={culture} level={2} /></li>)}</ul>
      </section>
      <Cta picture={libraryAtDusk} title="Every language has a place here" text="Search the catalogue for books from your region." to="/catalogue" button="Catalogue" />
    </div>
  )
}
