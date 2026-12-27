<div align="center">

  <img src="./nlp-logo.png" alt="National Library of Pakistan logo" width="110" />

  <h1>National Library of Pakistan</h1>

  <p><strong>Website Redevelopment Project</strong></p>
  <p>A modern digital gateway to Pakistan’s knowledge, culture, and literary heritage.</p>

  <p>
    <a href="#overview">Overview</a> ·
    <a href="#technology">Technology</a> ·
    <a href="#getting-started">Getting Started</a> ·
    <a href="#project-structure">Project Structure</a>
  </p>

</div>

---

## Overview

Website redevelopment for the **National Library of Pakistan**, under the **National Heritage & Culture Division, Government of Pakistan**.

The project brings together an editorial visual identity, responsive layouts, and accessible interface design to support the library’s public-facing digital experience.

> **Status:** In development. Hosting arrangements remain subject to NTC confirmation.

## Design Direction

- **National identity** — Pakistan green and white as the core visual palette.
- **Editorial typography** — clear hierarchy and reading-focused layouts.
- **Responsive experience** — interfaces designed for desktop, tablet, and mobile.
- **Accessibility** — inclusive navigation and readable content presentation.

## Technology

| Layer | Technology / Plan |
| --- | --- |
| Frontend | React, TypeScript |
| Build tooling | Vite |
| Styling | Tailwind CSS |
| Unit testing | Vitest |
| Browser testing | Playwright |
| Forms and email | PHP 8.2 or newer with PHPMailer |
| Database | None yet |
| Hosting | Plesk on Windows (IIS), see the [upload guide](docs/deployment/PLESK.md) |

## Getting Started

Install Node.js and npm, then run these commands from the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open [the local development site](http://127.0.0.1:5173).

### Development Commands

Run the following commands from the [frontend](./frontend/) directory:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check TypeScript types |
| `npm test` | Run unit tests |
| `npm run test:browser` | Run browser tests |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## Project Structure

| Directory | Purpose |
| --- | --- |
| [frontend](./frontend/) | Public website application and frontend tests |
| [backend](./backend/) | Backend source and supporting resources |
| [database](./database/) | Database resources |
| [deployment](./deployment/) | Deployment resources |
| [docs](./docs/) | Architecture, design, security, and user documentation |
| [scripts](./scripts/) | Project utilities and maintenance scripts |
| [tests](./tests/) | Project-level testing resources |

---

**Abdul Qadeer**
