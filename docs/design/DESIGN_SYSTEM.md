# Design system

White like the Library's building, lapis and gold like its manuscripts.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#ffffff` | Pages |
| `--mist` | `#f1f4fb` | Quiet bands |
| `--ink` | `#0e1733` | Text |
| `--lapis`, `--lapis-deep` | `#1e40b8`, `#101f60` | Actions, dark bands, footer |
| `--gold` | `#f2c14e` | One warm band per page, selection |

- **Tones:** a section sets `data-tone` (`white`, `mist`, `lapis`, `gold`). Components read `--bg`, `--fg`, `--quiet`, `--rule` and `--accent`, never the palette.
- **Type:** Newsreader for display, Instrument Sans for text, Noto Nastaliq Urdu, Amiri for Arabic.
- **Signature:** the wide, low arch of the Library's front, used to frame photographs and in the footer, where its fins become books.
- **Regions:** each has colours in `src/data/cultures.ts` and a pattern drawn by `scripts/generate-craft-patterns.py`. They appear only where that region is shown.
- **Motion:** `data-reveal`, `data-tilt`, `data-speed` and `data-fill` are handled in `src/motion`. Everything stops for visitors who prefer reduced motion.

Styles are in `src/styles`: `global` (tokens, base), `layout` (header, footer, page heads), `components`, `pages`, `regions`. `public/styles/loader.css` is also used before React starts.

Photographs of Pakistan are listed in `scripts/culture-images.json` with author and licence, and built by `scripts/import-culture-images.py`.
