import type { ReactNode } from 'react'

/**
 * The Library's own icons: one 48-unit grid, one line weight, and one warm
 * filled part (class "f") in each. The low arch of the building recurs.
 */
const drawings = {
  catalogue: <><path className="f" d="M7 9h13a5 5 0 0 1 5 5v22a4 4 0 0 0-4-4H7Z" /><path d="M25 14a5 5 0 0 1 5-5h11v14M25 14v22a4 4 0 0 0-4-4H7V9h13a5 5 0 0 1 5 5Z" /><circle cx="34" cy="32" r="7" /><path d="m39 37 5 5" /></>,
  collections: <><path className="f" d="M18 9h8v28h-8z" /><path d="M8 13h10v24H8zM18 9h8v28h-8zM29 14l8-2 6 24-8 2zM5 41h38M12 19v6M22 15v6" /></>,
  manuscript: <><path className="f" d="M9 7h22v26H9z" /><path d="M31 22V7H9v34h16M15 14h10M15 20h10M15 26h6" /><path d="M43 17 28 34l-2 8 7-4 14-17zM28 34l5 4" /></>,
  rare: <><path className="f" d="M24 17l3 5 5 2-5 2-3 5-3-5-5-2 5-2z" /><path d="M10 10a4 4 0 0 1 4-4h24v30H14a4 4 0 0 0 0 8h24M10 10v30M24 17l3 5 5 2-5 2-3 5-3-5-5-2 5-2zM38 18h4v8h-4" /></>,
  newspaper: <><path className="f" d="M11 17h12v10H11z" /><path d="M5 8h30v28a5 5 0 0 0 5 5H10a5 5 0 0 1-5-5zM35 16h8v20a4 4 0 0 1-8 0M11 13h18M11 17h12v10H11zM27 19h3M27 25h3M11 32h19" /></>,
  bibliography: <><path className="f" d="M27 12h7v26h-7z" /><path d="M6 16h7v22H6zM13 10h7v28h-7zM20 18h7v20h-7zM27 12h7v26h-7zM34 20h8v18h-8zM4 38h40M16.500 16v5M30.500 18v5" /></>,
  arrivals: <><path className="f" d="M37 5l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /><path d="M24 17a6 6 0 0 0-6-5H5v26h14a5 5 0 0 1 5 5 5 5 0 0 1 5-5h14V25M24 17v26M37 5l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /></>,
  membership: <><path className="f" d="M10 34a8 8 0 0 1 16 0z" /><path d="M4 10h40v28H4zM10 34a8 8 0 0 1 16 0zM30 18h8M30 24h8M30 30h5" /><circle cx="18" cy="20" r="4" /></>,
  children: <><path className="f" d="M24 5l11 10-11 12-11-12z" /><path d="M24 5l11 10-11 12-11-12zM24 5v22M13 15h22M24 27c0 6-6 4-6 9M6 43v-7c7-3 12-2 18 2 6-4 11-5 18-2v7c-7-3-12-2-18 1-6-3-11-4-18-1Z" /></>,
  rules: <><path className="f" d="M27 28h16v13H27z" /><path d="M35 22V6H7v35h16M13 14h16M13 21h16M13 28h8M27 28h16v13H27zM31 34l3 3 5-6" /></>,
  feedback: <><path className="f" d="M12 27a12 7 0 0 1 24 0z" /><path d="M5 7h38v28H25l-10 8v-8H5zM12 27a12 7 0 0 1 24 0zM18 27v-4M24 27v-6M30 27v-4" /></>,
  isbn: <><path className="f" d="M28 11h5v18h-5z" /><path d="M5 6h38v36H5zM11 11v18M15 11v18M20 11v18M28 11h5v18h-5zM37 11v18M11 35h8M23 35h6M33 35h4M24 11v18" /></>,
  deposit: <><path className="f" d="M18 5h12v18H18z" /><path d="M18 23V5h12v18M22 10h4M6 43V31c0-5 8-9 18-9s18 4 18 9v12zM14 31h20M4 43h40" /></>,
  rates: <><circle className="f" cx="33" cy="32" r="9" /><path d="M24 40H7V6h22v14M13 14h10M13 21h7M13 28h5" /><circle cx="33" cy="32" r="9" /><path d="M30 28h7M30 31h6M31 28c5 0 5 5 0 5l5 4" /></>,
  download: <><path className="f" d="M13 31h22v11H13z" /><path d="M28 5H10v37h28V15zM28 5v10h10M24 17v14M18 26l6 6 6-6M17 37h14" /></>,
  visit: <><path className="f" d="M15 27a9 8 0 0 1 18 0z" /><path d="M24 44C14 33 8 27 8 19a16 16 0 0 1 32 0c0 8-6 14-16 25ZM15 27a9 8 0 0 1 18 0zM20 27v-5M24 27v-7M28 27v-5" /></>,
  building: <><path className="f" d="M11 40a13 13 0 0 1 26 0z" /><path d="M7 40V18h34v22M3 18v-5h42v5zM9 13V7h30v6M11 40a13 13 0 0 1 26 0M18 40V31M24 40V28M30 40V31M3 40h42M13 23h4M31 23h4" /></>,
  calendar: <><path className="f" d="M27 27h9v8h-9z" /><path d="M6 10h36v32H6zM6 19h36M15 5v9M33 5v9M12 27h4M20 27h3M12 35h4M20 35h3M27 27h9v8h-9z" /></>,
  news: <><path className="f" d="M10 34l9-11 7 8 5-5 8 8z" /><path d="M5 8h38v32H5zM10 34l9-11 7 8 5-5 8 8" /><circle cx="33" cy="17" r="3" /></>,
  culture: <><path className="f" d="M16 41V27c0-3 3-4 8-9 5 5 8 6 8 9v14z" /><path d="M7 41V22c0-3 2-4 4-5 0-3 2-5 5-5 1-3 4-5 8-8 4 3 7 5 8 8 3 0 5 2 5 5 2 1 4 2 4 5v19M16 41V27c0-3 3-4 8-9 5 5 8 6 8 9v14M4 41h40" /></>,
  people: <><path className="f" d="M13 41a11 10 0 0 1 22 0z" /><path d="M7 41V23a17 16 0 0 1 34 0v18zM13 41a11 10 0 0 1 22 0" /><circle cx="24" cy="23" r="6" /></>,
  organogram: <><path className="f" d="M17 5h14v10H17z" /><path d="M17 5h14v10H17zM4 31h12v10H4zM32 31h12v10H32zM18 31h12v10H18zM24 15v16M10 31v-8h28v8" /></>,
  departments: <><path className="f" d="M18 41V21a6 6 0 0 1 12 0v20z" /><path d="M5 41V21a6 6 0 0 1 12 0v20M18 41V21a6 6 0 0 1 12 0v20M31 41V21a6 6 0 0 1 12 0v20M3 41h42M3 9h42" /></>,
  history: <><path className="f" d="M14 40c0-7 5-8 10-12 5 4 10 5 10 12z" /><path d="M10 5h28M10 43h28M14 5c0 10 5 12 10 19 5-7 10-9 10-19M14 43c0-10 5-12 10-19 5 7 10 9 10 19" /></>,
  functions: <><path className="f" d="M24 16c-3-2-6-2-9-2v14c3 0 6 0 9 2 3-2 6-2 9-2V14c-3 0-6 0-9 2Z" /><path d="M24 4 7 10v13c0 10 7 17 17 21 10-4 17-11 17-21V10zM24 16c-3-2-6-2-9-2v14c3 0 6 0 9 2 3-2 6-2 9-2V14c-3 0-6 0-9 2ZM24 16v14" /></>,
  digital: <><path className="f" d="M15 28a9 8 0 0 1 18 0z" /><path d="M4 8h40v26H4zM15 28a9 8 0 0 1 18 0zM20 28v-5M24 28v-7M28 28v-5M18 42h12M24 34v8" /></>,
  developer: <><path className="f" d="M4 8h40v7H4z" /><path d="M4 8h40v32H4zM4 15h40M17 22l-6 6 6 6M31 22l6 6-6 6M27 20l-6 16" /></>,
  careers: <><path className="f" d="M19 23h10v7H19z" /><path d="M5 14h38v27H5zM17 14V8h14v6M5 25h14M29 25h14M19 23h10v7H19z" /></>,
  links: <><path className="f" d="m31 17-4 10-10 4 4-10z" /><circle cx="24" cy="24" r="19" /><path d="m31 17-4 10-10 4 4-10zM24 5v4M24 39v4M5 24h4M39 24h4" /></>,
  map: <><path className="f" d="m4 40 12-17 7 9 8-13 13 21z" /><path d="m4 40 12-17 7 9 8-13 13 21zM12 5a6 6 0 0 1 6 6c0 4-6 9-6 9s-6-5-6-9a6 6 0 0 1 6-6Z" /></>,
} satisfies Record<string, ReactNode>
export type IconName = keyof typeof drawings

export function Icon({ name, size = 48 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      {drawings[name]}
    </svg>
  )
}

const byPath: Record<string, IconName> = {
  '/catalogue': 'catalogue', '/collections': 'collections', '/manuscripts': 'manuscript', '/rare-books': 'rare',
  '/newspapers': 'newspaper', '/bibliography': 'bibliography', '/new-arrivals': 'arrivals', '/membership': 'membership',
  '/children-library': 'children', '/rules': 'rules', '/feedback': 'feedback', '/isbn': 'isbn', '/legal-deposit': 'deposit',
  '/library-rates': 'rates', '/downloads': 'download', '/contact': 'visit', '/infrastructure': 'building', '/events': 'news',
  '/calendar': 'calendar', '/islamabad-public-library': 'building', '/community-libraries': 'map', '/library-directory': 'map',
  '/cultures': 'culture', '/who-we-are': 'building', '/about': 'history', '/functions': 'functions', '/leadership': 'people',
  '/dg-office': 'people', '/administration': 'departments', '/administration/organizational-structure': 'organogram',
  '/digital-transformation': 'digital', '/developer': 'developer', '/careers': 'careers', '/quick-links': 'links', '/messages': 'feedback',
  '/administration/reader-services': 'people', '/administration/rare-books': 'rare', '/administration/serial-division': 'newspaper',
  '/administration/national-bibliographical-unit': 'bibliography', '/administration/delivery-books-newspapers': 'deposit',
  '/administration/collection-development': 'arrivals', '/administration/conservation': 'functions', '/administration/record-creation': 'catalogue',
  '/administration/digital-information': 'digital', '/administration/computer-section': 'developer', '/administration/cash-accounts': 'rates',
  '/administration/administration-section': 'departments', '/administration/director-technical': 'organogram',
}
export function iconFor(path: string): IconName {
  if (path.endsWith('.pdf')) return 'download'
  if (path.startsWith('/cultures/')) return 'culture'
  return byPath[path] ?? 'links'
}
