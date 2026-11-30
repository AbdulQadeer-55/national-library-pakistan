# Phase 11: 2027 calendar + cumulative updates

This is a cumulative source overlay for the existing Vite React TypeScript project. It merges Phase 4 through Phase 10 source updates in sequence and adds Phase 11. It does not replace package.json, package-lock.json, vite.config.ts, tsconfig.json, src/main.tsx, src/config/site.ts, src/styles/global.css, or any public image. Existing project dependencies and all downloaded photographs are required. It includes the feedback backend example configuration, not live credentials. Back up or commit any local edits before extracting; existing files at matching source paths will be overwritten. Do not apply the older phases afterwards.

## Apply

From the project root: `unzip -o NLP-Phase-11-Cumulative-Calendar.zip`. Then `cd frontend && npm run typecheck && npm run build`, followed by `npm run dev` if successful. Open `http://localhost:5173/#/calendar`. The existing `/events` archive and feedback route are retained.

## Calendar publication workflow

The calendar covers January to December 2027. It includes 22 fixed annual observances / institutional anniversary dates with optional suggested activities. These are NOT confirmed NLP programmes. No approved 2027 schedule was available when preparing this update. The existing NLP news page contains 2025 event dates, which must not be reused as confirmed 2027 dates. The calendar is deliberately separate from historical news articles.

Edit `frontend/src/data/calendar.ts` to add approved programmes as distinct entries with `status: 'Confirmed NLP event'`, specific date, source announcement URL, approved description, venue and time if known. Review and remove suggested activities if they are not appropriate for public display. No registration, ticketing, backend CMS, email delivery or automatic syncing is implied. Holiday closures are not represented by this calendar. Religious lunar-date programmes are omitted until authoritative announcements are available. Dates use UTC for stable calendar display, and any confirmed local times should be written in PKT.

References: https://www.un.org/en/observances/list-days-weeks ; https://www.unesco.org/en/days ; https://www.unesco.org/en/days/world-book-and-copyright ; https://nlp.gov.pk/about_nlp.html ; https://nlp.gov.pk/news_events.html ; https://heritage.pakistan.gov.pk/ . The 24 August date is the documented inauguration anniversary, not an announced celebration.
