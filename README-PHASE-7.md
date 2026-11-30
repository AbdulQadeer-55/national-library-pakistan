# Phase 7 — NLP Heritage Edition

Apply from the root of the existing project after Phases 4, 5 and 6. No package installations are required. The update replaces App, Header, Footer and HomePage, adds HeritagePage and LeadershipPage, a historical data module, a scoped stylesheet and the transparent NLP logo. Existing catalogue, public service pages and local photos are retained. Keep `frontend/public/images/nlp-building.webp` from the previous step; the hero falls back to `building.jpg` if missing.

Run `cd frontend && npm run typecheck && npm run build && npm run dev`.

Historical source: https://nlp.gov.pk/about_nlp.html (1951–1993 milestones and institutional history); resources: https://nlp.gov.pk/resources.html; leadership and published hours: https://nlp.gov.pk/. Conflicting totals and opening hours on older pages should be reconciled with the relevant offices. The original low-resolution portraits are not retouched or AI-reconstructed. Use approved high-resolution portraits before publication. The panoramic building visual is an AI-assisted architectural illustration and should be replaced with an approved photograph if it is not accurate.

This update is a frontend design upgrade, not a completed CMS, bilingual deployment or production service. Existing legacy service links need migration before domain cutover. Keep the old site and staging separate. The developer attribution is subject to approval. Animation uses CSS, honours reduced-motion preference and does not require Adobe Flash.
