# NLP portrait and developer credit update
Apply over Phase 13 (also compatible with the previous leadership-specific update). This is a focused patch, not a standalone website. It replaces only the leadership image assets, HeritagePages.tsx, Footer.tsx and two scoped stylesheets. Back up these files before extraction.

The seven portrait assets are AI-assisted versions approved as a visual direction in chat, not verified official photographs. Compare each with the original and obtain appropriate approval before public deployment. Retain original images outside these destination paths. The developer credit is placed in the footer, separate from official leadership; the official Computer Section email is programmer@nlp.gov.pk and the supplied mobile number is shown. Obtain institutional approval for the attribution and public phone number before deployment. To omit the phone, remove the tel link from Footer.tsx (and Phone from the import).

Run npm run typecheck && npm run build from frontend, then npm run dev. Inspect the footer at desktop and mobile widths and the /#/leadership route. No backend, official PDFs, or other public page files are changed by this patch.
