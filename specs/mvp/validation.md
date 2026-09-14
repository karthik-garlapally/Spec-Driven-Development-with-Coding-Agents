# MVP Validation Scorecard

The MVP is ready to demo when all criteria below are satisfied.

---

## 1. TypeScript compiles clean

```
npm run typecheck
```

Must exit 0 with no errors.

---

## 2. All Vitest tests pass

```
npm test
```

Must exit 0. Required coverage:

### Phase 3 — Therapies & Booking

**Migrations**
- [ ] Migrations 004, 005, 006 run without error
- [ ] Running all migrations twice is idempotent
- [ ] `therapies` table exists with columns `id`, `name`, `description`
- [ ] `ailment_therapies` join table exists
- [ ] `appointments` table exists with columns `id`, `agent_id`, `therapy_id`, `scheduled_at`, `status`, `notes`, `created_at`

**Seed**
- [ ] After seeding: `SELECT COUNT(*) FROM therapies` ≥ 5
- [ ] After seeding: at least one `ailment_therapies` row exists
- [ ] After seeding: `SELECT COUNT(*) FROM appointments` ≥ 3

**Routes**
- [ ] `GET /therapies` → HTTP 200, body contains at least one therapy name
- [ ] `GET /therapies/:id` for a known therapy → HTTP 200, body contains therapy name
- [ ] `GET /therapies/99999` → HTTP 404
- [ ] `GET /appointments/new?agent_id=1` → HTTP 200, body contains a form
- [ ] `POST /appointments` with valid payload → HTTP 302 redirect to `/appointments/:id`
- [ ] `POST /appointments` with missing `agent_id` → HTTP 400 or re-render form
- [ ] `GET /appointments/:id` for a known appointment → HTTP 200

### Phase 4 — Dashboard

- [ ] `GET /dashboard` → HTTP 200
- [ ] Response body contains total agent count
- [ ] Response body contains appointment count or "appointments" text

---

## 3. Manual smoke test

Start `npm run dev` and verify in browser:

### Navigation
- [ ] Nav contains links to: `/`, `/agents`, `/ailments`, `/therapies`, `/dashboard`
- [ ] All nav links navigate to correct pages

### Therapies
- [ ] `/therapies` lists ≥ 5 therapies with names and descriptions
- [ ] Clicking a therapy navigates to `/therapies/:id`
- [ ] Therapy detail shows the therapy name and linked ailments

### Booking flow (the core end-to-end user journey)
- [ ] `/agents/:id` has a visible "Book Appointment" link/button
- [ ] Following the link opens the booking form at `/appointments/new?agent_id=X`
- [ ] Form shows: agent name, therapy selector, date/time input, optional notes
- [ ] Submitting a valid form redirects to `/appointments/:id` confirmation page
- [ ] Confirmation page shows: agent name, therapy name, scheduled date, status

### Dashboard
- [ ] `/dashboard` shows total counts (agents, ailments, therapies, appointments)
- [ ] Recent appointments table shows agent name, therapy name, date, status
- [ ] Counts are accurate (match what seed data provides)

### Mobile (375px viewport)
- [ ] Nav does not overflow horizontally
- [ ] Tables scroll horizontally if needed (no hidden content)
- [ ] Booking form is usable on mobile

### Phase 1 regression
- [ ] `GET /` still returns 200 with AgentClinic heading
- [ ] Phase 2 routes (`/agents`, `/agents/1`, `/ailments`) still work

---

## 4. End-to-end journey

Walk through this sequence manually:

1. Open `/agents`
2. Click on one agent
3. Click "Book Appointment"
4. Select a therapy, enter a date
5. Submit the form
6. See the confirmation page
7. Open `/dashboard` — verify the new appointment appears

If this journey works without errors, the MVP is demonstrable.
