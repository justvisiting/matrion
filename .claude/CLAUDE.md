# Matrion

Marketing site for **Matrion** (https://matrion.in), a deep tech company (Matrion LLP, Bengaluru) with three products: **Nivida AI** (AI-driven procurement for public sector tenders: drafts the tender, checks it before publishing, answers vendor questions and issues correction notices, screens and evaluates bids; never approves, publishes or awards; deploys on government cloud, own servers or fully offline), **AI Research** (generative AI for research search, discovery and conversation) and **Sutradhar** (AI-assisted SDLC management: requirements gap analysis, traceability, test generation, static analysis, knowledge-graph search, skeleton code; deploys on-premise/air-gapped, private, MeitY-empanelled government or public cloud).

## Layout
- `web/` — Vite + React + TypeScript single-page site. No backend.
  - `src/App.tsx` — all page sections and their copy (content arrays at the top).
  - `src/index.css` — design tokens on `:root`, light theme via `prefers-color-scheme`.
  - `src/config.ts` — required env (`VITE_CONTACT_EMAIL` in `web/.env`); throws at startup when unset.

## Commands (run in `web/`)
- `npm run dev` · `npm run build` · `npm run lint`
- `npm test` — Vitest + Testing Library; JUnit written to `web/reports/junit.xml`.

## Rules
- Tests first: the specs in `src/App.test.tsx` pin the content contract (brand, deep-tech positioning, exactly three products — Nivida AI (procurement: steps, deployment, tender-office fit), AI Research (search, discovery, conversation) and Sutradhar (SDLC capabilities + deployment options) — no AutoNav/drone copy remains, and nav anchors resolve).
- Copy must not claim performance numbers, customers or milestones that haven't been confirmed.
