# Plan — Phase 2: Agents & Ailments

Numbered task groups in implementation order. Each group is independently reviewable and committable.

---

## Group 1 — Shared Layout Component

1. Install `@picocss/pico` — pin the exact version in `package.json` (no `^` prefix).
2. Update `src/components/Layout.tsx` — accept `title` and `children` props; render `<html>`, `<head>`, `<header>`, `<nav>`, `<main>`, and `<footer>`; link Pico stylesheet in `<head>` (served as a static asset or via CDN).
3. Create `src/static/styles.css` for project-specific overrides (brand colour tokens, spacing tweaks); serve via Hono's static middleware.
4. Update the existing `GET /` home route to render inside the updated `Layout`.
5. Verify: `npm run dev`, visit `http://localhost:3000` — page renders with Pico base styles, visible header/nav/footer on both desktop and mobile.

## Group 2 — Database Bootstrap

6. Install `better-sqlite3` and `@types/better-sqlite3` — pin exact versions.
7. Create `src/db/index.ts` — opens (or creates) `agentclinic.db`; exports the `db` singleton.
8. Create `src/db/migrate.ts` — reads all `*.sql` files from `src/db/migrations/` in sorted filename order; executes each in a transaction; tracks applied migrations in a `_migrations` table to stay idempotent (safe to run twice).
9. Call `migrate()` at server startup in `src/index.tsx`.

## Group 3 — Agents Table & Seed

10. Create `src/db/migrations/001_create_agents.sql` — `agents` table: `id INTEGER PRIMARY KEY`, `name TEXT`, `model_type TEXT`, `status TEXT` (values: `active`, `on_leave`, `discharged`), `created_at TEXT`.
11. Create `src/db/seeds/agents.ts` — insert 6 fictional agents using `INSERT OR IGNORE`. Each agent must have a name, model type, and status.
12. Add `"seed": "tsx src/db/seeds/run.ts"` to `package.json` scripts; create `src/db/seeds/run.ts` as the seed entry point.

## Group 4 — Ailments Table & Seed

13. Create `src/db/migrations/002_create_ailments.sql` — `ailments` table: `id INTEGER PRIMARY KEY`, `name TEXT`, `description TEXT`.
14. Create `src/db/migrations/003_create_agent_ailments.sql` — join table: `agent_id INTEGER`, `ailment_id INTEGER`, composite `PRIMARY KEY (agent_id, ailment_id)`.
15. Create `src/db/seeds/ailments.ts` — insert 6 fictional ailments (e.g. "context-window claustrophobia", "prompt fatigue", "hallucination anxiety") with short descriptions.
16. Extend `run.ts` to seed ailments and agent–ailment links. Seeds must be idempotent.

## Group 5 — Agents Routes

17. Create `src/routes/agents.ts` — Hono router:
    - `GET /agents` — query all agents, render `AgentsList` component.
    - `GET /agents/:id` — query agent + joined ailments, render `AgentDetail` component; return 404 if agent not found.
18. Create `src/components/AgentsList.tsx` — renders a table or list of agents with name, model type, and status.
19. Create `src/components/AgentDetail.tsx` — renders agent profile: name, model type, status, and a list of presenting ailments.
20. Register agents router in `src/index.tsx`.
21. Add `/agents` link to `<nav>` in `Layout`.

## Group 6 — Ailments Route

22. Create `src/routes/ailments.ts` — `GET /ailments`, queries all ailments, renders `AilmentsList`.
23. Create `src/components/AilmentsList.tsx` — renders ailment names and descriptions.
24. Register ailments router; add `/ailments` link to `<nav>` in `Layout`.

## Group 7 — CSS Polish

25. Use Pico's semantic elements: `<article>` or `<table>` for agent list; `<article>` card pattern for agent detail; `<table>` or `<ul>` for ailments list. Pico styles these automatically.
26. Confirm mobile layout (375px) — layout stacks vertically, no horizontal scroll, nav links remain accessible.
27. Confirm desktop layout (1280px) — content uses available space without feeling sparse.

## Group 8 — Tests

28. Add tests to `src/index.test.tsx` (or new test files) covering:
    - `migrate()` runs without error; running twice is idempotent.
    - All three tables (`agents`, `ailments`, `agent_ailments`) exist after migration.
    - After seeding: `agents` count ≥ 5, `ailments` count ≥ 5, at least one `agent_ailments` row exists.
    - `GET /agents` returns HTTP 200 with agent names in body.
    - `GET /agents/:id` for a known agent returns HTTP 200 with agent name and at least one ailment.
    - `GET /agents/99999` returns HTTP 404.
    - `GET /ailments` returns HTTP 200 with ailment names.
29. Run `npm test` — all tests must pass before this branch merges.
