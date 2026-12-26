# Contemporary Pakistani Editorial design system

The current approved theme preserves the National Library's official mark,
bilingual identity, navigation hierarchy and institutional content. The approved
palette and five type families replace the preceding green/ivory/gold theme.

## Shared architecture

[design-system.css](../../frontend/src/styles/design-system.css) owns semantic
colors, type families, spacing and component geometry. Existing feature sheets
retain their layouts. [contemporary.css](../../frontend/src/styles/contemporary.css)
maps legacy feature surfaces to the approved light theme;
[motion.css](../../frontend/src/styles/motion.css) owns timing and interaction
states. [App.tsx](../../frontend/src/App.tsx) imports them in that order after
feature styles. Keep new tokens in the shared sheet, not individual features.

| Role | Value |
| --- | --- |
| Signature Jade / interactive text | `#146B52` |
| Fresh Emerald / decorative accent | `#249D78` |
| Porcelain Mint / mastheads | `#E5F4EE` |
| Cloud Mint / quiet sections and footer | `#F5FAF8` |
| Pure White / cards and controls | `#FFFFFF` |
| Deep Ink / primary text | `#172D27` |
| Soft Graphite / secondary text | `#526760` |
| Mist Border / decorative rules | `#DCE9E3` |

Jade supplies control boundaries and meaningful text. Emerald and Mist are
reserved for decoration where contrast is not sufficient for small text or
essential control boundaries. Legacy forest/gold variable names remain aliases
to Jade for compatibility; they do not introduce dark sections or gold.

## Typography and layout

Headings use locally hosted Cormorant Garamond Variable. Editorial prose and
translation use Newsreader Variable. Controls and body text use Manrope
Variable. Urdu uses Gulzar; Arabic uses Amiri. Language and direction attributes
remain in the markup. The religious content has no motion.

The container remains 1440px maximum with fluid 20–64px gutters. The spacing
scale is 8/16/24/32px with 40–72px section spacing. Most H1s are 36–64px; the
homepage editorial title is 44–88px, adjusted to 40–56px on phones. H2 is 30–44px,
H3 is 22–28px, body 16–18px, captions 14px. Use semantic heading levels.

Actions are at least 44px tall, with visible focus outlines and underlined prose
links. Navigation retains disclosure buttons, ArrowDown entry, Escape return,
active indicators and focus restoration after routes. The mobile menu overlays
below the header with a scroll area bounded by the measured header height
and top-aligned flex children. Search overlays use the same viewport allowance.

The footer uses a light institutional directory, responsive two-column
institution links, a white credit panel, policy links and motion/back-to-top
controls. Professional information stays subordinate to library services. The
requested experience-duration and public/private claims were removed.

## Motion rules

| Purpose | CSS token | Duration |
| --- | --- | --- |
| Micro feedback | `--motion-micro` | 160ms |
| Hover | `--motion-hover` | 240ms |
| Component | `--motion-component` | 360ms |
| Section | `--motion-section` | 620ms |
| Hero | `--motion-hero` | 960ms |
| Stagger | `--motion-stagger` | 65ms |

Easing is `cubic-bezier(0.16, 1, 0.3, 1)` with
`cubic-bezier(0.22, 1, 0.36, 1)` for editorial imagery. Native Web Animations and
Intersection Observer coordinate one-time entrances; CSS handles interactions.
Calendar regions use native View Transitions when available. No animation
library, scroll interception, persistent loop or pinned section is required.

Content is visible in the baseline CSS. Animations use backwards fill only
while active, then are cancelled. Keyboard focus finishes an entrance that
contains its target. Routes and preferences clean up animations, observers and
frames. Low-core/low-memory/data-saving devices omit counters and parallax and
use shorter card entrances. Only the illustrated hero can have 16px parallax;
official photography, manuscripts, logos and religious content are protected.

Device reduced motion always wins. The footer preference can further reduce
motion and is stored locally, with an in-session fallback if storage fails.
Both CSS and JavaScript honor live preference changes. Counter screen-reader
values always expose the final institutional figure, and a reserved final width
prevents shifting. There are no continuous animations requiring playback UI.

## Verification and maintenance

[UI review](../ui-review/README.md) preserves previous reports; the
[current motion report](../ui-review/MOTION_IMPLEMENTATION.md) records the latest
implementation, screenshots, tests and measurement limits. Automated audits
support WCAG 2.2 AA targets but cannot certify conformance or replace manual
assistive-technology and physical-device review.
