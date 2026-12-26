import { Link } from 'react-router-dom'
import CultureCard from '@/components/culture/CultureCard'
import { cultures } from '@/data/cultures'
import { Rise } from '@/motion/Stage'

export default function CulturesPage() {
  return (
    <div className="cultures-page">
      <section className="site-container cultures-mast">
        <nav aria-label="Breadcrumb"><Link to="/">Home</Link> / Cultures</nav>
        <Rise as="h1" text="Six regions, one shared shelf" />
        <p>
          Four provinces, Gilgit-Baltistan and Azad Jammu &amp; Kashmir. Meet the
          crafts, languages, poetry and places that shape Pakistan.
        </p>
      </section>
      <section className="site-container culture-grid" aria-label="Regions">
        {cultures.map((culture) => (
          <CultureCard key={culture.slug} culture={culture} level={2} />
        ))}
      </section>
    </div>
  )
}
