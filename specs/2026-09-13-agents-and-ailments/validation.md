# Validation — Phase 2: Agents & Ailments

Phase 2 is complete and ready to merge when **all three criteria** below pass.

---

## 1. TypeScript Compiles Clean

```
npm run typecheck
```

Must exit with code 0 and produce no errors or warnings.

---

## 2. Vitest Tests Pass

```
npm test
```

All tests must pass. Required test coverage:

### Database / Migrations
- `migrate()` runs without error against a temp SQLite file.
- Running `migrate()` twice is idempotent (no duplicate-migration errors).
- After migration: `agents` table exists with columns `id`, `name`, `model_type`, `status`, `created_at`.
- After migration: `ailments` table exists with columns `id`, `name`, `description`.
- After migration: `agent_ailments` join table exists with columns `agent_id`, `ailment_id`.

### Seed Data
- After seeding: `SELECT COUNT(*) FROM agents` returns ≥ 5.
- After seeding: `SELECT COUNT(*) FROM ailments` returns ≥ 5.
- After seeding: at least one row exists in `agent_ailments`.
- Running seed twice does not duplicate rows (idempotent).

### Routes
- `GET /` returns HTTP 200 and HTML containing `<header`, `<main`, `<footer`.
- `GET /agents` returns HTTP 200 and response body contains at least one agent name.
- `GET /agents/:id` for a known seed agent returns HTTP 200, includes the agent's name and at least one ailment name.
- `GET /agents/99999` returns HTTP 404.
- `GET /ailments` returns HTTP 200 and response body contains at least one ailment name.

---

## 3. Manual Smoke Test Checklist

Start the dev server (`npm run dev`) and verify each item visually in a browser.

### Layout
- [ ] Header, nav, main, and footer are visible on every page.
- [ ] Nav contains working links to `/`, `/agents`, and `/ailments`.
- [ ] PicoCSS styles are applied — body text is styled, not a browser-default serif dump.
- [ ] Override `styles.css` loads (HTTP 200 in DevTools Network tab).
- [ ] At 375px viewport width: layout stacks vertically, no horizontal scroll, nav links remain accessible.
- [ ] At 1280px viewport width: content uses available space, no obvious layout breakage.

### Agents
- [ ] `/agents` lists at least 5 agents with name, model type, and status visible.
- [ ] Clicking an agent name navigates to `/agents/:id`.
- [ ] Agent detail page shows: name, model type, status, and at least one presenting ailment.
- [ ] Visiting `/agents/99999` renders a 404-style response (plain text or page).

### Ailments
- [ ] `/ailments` lists at least 5 ailments with names and short descriptions.

### Static Assets
- [ ] PicoCSS stylesheet loads (CDN or served file) with HTTP 200.
- [ ] Override `styles.css` loads with HTTP 200.
