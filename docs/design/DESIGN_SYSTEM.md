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
- **Type:** Bricolage Grotesque in capitals for display, Instrument Sans for text, Instrument Serif italic for small accents, Noto Nastaliq Urdu, Amiri for Arabic.
- **Page order:** a dark title page (`PageHead`), a full-width photograph (`PhotoBand`), then `Band`s. A band is plain with a ruled heading, `split` with a heading that stays in view, or a rounded `panel`. Pages end with `Cta` where one action matters.
- **Lists:** `Rows`, `Steps`, `Faq`, `Checks`, `Facts` and `Card`, all in `src/components/ui/Kit.tsx`.
- **Floating bar:** any band with a `tab` appears in `PageBar`.
- **Signature:** one drawn landmark for each region and the Library (`src/data/landmarks.ts`). They form the homepage skyline (`Skyline`) and journey (`Journey`), the footer bookshelf (`Bookshelf`) and the loader (`PopUpBook`). Redraw them with `node scripts/generate-landmarks.mjs`; never add a political border.
- **Event photographs:** a photograph fills a space only when it is at least 1,100 pixels wide. Smaller ones are framed prints (`.print`), shown whole and near their own size.
- **News:** `useNews()` joins the written stories in `src/data/news.ts` with the live feed from `backend/news/update.php`.
- **Header:** it hides while the visitor scrolls down and returns on the way up, on focus and on a new page. Marigold belongs to Membership alone there.
- **River:** `River` sails one boat per region past the skyline. Symbols and stories are in `src/data/symbols.ts`, drawn by `scripts/generate-symbols.mjs`. On computers a landmark is named by its card, on touch screens by the line below it.
- **Library scene:** `LibraryScene` and the homepage `Skyline` share `useScene()`. The generator writes a `-night` drawing of each landmark. `LibraryScene` shows the building at dawn, day, sunset or night, from the sun over Islamabad (`src/lib/islamabadTime.ts`). Make the pictures again with `scripts/generate-library-scenes.py`. Keep words off the building.
- **Building pictures:** use `libraryByDay` and `libraryAtDusk` from `src/data/pictures.ts`. They are edited illustrations.
- **Icons:** `src/components/ui/Icon.tsx`. `iconFor(path)` gives each page its icon.
- **Regions:** colours in `src/data/cultures.ts`, patterns from `scripts/generate-craft-patterns.py`.
- **Motion:** `data-reveal`, `data-speed` and `data-fill` are handled in `src/motion`. Everything stops for visitors who prefer reduced motion.

Photographs of Pakistan are listed in `scripts/culture-images.json` with author and licence. Event photographs are in `public/images/events`, named in `src/data/news.ts`.
