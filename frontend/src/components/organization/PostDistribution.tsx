import { payScales } from '@/data/organization'
import type { ListedPost } from '@/data/organization'

export function summarizePosts(posts: readonly ListedPost[]) {
  return payScales.map((scale) => ({
    scale,
    count: posts.reduce((sum, post) => (post.scale === scale ? sum + post.count : sum), 0),
  }))
}

/** One square for every listed post, so thirty posts can be counted by eye. */
export default function PostDistribution({ posts }: { posts: readonly ListedPost[] }) {
  if (!posts.length) return <p>Counts by designation and pay scale are not available.</p>
  const bands = summarizePosts(posts).reverse()
  const total = bands.reduce((sum, band) => sum + band.count, 0)
  return (
    <div className="post-count">
      <figure>
        <figcaption>Listed posts by basic pay scale, {total} total</figcaption>
        <ul>
          {bands.map(({ scale, count }) => (
            <li key={scale} data-reveal>
              <span className="scale" data-scale={scale}>BS-{scale}</span>
              <span className="squares" aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} data-scale={scale} />)}</span>
              <b>{count}<span className="sr-only"> listed posts</span></b>
            </li>
          ))}
        </ul>
        <p className="small">Counts come from the organogram’s separate list of posts. They do not show which posts are currently occupied.</p>
      </figure>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Posts by designation">
        <table>
          <caption>Listed posts by designation</caption>
          <thead><tr><th scope="col">Designation</th><th scope="col">Pay scale</th><th scope="col">Posts</th></tr></thead>
          <tbody>
            {posts.map(({ designation, scale, count }) => (
              <tr key={designation + scale}><th scope="row">{designation}</th><td>BS-{scale}</td><td>{count}</td></tr>
            ))}
          </tbody>
          <tfoot><tr><th scope="row" colSpan={2}>Total listed posts</th><td>{total}</td></tr></tfoot>
        </table>
      </div>
    </div>
  )
}
