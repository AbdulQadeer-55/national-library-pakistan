import { landmarkUrl, landmarks } from '@/data/landmarks'

/**
 * A landmark stands up from an open book while a page is on its way. With no
 * landmark named, it leafs through all of them. The same markup is in
 * index.html, and its styles are in public/styles/loader.css.
 */
export default function PopUpBook({ slug }: { slug?: string }) {
  const pages = slug ? [slug] : landmarks.map((landmark) => landmark.slug)
  return (
    <div className="pop-book" data-single={Boolean(slug)} aria-hidden="true">
      <div className="pop-book-pages"><i /><i /></div>
      {pages.map((page, i) => <img key={page} src={landmarkUrl(page)} alt="" width={300} height={260} style={{ animationDelay: `${i * 1.3}s` }} />)}
    </div>
  )
}
