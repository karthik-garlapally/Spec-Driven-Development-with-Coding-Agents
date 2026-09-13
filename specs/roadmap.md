# Roadmap

Phases are intentionally small — each one is a shippable slice of work, independently reviewable and testable.

---

## Phase 1 — Hello Hono ✅ COMPLETE
- Install and configure Hono with `tsx` dev server
- Single `/` route returning a styled placeholder home page via Hono JSX
- TypeScript types confirmed end-to-end (`strict: true`)
- Responsive layout (mobile-first, 40% of users are on mobile)
- Vitest test suite passing

---

## Phase 2 — Agents & Ailments

Phases 2–5 from the original roadmap (Base Layout, Agent List, Agent Detail, Ailments Catalog) are combined into one feature. These are tightly coupled: the layout is only meaningful once there is data to display, and agents without ailments are incomplete profiles. Implementing them together produces a shippable, coherent feature rather than a series of stubs.

- Server-side JSX layout component (header, nav, main, footer) shared by all routes
- SQLite database + migrations: `agents` and `ailments` tables
- Seed data: a handful of fictional agents with ailments
- `/agents` page — list all agents
- `/agents/:id` page — individual agent profile (name, model type, status, ailments)
- `/ailments` page — ailment catalog
- Link agents to one or more ailments
- Tests for all new routes

## Phase 3 — Therapies & Booking
- `therapies` table + seed data
- `/therapies` list page
- Map ailments → recommended therapies
- `appointments` table (agent, therapist, datetime, status)
- Form to book an appointment from an agent's detail page
- Basic validation and confirmation page
- Tests for booking flow

## Phase 4 — Staff Dashboard
- `/dashboard` with summary counts: agents, open appointments, ailments in-flight
- Simple table views for staff to manage records
- Mary's dashboard is now real
- Tests for dashboard data

## Phase 5 — Polish & Hardening
- Responsive layout audit across all pages (Steve's modern-browser requirement; 40% mobile)
- Semantic HTML audit
- Keyboard navigation and focus styles
- Error pages (404, 500)
- Input sanitization on all forms
- Basic logging middleware

---

Later phases (not yet planned): auth, email notifications, therapist profiles, reporting.
