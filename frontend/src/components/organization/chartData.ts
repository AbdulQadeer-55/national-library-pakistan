import type { OrganizationNode } from '@/data/organization'

export function collectBranches(node: OrganizationNode): string[] {
  return node.children?.length
    ? [node.id, ...node.children.flatMap(collectBranches)]
    : []
}

function searchText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function searchHierarchy(root: OrganizationNode, query: string) {
  const words = searchText(query).split(' ').filter(Boolean)
  const matched = new Set<string>()
  const context = new Set<string>()

  function visit(node: OrganizationNode): boolean {
    const isMatch = [node, ...(node.groupedPosts ?? [])].some((post) => {
      const text = searchText(
        `${post.title} ${post.unit ?? ''} BS-${post.scale}`,
      )
      return words.every((word) => text.includes(word))
    })
    if (isMatch) matched.add(node.id)
    const descendants = node.children?.map(visit)
    if (isMatch || descendants?.some(Boolean)) context.add(node.id)
    return context.has(node.id)
  }

  if (words.length) visit(root)
  return { active: words.length > 0, matched, context }
}

export function getHighlightedNodes(root: OrganizationNode, target: string) {
  const nodes = new Set<string>()
  function visit(node: OrganizationNode, selected: boolean): boolean {
    const inside = selected || node.id === target
    const descendants = node.children?.map((child) => visit(child, inside))
    if (inside || descendants?.some(Boolean)) nodes.add(node.id)
    return nodes.has(node.id)
  }
  visit(root, false)
  return nodes
}
