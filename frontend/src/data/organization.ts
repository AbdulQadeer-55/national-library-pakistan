export const payScales = [16, 17, 18, 19, 20] as const
export type PayScale = (typeof payScales)[number]

type ChartPost = {
  title: string
  scale: PayScale
  unit?: string
}

export type OrganizationNode = ChartPost & {
  id: string
  // Posts printed in the same box, not additional reporting links.
  groupedPosts?: readonly ChartPost[]
  children?: readonly OrganizationNode[]
}

export type ListedPost = {
  designation: string
  scale: PayScale
  count: number
}

// Reporting links follow the parent connections in the official NLP Organogram
// SmartArt. Grouped designations stay in the same box as in the document.
export const organization: OrganizationNode = {
  id: 'director-general',
  title: 'Director General (Chief Librarian)',
  scale: 20,
  children: [
    {
      id: 'hrdc',
      title: 'Director (HRDC)',
      scale: 19,
      children: [
        {
          id: 'deputy-director-finance',
          title: 'Deputy Director (F&A)',
          scale: 18,
          children: [
            {
              id: 'establishment',
              title: 'Assistant Director (Admn)',
              scale: 17,
              unit: 'Establishment Section',
            },
            {
              id: 'cash-accounts',
              title: 'Assistant Director (F&A)',
              scale: 17,
              unit: 'Cash & Accounts Section',
              groupedPosts: [
                { title: 'Deputy Assistant Director (DAD)', scale: 16 },
              ],
            },
            { id: 'store-officer', title: 'Store Officer', scale: 16 },
          ],
        },
        {
          id: 'deputy-director',
          title: 'Deputy Director',
          scale: 18,
          children: [
            { id: 'dbnb', title: 'Bibliographer', scale: 17, unit: 'DBNB' },
            {
              id: 'evening-shift',
              title: 'Junior Librarian',
              scale: 16,
              unit: 'Evening Shift Incharge',
            },
            {
              id: 'readers-services',
              title: 'Assistant Director',
              scale: 17,
              unit: 'Readers Services Division',
              groupedPosts: [
                {
                  title: 'Junior Librarian',
                  scale: 16,
                  unit: 'Current Newspaper & Periodicals',
                },
                {
                  title: 'Junior Librarian',
                  scale: 16,
                  unit: 'Allama Iqbal Hall / International Corners',
                },
              ],
            },
            {
              id: 'serial-section',
              title: 'Assistant Director',
              scale: 17,
              unit: 'Serial Section',
              groupedPosts: [{ title: 'Junior Librarian', scale: 16 }],
            },
            {
              id: 'children-section',
              title: 'Junior Librarian',
              scale: 16,
              unit: 'Children Section',
            },
            {
              id: 'international-corners',
              title: 'Junior Librarian',
              scale: 16,
              unit: 'International Corners / Senior Citizen Lounge',
            },
            {
              id: 'rare-books',
              title: 'Junior Librarian',
              scale: 16,
              unit: 'Rare Books Collection',
            },
            {
              id: 'stack-area',
              title: 'Junior Librarian',
              scale: 16,
              unit: 'Stack Area',
            },
          ],
        },
      ],
    },
    {
      id: 'technical-services',
      title: 'Director (Technical Services)',
      scale: 19,
      children: [
        {
          id: 'isbn-training',
          title: 'Assistant Director',
          scale: 17,
          unit: 'ISBN, P&D, Training, International Cooperation',
          children: [
            {
              id: 'collection-development',
              title: 'Assistant Director',
              scale: 17,
              unit: 'Collection Development Section',
            },
            { id: 'nbu', title: 'Editor', scale: 17, unit: 'NBU' },
            {
              id: 'karachi',
              title: 'Research Officer',
              scale: 17,
              unit: 'Branch Office Karachi',
            },
            {
              id: 'binding-fumigation',
              title: 'Assistant Microfilming Officer',
              scale: 16,
              unit: 'Binding & Fumigation Section',
            },
            {
              id: 'technical-processing',
              title: 'Assistant Director',
              scale: 17,
              unit: 'Technical Processing Section',
            },
          ],
        },
        {
          id: 'system-analyst',
          title: 'System Analyst',
          scale: 18,
          unit: 'Computer and Digitization Section',
          children: [
            {
              id: 'computer-programmer',
              title: 'Computer Programmer',
              scale: 17,
              unit: 'Computer and Digitization Section',
            },
          ],
        },
        { id: 'security-officer', title: 'Security Officer', scale: 18 },
      ],
    },
  ],
}

// The document's separate post list groups some designations. Keep those
// groups intact rather than deriving counts from the reporting chart.
export const listedPosts: readonly ListedPost[] = [
  { designation: 'Director General (Chief Librarian)', scale: 20, count: 1 },
  { designation: 'Director (HRDC / Technical)', scale: 19, count: 2 },
  {
    designation: 'Deputy Director / Security Officer / System Analyst',
    scale: 18,
    count: 4,
  },
  {
    designation: 'Assistant Director / Computer Programmer',
    scale: 17,
    count: 8,
  },
  { designation: 'Research Officer', scale: 17, count: 1 },
  { designation: 'Bibliographer', scale: 17, count: 1 },
  { designation: 'Editor', scale: 17, count: 1 },
  { designation: 'Junior Librarian', scale: 16, count: 8 },
  { designation: 'Assistant Microfilming Officer', scale: 16, count: 1 },
  { designation: 'Deputy Assistant Director', scale: 16, count: 1 },
  { designation: 'Store Officer', scale: 16, count: 1 },
  { designation: 'Assistant Private Secretary', scale: 16, count: 1 },
]

/** From the Director General down to one post, or empty when it is unknown. */
export function reportingPath(root: OrganizationNode, id: string): OrganizationNode[] {
  if (root.id === id) return [root]
  for (const child of root.children ?? []) {
    const rest = reportingPath(child, id)
    if (rest.length) return [root, ...rest]
  }
  return []
}
