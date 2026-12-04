# Website UI, accessibility and performance review

**Current implementation:** see the [Contemporary Pakistani Editorial motion report](MOTION_IMPLEMENTATION.md) for the approved jade/mint palette, five font families, footer, motion system and new validation. Reports and images below document earlier iterations; their former gold/ivory palette and typography are superseded.

Reviewed and implemented locally on 1 December 2026. The official identity,
fonts, primary brand colors, content, route paths, navigation hierarchy and
feedback integration are retained. No production deployment or credential
changes were made. Existing work in the checkout was preserved.

## Footer and palette refinement

The supplied footer screenshot showed a long, undifferentiated credit line,
widely separated policy links and excess empty space caused by the longest
link column. The footer now uses a compact credit panel with a clear name/role
hierarchy, a bordered credits action, aligned legal information and a responsive
two-column institutional directory. All existing links and attribution remain.

The palette now pairs the official Pakistan green (`#01411C`) with deep emerald
(`#092F2B`), warm ivory (`#FBF7EE`), soft sage (`#C4D8C8`) and antique gold
(`#D9BC7F`). Shared mastheads, homepage surfaces, navigation accents and profile
surfaces use these tokens; gold text is reserved for dark backgrounds.

| View | Before | After |
| --- | --- | --- |
| Desktop footer | [Before](screenshots/footer-before-1440.png) | [After](screenshots/footer-after-1440.png) |
| Tablet footer | [Before](screenshots/footer-before-768.png) | [After](screenshots/footer-after-768.png) |
| Mobile footer | [Before](screenshots/footer-before-375.png) | [After](screenshots/footer-after-375.png) |

See the refreshed [desktop homepage palette](screenshots/palette-home-1440.png)
and [mobile homepage palette](screenshots/palette-home-375.png).
The refinement's validation is recorded in
[footer-palette-audit.json](footer-palette-audit.json): 504 layout checks across
56 routes and nine widths, 24 axe audits across 12 representative pages at two
widths, and zero overflow failures, axe violations or uncaught page errors.
The production build, 67 unit tests and 18 browser interaction tests also pass.
The new footer's gold text has 7.88:1 contrast on the emerald surface, and its
body text has 11.46:1 contrast. The Lighthouse scores and
earlier screenshot gallery below document the preceding comprehensive review;
they were not remeasured for this CSS/footer refinement.

Source changes: [Footer.tsx](../../frontend/src/components/layout/Footer.tsx),
[design-system.css](../../frontend/src/styles/design-system.css) and the updated
[design system](../design/DESIGN_SYSTEM.md). No dependencies or backend changes.

## Issues identified and changes implemented

| Issue | Implemented change |
| --- | --- |
| Competing masthead styles; dark text over a dark gradient on profile/history pages | One mint masthead with readable dark text, restrained typography and underlined breadcrumbs |
| Inconsistent heading sizes, weights, gutters and section spacing | Shared color, type, spacing, border and control tokens; 1440px container and a consistent reading rhythm |
| Hover elevation, zoom, shadows and decorative treatments varied across cards | Quiet border and surface changes; static information no longer moves on hover |
| Developer attribution visually competed with institutional services | Smaller portrait and headings, quieter expertise labels, aligned profile/footer styling; all existing information remains |
| Skipped heading levels on ten pages | Semantic section headings on directory, bibliography, downloads, rates, news, policy and profile content |
| Navigation lacked consistent destination focus and section indication | Main landmark focus after route changes, unique active group indication, ArrowDown disclosure support, Escape restoration and close-on-focus-exit |
| Search only matched official names and paths | Visitor vocabulary and multi-term matching for services such as opening hours, registration, book authors and quarterly notices |
| Weak empty and network-wait feedback | Search suggestions when nothing matches; existing filter empty states retained; feedback exposes busy state and times out after 20 seconds with its existing email fallback |
| Oversized panorama/logo/editorial images | Responsive derivatives and srcset, early homepage-only panorama preload, smaller logo, reserved image frames; originals and credits retained |
| Missing editorial photos could collapse layout | A descriptive, stable-size fallback; low-resolution images are no longer silently removed |
| Optional news images were requested even when absent | Build-time local asset discovery selects the existing graphical fallback without an invalid image request |
| Duplicate static/variable Urdu font definitions | Removed the redundant static import while keeping the active variable font family |
| Service-only JavaScript shipped on the homepage | React lazy/Suspense for service, catalogue, feedback and administration routes, with an accessible loading message and stable shared CSS order |
| Missing favicon and an over-restrictive news-card accessible name | Official-logo favicon and card links named by their visible contents |

The shared system is documented in
[DESIGN_SYSTEM.md](../design/DESIGN_SYSTEM.md). Feature-specific layouts remain
in the existing stylesheets for compatibility; the final shared sheet owns the
common presentation. No new application dependencies were introduced.

## Screenshots

Full-page before/after captures are retained at 375, 768 and 1440px. These are
deterministic reduced-motion captures with local images and fonts loaded.

| Page | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | --- | --- | --- | --- |
| Homepage | [Before](screenshots/before-home-375.png) | [After](screenshots/after-home-375.png) | [Before](screenshots/before-home-1440.png) | [After](screenshots/after-home-1440.png) |
| Collections | [Before](screenshots/before-collections-375.png) | [After](screenshots/after-collections-375.png) | [Before](screenshots/before-collections-1440.png) | [After](screenshots/after-collections-1440.png) |
| Profile | [Before](screenshots/before-website-design-development-375.png) | [After](screenshots/after-website-design-development-375.png) | [Before](screenshots/before-website-design-development-1440.png) | [After](screenshots/after-website-design-development-1440.png) |
| Feedback | [Before](screenshots/before-feedback-375.png) | [After](screenshots/after-feedback-375.png) | [Before](screenshots/before-feedback-1440.png) | [After](screenshots/after-feedback-1440.png) |

See also the [tablet homepage](screenshots/after-home-768.png),
[desktop navigation](screenshots/after-navigation-1440.png), and
[mobile navigation](screenshots/after-navigation-375.png). The automation captures
all 56 pages at 375/768/1440px under the ignored output directory
`frontend/test-results/ui-review`; those captures
are regenerated on each visual audit rather than committed as a second gallery.

## Accessibility and responsive checks

The baseline axe pass found heading-order violations on ten distinct pages at
both audited widths. The first implementation pass fixed those headings and
revealed breadcrumb links that depended on color alone; these were underlined
before the final pass. The final machine-readable results are in
[after.json](after.json); the original baseline is in [before.json](before.json).

Coverage includes all 48 public page routes and eight news articles at 320,
375, 425, 768, 1024, 1280, 1440, 1920 and 2560px: 504 page/viewport checks.
Axe runs at 375 and 1440px, including open navigation panels. The audit checks
heading structure, overflow, local image failures, local HTTP errors and browser
console exceptions. The final result is **zero axe violations, zero overflow
failures, zero broken local images and zero browser console errors**, including
the open-menu checks. The screenshot gallery was visually reviewed for typography,
alignment, masthead contrast, profile proportions, card density and form layout.

Measured token contrast ratios include:

| Foreground / background | Ratio |
| --- | --- |
| Primary green / white | 11.84:1 |
| Dark text / mint | 12.71:1 |
| Secondary text / mint | 5.23:1 |
| Secondary text / paper | 6.13:1 |
| White / forest | 13.80:1 |
| Control border / white | 3.99:1 |

Keyboard tests cover disclosure menus, ArrowDown, Escape, destination focus,
skip links and search focus. Form tests use intercepted local responses for
failure and success; no email is sent. Image-failure tests confirm that layout
space and an accessible description remain available.

These results support the WCAG 2.2 AA target, but automated checks and a
Chromium review are not a full conformance certification. Assistive technology
testing and independent Firefox/Safari verification remain appropriate before
publication.

## Lighthouse measurements

Measurements use the local production build, Lighthouse's mobile/desktop
presets and headless Chromium. They are lab samples, not field Core Web Vitals.
CPU scheduling and simulated network conditions cause score variation.

| Metric | Mobile before | Mobile after | Desktop after |
| --- | --- | --- | --- |
| Performance | 67 | 78 | 99 |
| Accessibility | 100 | 100 | 100 |
| Best practices | 96 | 100 | 100 |
| SEO | 92 | 92 | 92 |
| LCP | 19.7s | 5.6s | 1.0s |
| CLS | 0.014 | 0.014 | 0.004 |
| Total blocking time | 350ms | 130ms | 10ms |
| Transferred resources | 4,300 KiB | 1,023 KiB | 904 KiB |

Mobile transfer fell about 76%; the panorama's mobile derivative is about 31KB
instead of the original 1.74MB. Initial application JavaScript fell from roughly
389KB to 354KB uncompressed, with service-only code deferred to route chunks.

Detailed reports:

- [Mobile before](lighthouse-before-mobile.report.html)
- [Mobile after](lighthouse-after-mobile.report.html)
- [Desktop after](lighthouse-after-desktop.report.html)

Mobile LCP still exceeds the 2.5-second good threshold under the simulated slow
network. Further work could include carefully tested font subsetting and
pre-rendering, followed by measurements on the approved host. INP requires
representative interaction/field measurement; lab blocking time is reported
here rather than claiming a verified INP value. SEO remains 92 because the
local static server returns the SPA document for the absent robots file;
production crawling policy was intentionally left for deployment approval.

## Build and repeatable testing

The final production build includes strict TypeScript checking. All 67 Vitest
tests and 18 Playwright interaction tests pass. Editor diagnostics and Git
whitespace checks are clear. The initial dependency audit reported zero known
vulnerabilities; dependency versions were not changed in this UI pass.

From [frontend](../../frontend):

```sh
npm run build
npm test
npx playwright install chromium
npm run test:browser
```

For screenshots and axe checks, run the local dev server and then, from the
project root:

```sh
NLP_AXE_PATH=/absolute/path/to/axe-core/axe.min.js node scripts/audit-ui.mjs after
```

Axe and Lighthouse were installed in a temporary tools directory outside the
project. They are not new application dependencies. The script can capture
layout/screenshots without axe; supply its path to include accessibility checks.

## Source-file inventory

Modified application files:

- [App.tsx](../../frontend/src/App.tsx), [main.tsx](../../frontend/src/main.tsx), [index.html](../../frontend/index.html), [package.json](../../frontend/package.json)
- [Header.tsx](../../frontend/src/components/layout/Header.tsx), [Footer.tsx](../../frontend/src/components/layout/Footer.tsx), [LibraryPhoto.tsx](../../frontend/src/components/media/LibraryPhoto.tsx)
- [HomePage.tsx](../../frontend/src/pages/home/HomePage.tsx), [NewsPages.tsx](../../frontend/src/pages/news/NewsPages.tsx)
- [LibraryPage.tsx](../../frontend/src/pages/shared/LibraryPage.tsx), [ServicePages.tsx](../../frontend/src/pages/shared/ServicePages.tsx), [AdditionalPages.tsx](../../frontend/src/pages/shared/AdditionalPages.tsx)
- [DeveloperPages.tsx](../../frontend/src/pages/shared/DeveloperPages.tsx), [DocumentPages.tsx](../../frontend/src/pages/shared/DocumentPages.tsx), [FeedbackPage.tsx](../../frontend/src/pages/shared/FeedbackPage.tsx)
- [App.test.tsx](../../frontend/src/App.test.tsx), [SYSTEM_DESIGN.md](../architecture/SYSTEM_DESIGN.md), [DESIGN_SYSTEM.md](../design/DESIGN_SYSTEM.md)

Created reusable code, tooling and assets:

- [design-system.css](../../frontend/src/styles/design-system.css)
- [search.ts](../../frontend/src/data/search.ts) and [search.test.ts](../../frontend/src/data/search.test.ts)
- [responsivePhoto.ts](../../frontend/src/components/media/responsivePhoto.ts)
- [preload-home.js](../../frontend/public/scripts/preload-home.js)
- [playwright.config.ts](../../frontend/playwright.config.ts) and [usability.e2e.ts](../../frontend/tests/browser/usability.e2e.ts)
- [audit-ui.mjs](../../scripts/audit-ui.mjs) and [optimize-library-images.py](../../scripts/optimize-library-images.py)
- [Responsive image derivatives](../../frontend/public/images/optimized), this report, JSON/HTML audit reports and the screenshot gallery

## Remaining checks

PHP/SMTP execution is still unverified because PHP and private mail
configuration are unavailable here. Existing external archive links, staff
details and institutional content require their separate publication checks.
No external mail, production hosting, credentials or deployment configuration
was changed. Real-device/assistive-technology checks, production cache/compression
settings and approved crawler policy should be completed on staging before
production approval.
