# Existing system architecture

Reviewed 1 December 2026 against the assembled working tree, including the
existing Phase 7–16 updates. This describes the implementation currently present.

## Runtime and routing

The public website is a React 19 / TypeScript 6 single-page application built by
Vite 8 with the React and Tailwind CSS 4 plugins. TypeScript uses strict checking,
ES2022, bundler module resolution, and the `@/` alias for the source directory.
The build runs type checking before generating static output.

[main.tsx](../../frontend/src/main.tsx) loads local fonts and global styles, then
mounts the application in React StrictMode and React Router's HashRouter.
URLs such as `/#/membership` work without server-side route rewriting.
[App.tsx](../../frontend/src/App.tsx) supplies the shared header, main landmark,
footer, page titles, scroll reset, route selection, and unknown-page recovery.
Service, catalogue, feedback and administration page code is loaded on demand
with React lazy/Suspense. Shared feature styles remain eager to keep their
cascade stable across navigation. Route changes focus the main landmark.

[navigation.ts](../../frontend/src/data/navigation.ts) holds 47 canonical page
routes, including departmental pages generated from
[sections.ts](../../frontend/src/data/sections.ts). Together with the homepage,
there are 48 public page routes, plus eight data-backed news article routes.
The route list also feeds header search and the site directory. Preserve these
paths when extending the application.

## Components and content

| Area | Existing responsibility |
| --- | --- |
| [Header](../../frontend/src/components/layout/Header.tsx) | Four navigation groups, desktop mega menus, mobile menu, local page search, skip link, Escape handling and focus restoration |
| [Footer](../../frontend/src/components/layout/Footer.tsx) | Institutional address, service links, developer attribution and policy links |
| [LibraryPage](../../frontend/src/pages/shared/LibraryPage.tsx) | Shared service hero, related navigation, content selection and office contacts |
| [ServicePages](../../frontend/src/pages/shared/ServicePages.tsx) | Collections, bibliography, membership, ISBN, infrastructure, downloads and contact content |
| [AdditionalPages](../../frontend/src/pages/shared/AdditionalPages.tsx) | Administration, department summaries, community libraries, directory and policy information |
| [HeritagePages](../../frontend/src/pages/shared/HeritagePages.tsx) | Institutional history and leadership profiles |
| [DeveloperPages](../../frontend/src/pages/shared/DeveloperPages.tsx) | Institutional overview, digital transformation and website credits |
| [OfficeContacts](../../frontend/src/components/contact/OfficeContacts.tsx) | Reusable office cards, relevant-page contacts and searchable contact directory |
| [LibraryPhoto](../../frontend/src/components/media/LibraryPhoto.tsx) | Local editorial photographs, credits and missing/low-resolution image handling |
| [DocumentPages](../../frontend/src/pages/shared/DocumentPages.tsx) | Manuscript catalogue, quarterly rates manifest, downloads and optional PDF previews |

News, calendar, officers, contacts, photo credits and institutional content live
in typed modules under [data](../../frontend/src/data). Filters and menus use
component-local React state. There is no global state store or CMS connection.
Images, fonts and documents are served locally; the rates page fetches its JSON
manifest from [public/documents](../../frontend/public/documents).

Catalogue searches construct encoded query parameters and redirect to the
existing external SLiMS service. Legacy documents and archive links still point
to their existing official destinations; those external services are separate
from this frontend.

## Styling and institutional identity

[global.css](../../frontend/src/styles/global.css) provides Tailwind, base styles,
focus indication and reduced-motion support. Phase, heritage and feature styles
extend these rules. The later
[kb-editorial.css](../../frontend/src/styles/kb-editorial.css) supplies the active
editorial font variables and navigation presentation. The final
[design-system.css](../../frontend/src/styles/design-system.css) standardizes
tokens and shared components. See the [design system](../design/DESIGN_SYSTEM.md).
Import order matters because the assembled feature styles retain legacy rules.

The current heading font is locally bundled EB Garamond, with Source Serif 4
as a fallback. Body text uses Source Sans 3; Urdu uses Noto Nastaliq Urdu and
Arabic uses Noto Naskh Arabic. The primary Pakistan green remains `#01411C`,
with sage `#A9CDB4`, mint `#DCEBE0`, forest `#073421`, white and paper surfaces.
The existing logo, bilingual identity, four navigation groups and attribution
remain part of the assembled design.

Responsive rules are feature-specific. Header navigation switches to mobile at
1100px; other layouts collapse at their existing 1023/760/700/640/550px
breakpoints. Feedback fields collapse at 760px. Retain semantic labels,
visible keyboard focus, language/direction attributes and reduced-motion rules
when extending these components.

## Feedback backend and security boundaries

The implemented backend is
[feedback.php](../../backend/feedback/public/api/feedback.php), requiring PHP 8.2+
and PHPMailer. The frontend requests a session CSRF token and submits JSON to
`/api/feedback.php`. Vite itself does not execute PHP; the form displays an email
fallback if the endpoint is unavailable.

The endpoint includes method/content-type/body-size checks, CSRF validation,
field validation, consent and honeypot checks, session cooldown, and a locked
file-based per-IP attempt counter. Mail uses a fixed recipient and authorized
sender; the visitor address is Reply-To. Errors returned to visitors are generic.
Private SMTP configuration, Composer dependencies and rate-limit storage belong
outside the public document root, as described in
[the feedback setup](../../README-PHASE-9.md).

[package-feedback.sh](../../scripts/package-feedback.sh) builds the frontend and
copies only the public PHP entry point into the output. No configured database,
authentication system, admin application or AI service is implemented. The
remaining top-level service/deployment folders mostly contain empty scaffolding.
Keep real environment values and credentials out of source and public assets.

## Dependencies and local checks

Active frontend dependencies include React, React DOM, React Router, Lucide
icons and Fontsource fonts. Axios, clsx, i18next, react-i18next, react-hook-form,
tailwind-merge and Zod are declared but are not currently imported by the active
application source. ESLint and Playwright are installed; there is no project lint configuration. Existing dependency
declarations were retained for compatibility. A persistent
[Playwright interaction suite](../../frontend/tests/browser/usability.e2e.ts)
now covers keyboard navigation, focus, service search, filters, mocked feedback
responses and missing-image handling at desktop, tablet and mobile sizes.

Use a Node version supported by Vite 8 (Node 20.19+ or 22.12+). From
[frontend](../../frontend):

```sh
npm ci
npm run dev
npm test
npm run test:browser
npm run build
npm audit
```

[App.test.tsx](../../frontend/src/App.test.tsx) verifies rendering of every public
page and news article, missing-route recovery, unique canonical routes, and
navigation/contact references. These render tests do not replace browser or PHP
integration tests.

The initial architecture review used Node 24.11.1: build/type checking and 59
tests passed; npm audit reported zero known vulnerabilities. The subsequent
[UI review](../ui-review/README.md) expands this to 67 unit tests, 18 interaction
tests, all 56 public pages/news articles and nine screen widths, with screenshots,
axe checks and Lighthouse reports. PHP execution and real SMTP delivery
remain unverified because PHP and private mail configuration are unavailable
in this environment. Legacy external destinations and full accessibility
conformance require separate verification. No production deployment was made.
