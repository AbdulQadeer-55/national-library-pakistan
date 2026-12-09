import { useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Focus,
  Minus,
  Plus,
  Search,
} from 'lucide-react'
import type { OrganizationNode, PayScale } from '@/data/organization'
import { useMotionPreferences } from '@/motion/preferences'
import {
  collectBranches,
  getHighlightedNodes,
  searchHierarchy,
} from './chartData'

type TreeState = {
  expanded: ReadonlySet<string>
  matches: ReturnType<typeof searchHierarchy>
  highlighted: ReadonlySet<string>
  selected: string | null
  onToggle: (id: string) => void
  onSelect: (id: string) => void
}

function PayScaleLabel({ scale }: { scale: PayScale }) {
  return (
    <span className="org-scale">
      <span className="sr-only">Basic pay scale </span>
      <span aria-hidden="true">BS-</span>
      {scale}
    </span>
  )
}

function NodeLabel({ node }: { node: OrganizationNode }) {
  return (
    <>
      {node.unit && <span className="org-node-kind">{node.unit}</span>}
      <span className="org-node-title">{node.title}</span>
      <PayScaleLabel scale={node.scale} />
      {node.groupedPosts?.map((post) => (
        <span className="org-grouped-post" key={post.title + (post.unit ?? '')}>
          <span>
            {post.title}
            {post.unit && <small>{post.unit}</small>}
          </span>
          <PayScaleLabel scale={post.scale} />
        </span>
      ))}
    </>
  )
}

function ChartNode({
  node,
  state,
}: {
  node: OrganizationNode
  state: TreeState
}) {
  const groupId = useId()
  const children = state.matches.active
    ? node.children?.filter((child) => state.matches.context.has(child.id))
    : node.children
  const hasBranch = Boolean(children?.length)
  const open =
    hasBranch && (state.matches.active || state.expanded.has(node.id))
  const isMatch = state.matches.matched.has(node.id)

  return (
    <li
      className="org-node"
      data-highlighted={state.highlighted.has(node.id)}
      data-match={isMatch}
    >
      <div className="org-node-card">
        <button
          className="org-node-select"
          type="button"
          aria-pressed={state.selected === node.id}
          onClick={() => state.onSelect(node.id)}
        >
          <NodeLabel node={node} />
        </button>
        {hasBranch && !state.matches.active && (
          <button
            className="org-node-toggle org-icon-button"
            type="button"
            aria-label={`Reports to ${node.title}`}
            aria-expanded={open}
            aria-controls={groupId}
            onClick={() => state.onToggle(node.id)}
          >
            <ChevronDown size={19} aria-hidden="true" />
          </button>
        )}
      </div>
      {hasBranch && (
        <div className="org-branch" data-open={open} inert={!open}>
          <div className="org-branch-clip">
            <ul id={groupId} className="org-children" role="list">
              {children?.map((child) => (
                <ChartNode key={child.id} node={child} state={state} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </li>
  )
}

function PrintNode({ node }: { node: OrganizationNode }) {
  return (
    <li>
      <div className="org-print-label">
        <strong>{node.title}</strong> — BS-{node.scale}
        {node.unit && <> · {node.unit}</>}
        {node.groupedPosts?.map((post) => (
          <div
            className="org-print-grouped"
            key={post.title + (post.unit ?? '')}
          >
            {post.title} — BS-{post.scale}
            {post.unit && <> · {post.unit}</>}
          </div>
        ))}
      </div>
      {Boolean(node.children?.length) && (
        <ul>
          {node.children?.map((child) => (
            <PrintNode key={child.id} node={child} />
          ))}
        </ul>
      )}
    </li>
  )
}

const zoomLevels = [80, 100, 125, 150, 175] as const

export default function OrganizationChart({
  root,
  label,
}: {
  root: OrganizationNode
  label: string
}) {
  const searchId = useId()
  const viewport = useRef<HTMLDivElement>(null)
  const { reduced } = useMotionPreferences()
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(() => new Set(collectBranches(root)))
  const [selected, setSelected] = useState<string | null>(null)
  const [zoomStep, setZoomStep] = useState(1)
  const matches = searchHierarchy(root, query)
  const branches = collectBranches(root)
  const zoom = zoomLevels[zoomStep]
  const state: TreeState = {
    expanded,
    matches,
    selected,
    highlighted: selected ? getHighlightedNodes(root, selected) : new Set(),
    onToggle(id) {
      setExpanded((previous) => {
        const next = new Set(previous)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      })
    },
    onSelect(id) {
      setSelected((previous) => (previous === id ? null : id))
    },
  }

  function pan(direction: number) {
    const node = viewport.current
    node?.scrollBy({
      left: direction * node.clientWidth * 0.45,
      behavior: reduced ? 'instant' : 'smooth',
    })
  }

  function handlePanKey(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.target !== event.currentTarget ||
      !['ArrowLeft', 'ArrowRight'].includes(event.key)
    )
      return
    event.preventDefault()
    pan(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <>
      <div className="org-chart" aria-label={label}>
        <div className="org-tools">
          <div className="org-search">
            <label htmlFor={searchId}>Search by designation or section</label>
            <div className="org-search-field">
              <Search size={19} aria-hidden="true" />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search this chart"
              />
            </div>
          </div>
          <div
            className="org-actions"
            role="group"
            aria-label="Branch controls"
          >
            <button
              type="button"
              disabled={matches.active}
              onClick={() => setExpanded(new Set(branches))}
            >
              Expand all
            </button>
            <button
              type="button"
              disabled={matches.active}
              onClick={() => setExpanded(new Set())}
            >
              Collapse all
            </button>
          </div>
        </div>

        <div className="org-chart-meta" data-searching={matches.active}>
          <p role="status" aria-label="Search results">
            {matches.active
              ? `${matches.matched.size} ${matches.matched.size === 1 ? 'match' : 'matches'}`
              : 'Select a designation or section to highlight its reporting path.'}
          </p>
          <div
            className="org-view-controls"
            role="group"
            aria-label="Chart view controls"
          >
            <button
              type="button"
              className="org-icon-button"
              aria-label="Pan left"
              onClick={() => pan(-1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="org-icon-button"
              aria-label="Pan right"
              onClick={() => pan(1)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="org-icon-button"
              aria-label="Zoom out"
              disabled={zoomStep === 0}
              onClick={() => setZoomStep((step) => step - 1)}
            >
              <Minus size={18} aria-hidden="true" />
            </button>
            <output aria-label="Chart zoom">{zoom}%</output>
            <button
              type="button"
              className="org-icon-button"
              aria-label="Zoom in"
              disabled={zoomStep === zoomLevels.length - 1}
              onClick={() => setZoomStep((step) => step + 1)}
            >
              <Plus size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="org-icon-button"
              aria-label="Reset chart view"
              onClick={() => {
                setZoomStep(1)
                viewport.current?.scrollTo({ left: 0, behavior: 'instant' })
              }}
            >
              <Focus size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {matches.active && !matches.matched.size ? (
          <p className="org-empty">
            No designations or sections match your search.
          </p>
        ) : (
          <div
            className="org-viewport"
            ref={viewport}
            role="region"
            aria-label={`${label} view`}
            tabIndex={0}
            onKeyDown={handlePanKey}
          >
            <ul
              className="org-tree"
              role="list"
              style={{ '--org-zoom': zoom / 100 } as CSSProperties}
            >
              <ChartNode node={root} state={state} />
            </ul>
          </div>
        )}
      </div>
      <ul className="org-print-tree">
        <PrintNode node={root} />
      </ul>
    </>
  )
}
