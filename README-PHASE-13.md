# Phase 13 — Heritage content and document centre

Cumulative Phase 12 source update; includes the prior calendar, contacts and feedback files. Requires the existing Vite project, dependencies, config/site.ts and local image assets. Does not replace any images or dependencies. Back up your local changes before extraction.

From project root: unzip -o NLP-Phase-13-Heritage-Documents.zip
Then: cd frontend && npm run typecheck && npm run build

Local routes: #/manuscripts, #/library-rates, #/downloads, #/children-library, #/leadership.

Quarterly rate maintenance: `python3 scripts/publish-library-rates.py /path/to/approved.pdf --year 2027 --quarter 1 --issued YYYY-MM-DD --reference 'OFFICIAL REFERENCE'` (substitute actual approved date/reference). This preserves earlier notices, automatically calculates period dates and updates the static JSON manifest. Rebuild and publish the new dist; alternatively authorized hosting administrator can publish the updated PDF and index.json together. Future quarters show the signed PDF only; add separately verified HTML rates if desired. No new rates are estimated. Do not publish unapproved documents. The latest uploaded quarter is not necessarily the current quarter: date matching controls the label.

Image audit: `sudo apt install python3-pil` then `python3 scripts/audit-library-images.py`. Source images remain local. Approved official portraits should be placed in `frontend/public/images/leadership/` as pm.webp, minister.webp, state.webp, parliament.webp, secretary.webp and dg.webp. Low-res portraits are omitted; other image placeholders may be blank until qualifying images are installed. The generated facade remains labeled architectural illustration. Actual site photographs should replace illustrative photos when available.

Legacy content: `python3 scripts/inventory-legacy-pages.py /path/to/authorized-plesk-backup --out legacy-review.json`. Outputs a reviewable text/link inventory; does not auto-publish anything. See docs/phase13-sources.md for coverage, inaccessible pages, and supplementary photo sources. Content review and browser testing remain required. PDFs are unmodified. No full typecheck or browser QA was performed here because the local WSL application and node_modules are unavailable.
