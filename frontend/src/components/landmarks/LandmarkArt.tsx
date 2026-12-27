import { landmarkUrl } from '@/data/landmarks'

/** A drawn landmark. It is decorative: its name is always written beside it. */
export default function LandmarkArt({ slug, lazy = false }: { slug: string; lazy?: boolean }) {
  return <img className="landmark" src={landmarkUrl(slug)} alt="" width={300} height={260} loading={lazy ? 'lazy' : undefined} decoding="async" draggable={false} />
}
