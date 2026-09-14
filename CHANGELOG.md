# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Added
- Phase 2 Agents & Ailments — full implementation
- SQLite database with `better-sqlite3` (pinned 11.9.1); migrations via plain SQL files
- Migration runner (`src/db/migrate.ts`) — idempotent, tracks applied migrations in `_migrations` table
- Three migration files: `agents`, `ailments`, `agent_ailments` join table
- Seed data: 6 fictional agents, 6 ailments, and agent–ailment links
- `npm run seed` script
- `GET /agents` route — lists all agents with name, model type, status
- `GET /agents/:id` route — agent profile with presenting ailments; returns 404 for unknown IDs
- `GET /ailments` route — lists all ailments with descriptions
- PicoCSS 2.0.6 (classless variant) as base CSS layer; served as static asset
- `static/styles.css` project-specific overrides (brand colour tokens)
- Updated `Layout.tsx` — PicoCSS dark theme, inline header/nav/main/footer, nav links to all routes
- 21 Vitest tests — migrations, seed data, all routes (all passing)
- Constitution updated: PicoCSS added to Core table and CSS Approach section in `specs/tech-stack.md`
- Phase 2 feature specification committed: `specs/2026-09-13-agents-and-ailments/`
- MVP Phase 3 (Therapies & Booking) and Phase 4 (Staff Dashboard) implementation
- Migrations 004 (therapies), 005 (ailment_therapies), 006 (appointments)
- Seed data for therapies and sample appointments
- `GET /therapies` and `GET /therapies/:id` routes
- `GET /appointments/new`, `POST /appointments`, and `GET /appointments/:id` for booking flow
- Server-side form validation for appointment booking
- `GET /dashboard` route for staff overview
- Nav bar updated with Therapies and Dashboard links
- `styles.css` updated with responsive grid and scrollable tables for mobile support
- 16 new Vitest test cases covering all new MVP routes, migrations, and seeds

---

## [0.2.0] — 2026-09-13

### Added
- Responsive design: mobile-first breakpoints at 768px, 640px, and 375px
- Vitest test suite (`src/index.test.tsx`) with 7 passing tests for Phase 1
- Testing policy in Constitution (`specs/tech-stack.md`)
- Mobile usage product insight in Constitution (`specs/mission.md`)

### Changed
- Roadmap replanned: original Phases 2–5 combined into "Agents & Ailments"; phases renumbered
- Hello Hono feature specification updated to include testing and responsive requirements
- CHANGELOG workflow established; changelog skill created

---

## [0.1.0] — 2026-09-13

### Added
- Project Constitution: `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`
- Hello Hono feature specification: `specs/2026-09-13-hello-hono/plan.md`, `requirements.md`, `validation.md`
- Hono server entry point (`src/index.tsx`) on port 3000
- Home page component (`src/pages/Home.tsx`) with hero section and feature preview cards
- Layout shell (`src/components/Layout.tsx`) composing Header, Main, Footer sub-components
- `src/components/Header.tsx` — sticky nav with logo
- `src/components/Main.tsx` — content slot
- `src/components/Footer.tsx` — brand tagline
- `static/style.css` — dark theme, CSS custom properties, hover animations
- `npm run dev` (tsx watch), `npm run typecheck` (tsc --noEmit) scripts
- Hono 4.6.3 pinned; `"strict": true` TypeScript enforced
