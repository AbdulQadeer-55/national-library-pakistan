import { ExternalLink } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function LibraryMapLink() {
  return (
    <a
      className="library-map-link"
      href={siteConfig.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Google Maps
      <span className="sr-only"> (opens in a new tab)</span>
      <ExternalLink size={16} aria-hidden="true" />
    </a>
  )
}
