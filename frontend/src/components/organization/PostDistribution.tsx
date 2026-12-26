import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { payScales } from '@/data/organization'
import type { ListedPost } from '@/data/organization'
import { useMotionPreferences } from '@/motion/preferences'

export function summarizePosts(posts: readonly ListedPost[]) {
  return payScales.map((scale) => ({
    scale,
    count: posts.reduce(
      (sum, post) => (post.scale === scale ? sum + post.count : sum),
      0,
    ),
  }))
}

export default function PostDistribution({
  posts,
}: {
  posts: readonly ListedPost[]
}) {
  const distribution = summarizePosts(posts)
  const total = distribution.reduce((sum, band) => sum + band.count, 0)
  const figure = useRef<HTMLElement>(null)
  const { reduced } = useMotionPreferences()
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const element = figure.current
    if (!element || revealed || reduced || !('IntersectionObserver' in window))
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [reduced, revealed])

  return (
    <section
      className="org-section org-distribution"
      aria-labelledby="org-distribution-title"
    >
      <h2 id="org-distribution-title">Distribution of Posts</h2>
      <p>
        Counts come from the organogram’s separate list of posts, not from the
        reporting chart. They do not show which posts are currently occupied.
      </p>
      {posts.length === 0 ? (
        <p className="org-note">
          Counts by designation and pay scale are not available.
        </p>
      ) : (
        <>
          <figure
            className="org-post-chart"
            ref={figure}
            data-revealed={revealed}
          >
            <figcaption>
              Listed posts by basic pay scale · {total} total
            </figcaption>
            <ul role="list">
              {distribution.map(({ scale, count }, index) => (
                <li key={scale} className="org-bar-row">
                  <strong>BS-{scale}</strong>
                  <span className="org-bar-track" aria-hidden="true">
                    <span
                      className="org-bar-fill"
                      style={
                        {
                          '--org-bar-size': `${total ? (count * 100) / total : 0}%`,
                          '--org-bar-index': index,
                        } as CSSProperties
                      }
                    />
                  </span>
                  <span>
                    {count}
                    <span className="sr-only"> listed posts</span>
                  </span>
                </li>
              ))}
            </ul>
          </figure>

          <table className="org-post-table">
            <caption>Listed posts by designation</caption>
            <thead>
              <tr>
                <th scope="col">Designation</th>
                <th scope="col">Pay scale</th>
                <th scope="col">Posts</th>
              </tr>
            </thead>
            <tbody>
              {posts.map(({ designation, scale, count }) => (
                <tr key={designation + scale}>
                  <th scope="row">{designation}</th>
                  <td>BS-{scale}</td>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>
                  Total listed posts
                </th>
                <td>{total}</td>
              </tr>
            </tfoot>
          </table>
        </>
      )}
    </section>
  )
}
