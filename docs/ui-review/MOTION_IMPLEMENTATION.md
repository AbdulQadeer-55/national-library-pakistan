# Contemporary Pakistani Editorial motion implementation

Implemented and reviewed locally on 1 December 2026. The official logo,
photographs, institutional information, menu hierarchy, route paths, catalogue
integration and feedback/email backend remain intact. No production deployment,
credential or production-configuration change was made. The attached read-only
system-design snapshot was consulted and left untouched.

## Issues addressed and resulting experience

- The preceding dark footer and gold/ivory surfaces conflicted with the newly
  approved contemporary palette. The site now uses Signature Jade, Fresh
  Emerald, Porcelain Mint, Cloud Mint, White, Deep Ink, Graphite and Mist Border.
  The footer has balanced directory columns, a separate white credit panel,
  consistent policy links and accessible motion/back-to-top controls.
- Typography now uses the five approved, locally hosted families: Cormorant
  Garamond, Newsreader, Manrope, Gulzar and Amiri. Shared semantic tokens govern
  their use across existing feature layouts.
- Previously separate interaction styles now share 160/240/360/620/960ms timing,
  65ms staggering and restrained editorial easing.
- Hero typography reveals in two masked lines, with coordinated eyebrow,
  description and action entrances. A decorative pointed-arch SVG draws once.
  The illustrated architectural image has a clipping entrance and up to 16px
  desktop parallax. Original-photo fallback images remain untransformed.
- Collection, service, news and achievement cards have coordinated entrances,
  restrained elevation, border feedback and directional arrows. Image zoom is
  limited to 1.018 on appropriate editorial cards. Manuscripts are excluded.
- Historical milestones enter progressively with a scroll-linked timeline
  rule. Editorial images use restrained clipping rather than distortion.
- Numeric institutional statistics count once on entry, using existing source
  values. Screen readers always receive the final number; reserved width avoids
  shifting. Non-numeric values stay static.
- Profile information, skills and capability cards receive staggered entrances.
  The requested “3+ years” and public/private-sector experience claims were
  removed from both homepage and dedicated profile; remaining details stay.
- Active navigation indicators, dropdown/search entrances, hamburger state,
  sticky-header feedback, fields, accordions, tabs and status messages have
  coordinated feedback. A discovered mobile flex-alignment defect was fixed:
  long menus now scroll downward from their first item below a stable header.
  Their available height follows the measured header size, including the
  extra header line at 320px.
- Internal routes retain immediate navigation, destination focus and coordinated
  content entrances. Calendar grid/list updates use progressive native View
  Transitions; unsupported browsers receive immediate updates. There are no
  splash screens, scroll interception, pinned sections or artificial delays.

## Architecture, dependencies and accessibility

Native CSS, Web Animations, Intersection Observer, requestAnimationFrame and
selective View Transitions work with the existing React/HashRouter architecture.
No GSAP, Motion or other animation runtime was added. Font assets use the five
Fontsource packages named in the existing dependency manifest. Existing lazy
route chunks and responsive images are preserved.

The engine cancels animations, animation frames, observers and listeners on
route changes, preference changes and unmount. There are no persistent loops or
blanket `will-change` declarations. Low-memory, low-core and data-saving devices
omit parallax/counters and shorten card entrances. Off-screen parallax/timeline
work stops until their regions re-enter the viewport.

Baseline HTML/CSS contains visible final content. API failure leaves it visible;
a no-JavaScript production fallback provides institutional contact and catalogue
access. Both CSS and JavaScript respect live `prefers-reduced-motion` changes.
The footer preference persists locally, survives storage failure in-session,
and cannot override device-requested reduction. Focus finishes an entrance
containing the focused control. Religious text, logos, official portraits and
manuscript imagery are excluded from the relevant motion treatments.

Measured contrast: Jade/White **6.45:1**, Graphite/Cloud **5.74:1**, Ink/Porcelain
**12.84:1**. Fresh Emerald is an accent, not small text on white (3.40:1).

## Verification

| Check | Result |
| --- | --- |
| Production TypeScript + Vite build | Pass; no compilation errors |
| Vitest route/content/search tests | 67 passed |
| Playwright interaction tests | 36 passed: desktop, tablet and mobile |
| Responsive production audit | 504 checks: 56 routes × 9 widths |
| Widths | 320, 375, 425, 768, 1024, 1280, 1440, 1920, 2560px |
| Layout/image/request/console errors | None in the complete responsive audit |
| axe accessibility | No violations across 112 route/viewport scans, two open-menu scans and two narrow search-panel scans |
| Full-motion route/scroll review | 168 checks passed; no stuck animations, overflow, resource failures or console errors |
| Editor diagnostics and Git whitespace review | Pass |

Interaction tests cover full/reduced motion, live device preference changes,
saved preferences, quiet-device behavior, failed animation APIs, final counter
values and width stability, sacred-content exclusions, menu keyboard/focus
behavior, calendar transitions, search, missing images and mocked feedback
failure/retry/success. No test sends email.

Raw reports: [responsive/axe audit](motion/after.json),
[mobile Lighthouse](motion/lighthouse-mobile.json),
[desktop Lighthouse](motion/lighthouse-desktop.json).

| Lighthouse production homepage | Mobile | Desktop |
| --- | --- | --- |
| Performance | 89 | 92 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 92 | 92 |
| LCP | 2.2s | 1.1s |
| CLS | 0 | 0.003 |
| Total blocking time | 400ms | 200ms |

These are single local Chromium runs with Lighthouse mobile/desktop profiles,
not field measurements or a guarantee of a passing Core Web Vitals assessment.
The initial application chunk is approximately 112kB gzip; shared CSS is about
25kB gzip. Mobile blocking time remains above the preferred 200ms budget. Further
route/component splitting and stylesheet consolidation are sensible follow-up
work; no unrelated feature was removed to improve a score. Field INP requires
real-user data. The full-motion report includes a local frame-timing sample;
it is not a guarantee of 60 FPS on physical devices. The isolated final 2.4s
scroll sample recorded 145 frames, 16.7ms median/p95 intervals and no intervals
over 33.34ms. The earlier sample taken alongside other browser tests is retained
in the JSON to show the effect of test-environment contention.

The [final overlay checks](motion/final-interactions.json) exercise the last
menu link and search panel at 320/375/425/768/1024px, plus a 320×480px viewport.
Header measurements are scoped to the header itself and only update when its
height changes, avoiding propagation through the page.

## Screenshots and recording

Previous screenshots are retained for comparison; they show the earlier design.
Component footer captures hide the sticky header only during screenshot capture
so the complete footer can be inspected without an overlapping header.

| View | Before | Current |
| --- | --- | --- |
| Desktop footer | [Before](screenshots/footer-before-1440.png) | [After](motion/screenshots/footer-1440.png) |
| Tablet footer | [Before](screenshots/footer-before-768.png) | [After](motion/screenshots/footer-768.png) |
| Mobile footer | [Before](screenshots/footer-before-375.png) | [After](motion/screenshots/footer-375.png) |
| Homepage | [Earlier](screenshots/palette-home-1440.png) | [Desktop](motion/screenshots/motion-home-1440.png) / [Mobile](motion/screenshots/motion-home-375.png) |
| History | — | [Desktop](motion/screenshots/motion-about-1440.png) / [Mobile](motion/screenshots/motion-about-375.png) |
| Profile | [Earlier](screenshots/after-website-design-development-1440.png) | [Desktop](motion/screenshots/motion-website-design-development-1440.png) / [Mobile](motion/screenshots/motion-website-design-development-375.png) |
| Digital transformation | — | [Desktop](motion/screenshots/motion-digital-transformation-1440.png) / [Mobile](motion/screenshots/motion-digital-transformation-375.png) |

[Representative motion recording](motion/recordings/institutional-motion.webm)
includes hero/scroll/card, menu, history and calendar interactions.

## Source inventory

Created:

- [Motion preferences and control](../../frontend/src/motion/preferences.tsx)
- [Shared engine](../../frontend/src/motion/useMotionSystem.ts)
- [Token reader and device budget](../../frontend/src/motion/tokens.ts)
- [Accessible statistics](../../frontend/src/motion/AnimatedNumber.tsx)
- [Arch motif](../../frontend/src/motion/HeritageMotif.tsx)
- [View Transition adapter](../../frontend/src/motion/transitionUpdate.ts)
- [Contemporary theme](../../frontend/src/styles/contemporary.css)
- [Motion styles](../../frontend/src/styles/motion.css)
- [Motion browser tests](../../frontend/tests/browser/motion.e2e.ts)
- [Production motion audit](../../scripts/audit-motion.mjs)
- This report and the linked audit/screenshot/recording deliverables.

Modified:

- [Application integration](../../frontend/src/App.tsx),
  [font entry point](../../frontend/src/main.tsx),
  [document/fallback](../../frontend/index.html)
- [Header](../../frontend/src/components/layout/Header.tsx),
  [footer](../../frontend/src/components/layout/Footer.tsx)
- [Homepage](../../frontend/src/pages/home/HomePage.tsx),
  [calendar](../../frontend/src/pages/calendar/CalendarPage.tsx),
  [profile pages](../../frontend/src/pages/shared/DeveloperPages.tsx),
  [service statistics](../../frontend/src/pages/shared/ServicePages.tsx)
- [Site palette](../../frontend/src/config/site.ts),
  [profile data](../../frontend/src/data/developer.ts)
- [Design tokens](../../frontend/src/styles/design-system.css),
  [global theme](../../frontend/src/styles/global.css),
  [obsolete experience styles](../../frontend/src/styles/developer-profile.css)
- [Keyboard/menu regression test](../../frontend/tests/browser/usability.e2e.ts)
- [Responsive audit output options](../../scripts/audit-ui.mjs),
  [design-system documentation](../design/DESIGN_SYSTEM.md),
  [review index](README.md)

## Reproduction and remaining review

Run `npm run dev`, `npm run build`, `npm test` and `npm run test:browser` from
[frontend](../../frontend). The audit uses the existing Playwright installation:
`node scripts/audit-motion.mjs` targets the production preview on port 4173.
For the full layout/axe scan, set `NLP_AUDIT_URL`, `NLP_AUDIT_OUTPUT`,
`NLP_AUDIT_CAPTURE_ALL=false` and `NLP_AXE_PATH`, then run
`node scripts/audit-ui.mjs after` from the repository root.

Automated audits do not certify WCAG conformance. Safari/Firefox, physical touch
devices and manual screen-reader review remain outside this Chromium-only local
environment. External destinations and real SMTP delivery were not exercised.
Existing integrations were preserved. The pending physical-device/field checks
and mobile blocking-time budget are the remaining verification/performance
recommendations; there are no known failing local build or interaction tests.
