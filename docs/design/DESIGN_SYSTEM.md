# Design system

White like the Library's building, with the green of the flag and marigold.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#ffffff` | Pages |
| `--mist` | `#f1f6ec` | Quiet bands |
| `--ink`, `--night` | `#0b2219`, `#06231a` | Text, header, dark bands, footer |
| `--green` | `#0b5d3b` | Actions, organogram |
| `--gold` | `#f7b21a` | Icons, frames, one warm band per page |

- **Tones:** a section sets `data-tone` (`white`, `mist`, `night`, `gold`). Components read `--bg`, `--fg`, `--quiet`, `--rule` and `--accent`, never the palette.
- **Type:** Bricolage Grotesque (condensed) for display, Instrument Sans for text, Noto Nastaliq Urdu, Amiri for Arabic.
- **Signature:** the Library's own front: its arch in the loader (`LibraryMark`), the footer (`LibraryFacade`), the picture frames and the 3D model.
- **Icons:** `src/components/ui/Icon.tsx`. One 48-unit grid, one line weight, one marigold part. `iconFor(path)` gives each page its icon.
- **Regions:** colours in `src/data/cultures.ts`, patterns drawn by `scripts/generate-craft-patterns.py`. They appear only where that region is shown.
- **3D:** `src/three`. `building.ts` is the Library, `relief.ts` the land and libraries, `stage.ts` the shared renderer. Scenes load when nearly on screen, rest when hidden, stand still for reduced motion, and fall back to a picture without WebGL.
- **Map:** the relief draws no boundaries. If borders are ever added, use the official map of the Survey of Pakistan.

Photographs of Pakistan are listed in `scripts/culture-images.json` with author and licence. Event photographs are in `public/images/events`, named in `src/data/news.ts`.
