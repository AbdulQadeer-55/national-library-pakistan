# Phase 12: Institutional email directory

Cumulative source update based on Phase 11. Back up local changes before extracting. Existing images and dependencies are not included or replaced. Run `npm run typecheck && npm run build` in frontend after extraction.

16 user-supplied email addresses are centralized in `frontend/src/data/officeContacts.ts`, with existing telephone numbers retained. Department and relevant service pages show direct correspondence cards. The contact directory includes search and an email-only filter. The four posts with no supplied address remain without an address. HRS and AMO are left as abbreviations; confirm their precise official designations and inferred mailbox assignments before publication. Existing Reader Services and Children Library telephone entries remain, without invented email addresses. The Director (Technical) phone is the previously listed Director office number, and needs confirmation. No live mailbox verification has been performed.

Feedback submissions still use the existing server-side recipient apstodg@nlp.gov.pk. The direct mailto links only open a visitor's mail application, and do not send messages automatically. PHP/SMTP setup remains necessary for the feedback form. This is a public contact directory; confirm publication authorization for all institutional addresses.
