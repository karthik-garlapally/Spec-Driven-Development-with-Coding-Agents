# Requirements — Phase 2: Agents & Ailments

## Scope

Phase 2 delivers the first real content of AgentClinic: a shared layout system, a SQLite database with seed data, and the first two domain entities — agents and ailments.

These were originally Phases 2–5 in the initial roadmap and are combined here because they are tightly coupled: the layout is only meaningful with data to display, and agents without ailments are incomplete profiles. Implementing them together produces a shippable, coherent feature.

## Decisions

### Layout
- A server-side JSX `Layout` component wraps every route: `<header>`, `<nav>`, `<main>`, `<footer>`.
- CSS uses **PicoCSS** (classless variant) as the base styling layer — semantic HTML elements (`<table>`, `<article>`, `<nav>`) receive sensible styles automatically, with no class names required.
- A minimal `styles.css` supplements Pico with project-specific overrides (brand colour tokens if needed).
- Mobile-first responsive layout is provided by Pico out of the box; 40% of users are on mobile (see `specs/mission.md`).

### Database
- SQLite via `better-sqlite3`.
- Migrations are plain `.sql` files (e.g. `001_create_agents.sql`) in `src/db/migrations/`, executed in filename order at startup.
- A TypeScript bootstrap function tracks applied migrations in a `_migrations` table — running migrations twice is safe (idempotent).
- No ORM; queries are written directly in TypeScript using `better-sqlite3`.

### Seed Data
- Seed scripts populate `agents` and `ailments` tables with fictional but coherent entries.
- Seeds use `INSERT OR IGNORE` — safe to run more than once.
- Seed entry point: `npm run seed`.

### Routes
- `GET /agents` — list all agents: name, model type, status.
- `GET /agents/:id` — agent profile: name, model type, status, presenting ailments. Returns 404 if agent not found.
- `GET /ailments` — list all ailments with names and descriptions.
- Agents and ailments are linked via a join table (`agent_ailments`).

### Testing
- Tests are required per the Constitution's testing policy (`specs/tech-stack.md`).
- Tests cover: migration idempotency, table existence, seed counts, all new route responses.
- No tests for CSS class names or visual styling.

## Context

This phase establishes patterns that every later phase builds on:
- The `Layout` component is the base for all future pages.
- The migration + seed pattern is reused in Phases 3, 4, and 5.
- The agent detail page is the anchor for appointment booking in Phase 3.

See `specs/mission.md` for domain context and `specs/tech-stack.md` for stack constraints.

## Out of Scope
- Therapies, appointments, and the staff dashboard (later phases).
- Auth, email, or external integrations.
- Error pages and input sanitization (Phase 5).
- Write operations (create/update/delete agents or ailments) — read-only for now.
