import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkle, Star } from 'lucide-react'
import LandmarkArt from '@/components/landmarks/LandmarkArt'
import { Button, Cta, PhotoBand, Trail } from '@/components/ui/Kit'
import { Photo } from '@/components/ui/Photo'
import { themeStyle } from '@/components/ui/RegionCard'
import Slideshow from '@/components/ui/Slideshow'
import { catalogueSearch } from '@/config/site'
import { cultures, culturePath } from '@/data/cultures'
import { landmarkFor } from '@/data/landmarks'
import type { Culture } from '@/data/cultures'
import { regionPicture, regionPictures } from '@/data/pictures'
import { Rise, useScrollStage } from '@/motion/Stage'

export default function CulturePage({ culture }: { culture: Culture }) {
  const words = useRef<HTMLElement>(null)
  useScrollStage(words)
  const next = cultures[(cultures.indexOf(culture) + 1) % cultures.length]
  const photo = regionPicture(culture.slug, 'landmark')
  const landmark = landmarkFor(culturePath(culture.slug))
  const people = regionPicture(culture.slug, 'people') ?? regionPicture(culture.slug, 'craft')
  const wide = regionPicture(culture.slug, 'wide')
  return (
    <div className="culture" style={themeStyle(culture)}>
      <section className="culture-head">
        <div className="wrap">
          <Trail crumbs={[['Cultures', '/cultures']]} here={culture.name} />
          <Rise as="h1" text={culture.name} />
          <p className="lead">{culture.summary}</p>
          <figure className="culture-landmark"><LandmarkArt slug={culture.slug} /><figcaption>{landmark?.place}</figcaption></figure>
        </div>
      </section>
      {photo && <PhotoBand picture={photo} eager />}

      <section className="culture-overview" data-tab="Overview" tabIndex={-1} ref={words}>
        <div className="wrap">
          <p className="culture-urdu" lang="ur" dir="rtl">{culture.urdu}</p>
          <div>
            <h2>{culture.headline}</h2>
            <p>{culture.statement.split(' ').map((word, i) => <span data-fill key={i}>{word} </span>)}</p>
            <Button to={catalogueSearch(culture.search)}>Find its books</Button>
          </div>
        </div>
      </section>

      <section className="culture-crafts" data-tab="Crafts" tabIndex={-1}>
        <div className="culture-panel">
          <Rise text="Made by hand" />
          <ul>{culture.crafts.map((item) => <li key={item.title} data-reveal><i aria-hidden="true"><Star size={20} /></i><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
          <div className="culture-cloth" aria-hidden="true" />
          <p className="small">{culture.patternNote} The pattern here is a new drawing inspired by it.</p>
        </div>
      </section>

      <section className="culture-photos" data-tab="Photographs" tabIndex={-1}>
        <div className="wrap"><Slideshow label={`Photographs of ${culture.name}`} pictures={regionPictures(culture.slug).slice(1)} /></div>
      </section>

      <section className="culture-line" data-tab="Literature" tabIndex={-1}>
        <div className="wrap">
          <div><Rise text="Voices on the page" /></div>
          <ol className="steps">{culture.literature.map((item) => <li key={item.title} data-reveal><i aria-hidden="true"><Sparkle size={20} fill="currentColor" /></i><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="culture-spaces" data-tab="Places" tabIndex={-1}>
        <div className="wrap">
          <h2>Places that remember</h2>
          <dl>
            {culture.places.map((item) => <div key={item.title} data-reveal><dt>{item.title}</dt><dd>{item.text}</dd></div>)}
            <div data-reveal><dt>Peoples and languages</dt><dd>{culture.peoples.join(', ')}</dd></div>
          </dl>
        </div>
      </section>

      <section className="culture-music" data-tab="Music" tabIndex={-1}>
        <div className="wrap">
          <div className="round-photo" data-reveal><Photo picture={people} pattern={culture.slug} sizes="(max-width: 900px) 92vw, 38vw" /></div>
          <div>
            <h2>Music and gathering</h2>
            {culture.music.map((item) => <p key={item.title} data-reveal><strong className="serif">{item.title}</strong>{item.text}</p>)}
          </div>
        </div>
      </section>

      {wide && <Cta picture={wide} title={`Read ${culture.name}`} text="Books, poetry and scholarship from the region, in the Library’s online catalogue." to={catalogueSearch(culture.search)} button="Search" />}
      <Link className="culture-next" data-cursor="Next" to={culturePath(next.slug)} style={themeStyle(next)}>
        <span className="wrap"><small>Next region</small><strong>{next.name}</strong><i aria-hidden="true"><ArrowRight size={26} /></i></span>
      </Link>
    </div>
  )
}
