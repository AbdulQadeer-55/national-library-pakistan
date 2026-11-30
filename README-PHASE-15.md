# Phase 15 - KB-inspired navigation and multilingual typography
Targeted update for the Phase 13 website with Phase 14 portraits/developer credit installed. This patch intentionally does not overwrite any portrait, PDF, quarterly index, contact data, calendar, backend or footer file.

1. Back up frontend/src and extract this archive at the project root.
2. In frontend, install local fonts:
   npm install @fontsource-variable/eb-garamond @fontsource-variable/noto-naskh-arabic @fontsource-variable/noto-nastaliq-urdu
3. npm run typecheck && npm run build
4. npm run dev

The reference is https://www.kb.nl/en. Its audience-oriented navigation is adapted to existing NLP services, not copied as Dutch services. A third-party inventory reports Adobe Garamond Pro; EB Garamond is an open-source approximation, not the original licensed font. Source Sans 3 remains the body font. The homepage includes an excerpt from Surah Taha 20:114 (https://quran.com/20/114), with Urdu and English renderings. Institutional approval is advised before public launch. No full Urdu translation or language switch is implied.

Checks: all 23 TS/TSX files of the assembled Phase 13+14+15 overlay transpiled without syntax errors; new CSS parsed; all 44 previous canonical routes retained and all menu links point to existing routes. Full project type checking and browser testing require the user's installed dependencies and project base files. This is not a standalone application.
