# MVP Implementation Plan

## What This Is

This document covers the implementation of **Phases 3, 4, and 5** of the roadmap — everything needed to reach a demonstrable MVP beyond the Agents & Ailments foundation already in `main`.

This is a larger-than-normal implementation step, taken deliberately because:
- The Constitution is established and stable
- Phase 1 (Hello Hono) and Phase 2 (Agents & Ailments) are merged, tested, and verified
- The architecture patterns (migrations, seeds, Hono routes, PicoCSS, JSX components) are proven

## Scope

### ✅ Already complete (DO NOT re-implement)
- Phase 1 — Hello Hono
- Phase 2 — Agents & Ailments

### 🎯 MVP target (implement in order)
- Phase 3 — Therapies & Booking
- Phase 4 — Staff Dashboard
- Phase 5 — Polish & Hardening (scoped subset only)

---

## Phase 3 — Therapies & Booking

### Database migrations (continuing from 003)

**004_create_therapies.sql**
```sql
CREATE TABLE IF NOT EXISTS therapies (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL,
  description TEXT    NOT NULL
);
```

**005_create_ailment_therapies.sql**
```sql
CREATE TABLE IF NOT EXISTS ailment_therapies (
  ailment_id  INTEGER NOT NULL REFERENCES ailments(id),
  therapy_id  INTEGER NOT NULL REFERENCES therapies(id),
  PRIMARY KEY (ailment_id, therapy_id)
);
```

**006_create_appointments.sql**
```sql
CREATE TABLE IF NOT EXISTS appointments (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_id     INTEGER NOT NULL REFERENCES agents(id),
  therapy_id   INTEGER NOT NULL REFERENCES therapies(id),
  scheduled_at TEXT    NOT NULL,
  status       TEXT    NOT NULL DEFAULT 'pending'
                       CHECK(status IN ('pending','confirmed','cancelled','completed')),
  notes        TEXT,
  created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
);
```

### Seed additions
- 6 therapies (e.g. "Contextual Breathing", "Prompt Boundary Setting", "Hallucination Journaling")
- Ailment → therapy links (multiple therapies per ailment)
- 3–5 sample appointments (agent + therapy + scheduled date)

### Routes
- `GET /therapies` — list all therapies with name and description
- `GET /therapies/:id` — therapy detail with linked ailments
- `GET /agents/:id` — **update** to add "Book Appointment" button
- `GET /appointments/new?agent_id=X` — booking form (therapy selector + datetime)
- `POST /appointments` — form submission: validate, insert, redirect to confirmation
- `GET /appointments/:id` — confirmation page

### Components
- `TherapiesList.tsx` — list of therapies
- `TherapyDetail.tsx` — therapy profile with linked ailments
- `AppointmentForm.tsx` — booking form
- `AppointmentConfirmation.tsx` — post-booking confirmation

### Navigation update
- Add `/therapies` link to `<nav>` in `Layout.tsx`

---

## Phase 4 — Staff Dashboard

### Route
- `GET /dashboard` — staff overview page

### Data queries (read-only, no new tables)
- Total agent count
- Count by status (active / on_leave / discharged)
- Total ailment count
- Total therapy count
- Total appointment count
- Appointment count by status (pending / confirmed / cancelled / completed)
- 5 most recent appointments (agent name, therapy name, scheduled_at, status)

### Component
- `Dashboard.tsx` — summary cards + recent appointments table

### Navigation update
- Add `/dashboard` link to `<nav>` in `Layout.tsx`

---

## Phase 5 — Polish & Hardening (MVP scope)

The full Phase 5 is planned for later. For MVP, only include:

- Global 404 handler (already done in index.tsx — verify)
- Form input validation on appointment booking (server-side: required fields, valid agent_id, valid therapy_id, valid date format)
- `overflow-x: auto` on all tables for mobile safety
- Verify nav links work at 375px viewport

**Explicitly deferred** (post-MVP):
- Auth, email notifications, semantic HTML audit, keyboard navigation, logging middleware

---

## Task Groups (implementation order)

| Group | Work |
|-------|------|
| G1 | Migrations 004–006, seed therapies + appointments |
| G2 | `GET /therapies`, `GET /therapies/:id` |
| G3 | Appointment form + POST handler + confirmation |
| G4 | Update `GET /agents/:id` with booking link |
| G5 | `GET /dashboard` |
| G6 | Nav updates (`/therapies`, `/dashboard`) |
| G7 | MVP Polish (form validation, mobile table fix) |
| G8 | Tests for all new routes and booking flow |

---

## Architectural constraints (from Constitution)

- No ORM — raw SQL via `better-sqlite3`
- No React — Hono JSX only
- PicoCSS classless as base; `styles.css` for overrides
- Strict TypeScript (`"strict": true`)
- All new dependencies pinned (no `^`)
- Tests required: `npm test` must pass before merge
- Mobile-first: 40% of users are on mobile

---

## Validation Criteria

### Automated (must all pass — `npm test`)
- Migrations 004–006 run without error; idempotent
- `therapies` and `ailment_therapies` tables exist after migration
- `appointments` table exists after migration
- After seeding: therapies count ≥ 5, appointments count ≥ 3
- `GET /therapies` → HTTP 200, body contains therapy names
- `GET /therapies/:id` → HTTP 200, body contains therapy name
- `POST /appointments` with valid data → HTTP 302 redirect
- `POST /appointments` with missing fields → HTTP 400 / re-render form
- `GET /dashboard` → HTTP 200, body contains "agents" and "appointments"

### Manual smoke test
- [ ] `/therapies` lists therapies with descriptions
- [ ] Clicking a therapy navigates to `/therapies/:id`
- [ ] `/agents/:id` shows a "Book Appointment" link/button
- [ ] Booking form shows therapy dropdown and date picker
- [ ] Submitting valid booking shows confirmation page
- [ ] `/dashboard` shows agent counts by status
- [ ] `/dashboard` shows recent appointments table
- [ ] Nav has links to `/`, `/agents`, `/ailments`, `/therapies`, `/dashboard`
- [ ] At 375px viewport — nav and tables do not overflow horizontally
