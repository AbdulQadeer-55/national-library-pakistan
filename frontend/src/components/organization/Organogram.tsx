import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { SearchField } from '@/components/ui/Kit'
import { mailto, officeContacts } from '@/data/officeContacts'
import { payScales, reportingPath } from '@/data/organization'
import type { OrganizationNode, PayScale } from '@/data/organization'
import { sections } from '@/data/sections'
import { unitPosts } from '@/data/units'
import { getHighlightedNodes, searchHierarchy } from './chartData'

type View = {
  selected: string | null
  /** Posts to keep bright. Everything is bright when this is null. */
  lit: ReadonlySet<string> | null
  onSelect: (id: string) => void
}

const pageFor = (id: string) => {
  const slug = Object.keys(unitPosts).find((key) => unitPosts[key] === id)
  const section = sections.find((item) => item[1] === slug)
  if (section) return { name: section[0], path: '/administration/' + section[1] }
  if (id === 'director-general') return { name: 'Director General office', path: '/dg-office' }
  if (id === 'isbn-training') return { name: 'ISBN agency', path: '/isbn' }
  if (id === 'children-section') return { name: 'Children’s library', path: '/children-library' }
  return undefined
}
const officeFor = (path?: string) => officeContacts.find((office) => office.path === path)

function Scale({ value }: { value: PayScale }) {
  return <span className="scale" data-scale={value}><span className="sr-only">Basic pay scale </span><span aria-hidden="true">BS-</span>{value}</span>
}
function Post({ node, view, rank }: { node: OrganizationNode; view: View; rank: 'chief' | 'director' | 'head' | 'post' }) {
  return (
    <button
      type="button"
      className="post"
      data-rank={rank}
      data-dim={view.lit !== null && !view.lit.has(node.id)}
      aria-pressed={view.selected === node.id}
      onClick={() => view.onSelect(node.id)}
    >
      <strong>{node.unit ?? node.title}</strong>
      {node.unit && <span>{node.title}</span>}
      <Scale value={node.scale} />
      {node.groupedPosts?.map((post) => (
        <span className="post-also" key={post.title + (post.unit ?? '')}>{post.unit ? `${post.title}, ${post.unit}` : post.title} <Scale value={post.scale} /></span>
      ))}
    </button>
  )
}
function Branch({ node, view }: { node: OrganizationNode; view: View }) {
  return (
    <li className="branch" data-leafless={!node.children?.length}>
      <Post node={node} view={view} rank="head" />
      {Boolean(node.children?.length) && (
        <ul>
          {node.children?.map((child) => (
            <li key={child.id}>
              <Post node={child} view={view} rank="post" />
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Organogram({ root }: { root: OrganizationNode }) {
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [scale, setScale] = useState<PayScale | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const found = searchHierarchy(root, [query, scale ? `BS-${scale}` : ''].join(' '))
  const view: View = {
    selected,
    lit: selected ? getHighlightedNodes(root, selected) : found.active ? found.matched : null,
    onSelect(id) {
      setSelected((previous) => (previous === id ? null : id))
    },
  }
  const line = selected ? reportingPath(root, selected) : []
  const post = line.at(-1)
  const page = post && pageFor(post.id)
  const office = officeContacts.find((entry) => entry.post === post?.id) ?? officeFor(page?.path)
  return (
    <div className="organogram">
      <div className="organogram-tools">
        <SearchField id={searchId} label="Find a post or section" value={query} onChange={(value) => { setQuery(value); setSelected(null) }} placeholder="e.g. rare books" />
        <div className="scales" role="group" aria-label="Filter by basic pay scale">
          {[...payScales].reverse().map((value) => (
            <button key={value} type="button" aria-pressed={scale === value} onClick={() => { setScale(scale === value ? null : value); setSelected(null) }}>
              <span className="scale" data-scale={value}>BS-{value}</span>
            </button>
          ))}
        </div>
        <p role="status" aria-label="Search results" className="small">
          {found.active && !selected
            ? found.matched.size
              ? `${found.matched.size} ${found.matched.size === 1 ? 'match' : 'matches'}`
              : 'No post or section matches.'
            : 'Choose any post to see its reporting line.'}
        </p>
      </div>

      <div className="organogram-chart" role="group" aria-label="Reporting structure">
        <Post node={root} view={view} rank="chief" />
        <ul className="directorates">
          {root.children?.map((director, i) => (
            <li key={director.id} data-side={i}>
              <Post node={director} view={view} rank="director" />
              <ul className="branches">
                {director.children?.map((child) => <Branch key={child.id} node={child} view={view} />)}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      {post && (
        <aside className="post-detail" data-side={line[1] === root.children?.[1] ? 1 : 0} aria-label="Selected post" aria-live="polite">
          <button type="button" onClick={() => setSelected(null)} aria-label="Close details"><X size={20} aria-hidden="true" /></button>
          <h3>{post.unit ?? post.title}</h3>
          <p>{post.unit ? `Led by the ${post.title}` : ''} <Scale value={post.scale} /></p>
          <ol className="reporting">{line.map((step) => <li key={step.id}>{step.title}{step.unit && <small>{step.unit}</small>}</li>)}</ol>
          {post.children && <p className="small">{post.children.length} {post.children.length === 1 ? 'post reports' : 'posts report'} here directly.</p>}
          {office?.email && <p><a href={mailto(office.email)}>{office.email}</a></p>}
          {page && <Link className="text-link" to={page.path}>{page.name} <ArrowRight size={17} aria-hidden="true" /></Link>}
        </aside>
      )}
    </div>
  )
}
