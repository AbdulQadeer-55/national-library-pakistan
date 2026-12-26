import { cultureImages } from '@/data/cultureImages'
import type { CultureShot } from '@/data/cultureImages'

export default function PhotoCredits({ slug, heading = 'Photographs' }: { slug: string; heading?: string }) {
  const shots = cultureImages[slug]
  if (!shots) return null
  return (
    <div className="culture-credits">
      {heading && <h3>{heading}</h3>}
      <ul>
        {(['hero', 'craft', 'people', 'place'] as CultureShot[]).map((shot) => {
          const image = shots[shot]
          return image && (
            <li key={shot}>
              <a href={image.source} target="_blank" rel="noopener noreferrer">{image.alt}</a>
              {' '}by {image.credit},{' '}
              <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">{image.license}</a>.
              Cropped and colour-graded.
            </li>
          )
        })}
      </ul>
    </div>
  )
}
