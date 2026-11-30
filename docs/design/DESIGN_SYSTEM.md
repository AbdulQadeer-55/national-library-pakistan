# Institutional design system

The website retains the National Library of Pakistan's official mark, bilingual
identity, font families, primary Pakistan green and existing navigation groups.
The shared rules live in
[design-system.css](../../frontend/src/styles/design-system.css), imported after
the existing feature styles by [App.tsx](../../frontend/src/App.tsx).

## Tokens and hierarchy

| Role | Token / value |
| --- | --- |
| Primary brand and interactive text | `--nlp-green: #01411C` |
| Dark institutional surfaces | `--nlp-forest: #073421` |
| Brand accent | `--nlp-sage: #A9CDB4` |
| Mastheads and tinted sections | `--nlp-mint: #DCEBE0` |
| Quiet card backgrounds | `--nlp-paper: #FAF9F5` |
| Text / secondary text | `#14271D` / `#526259` |
| Decorative rules / control boundaries | `#CBDACF` / `#718477` |
| Error text | `#8B341A` |
| Container | 1440px maximum, fluid 20–64px gutters |
| Spacing scale | 8, 16, 24, 32px; fluid section spacing 40–72px |
| Corners | 2px |
| H1 | Fluid 36–64px, 600 weight, 1.12 line height |
| H2 | Fluid 30–44px, 600 weight, 1.18 line height |
| H3 / card titles | Fluid 22–28px, 600 weight, 1.3 line height |
| Body | Fluid 16–18px, 1.65–1.75 line height |
| Captions | 14px, 1.5 line height |

Headings continue to use locally hosted EB Garamond Variable, with Source Serif
4 and Georgia as fallbacks. Body text uses Source Sans 3 Variable. Urdu uses Noto
Nastaliq Urdu Variable and Arabic uses Noto Naskh Arabic Variable. The redundant
static Urdu font import was removed; the active variable family is unchanged.
Arabic and Urdu language/direction attributes remain in the markup.

## Component conventions

Service, news, history and profile mastheads use the same mint surface, dark
headings and readable secondary text. Breadcrumb links are underlined. New
content should use semantic heading levels rather than selecting a heading tag
for its visual size.

Primary actions have a 48px minimum height; supporting action links and calendar
month controls use 44px targets. Controls share their font, 2px corners, border
color and visible focus treatment. Focus uses a green outline with a white
separation ring; dark sections reverse the treatment. Links in prose are
underlined, and active navigation uses more than color alone.

Cards use restrained borders and color changes rather than elevation, image
zoom or decorative gradients. Static contact and leadership cards do not move
on hover. Reduced-motion preferences disable transitions and animation.

Forms retain native labels, field constraints and validation. Feedback exposes
its busy state, announces results and has a bounded network timeout. Existing
SMTP/CSRF behavior is unchanged. Search recognizes visitor terms such as opening
hours, reader cards and quarterly notices, and explains empty results.

The homepage developer section keeps all existing information with a smaller
portrait, quieter skill labels and subordinate headings. The dedicated profile
and footer use the same type and color system. Institutional services retain
the dominant visual emphasis.

## Responsive media and maintenance

The homepage panorama has 768/1440/2172px derivatives; editorial photos have
640/1280px derivatives. Browser `srcset` selection and explicit dimensions reduce
transfer and reserve layout space. Originals, captions and credits are retained.
Missing editorial images use a descriptive placeholder within the same frame.

[optimize-library-images.py](../../scripts/optimize-library-images.py) generates
editorial derivatives using cwebp. [responsivePhoto.ts](../../frontend/src/components/media/responsivePhoto.ts)
falls back to original paths when derivatives are absent. News photographs are
only requested when the corresponding local asset is present at build time.

The existing feature styles remain for compatibility. Make new shared
presentation changes in the token sheet; keep component-specific layout in the
feature stylesheet and avoid introducing another competing global theme.

## Verification

The review covers 320, 375, 425, 768, 1024, 1280, 1440, 1920 and 2560px widths.
See the [UI review](../ui-review/README.md) for measurements, screenshots, exact
test commands, limitations and the source-file inventory. Automated checks
support the WCAG 2.2 AA target; they do not certify full conformance.
