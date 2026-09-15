# MVP Requirements

## What "MVP" Means Here

MVP is not a lower quality bar. It means the smallest coherent product that a real user could walk through end-to-end:

1. An AI agent has ailments → matched to therapies → books an appointment
2. Staff can see the dashboard to know what's happening

Everything in the project's existing Constitution and roadmap guides this.

## Scope

### In scope
- Therapies catalog (`/therapies`, `/therapies/:id`)
- Ailment → therapy mappings
- Appointment booking form (`/appointments/new`)
- Appointment submission (`POST /appointments`) with server-side validation
- Appointment confirmation page (`/appointments/:id`)
- Staff dashboard (`/dashboard`)
- Nav updated with new routes
- Mobile-first layout preserved for all new pages

### Out of scope (deferred)
- Authentication (no logins)
- Email or notification delivery
- Therapist profiles (therapies are matched to ailments, not individual humans)
- Write operations for agents/ailments (read-only from Phase 2)
- Rich error handling beyond basic form validation
- CI/CD pipeline

## Key Decisions

### Therapies are matched to ailments, not directly to agents
An agent has ailments → each ailment has recommended therapies → agent picks a therapy. This matches the mission ("match ailments to evidence-based therapies").

### Appointment booking is simple
- Required fields: agent_id, therapy_id, scheduled_at (date/time)
- Optional: notes
- No free-form therapist selection (therapies are the service, therapists are not yet modelled)
- Status starts as `pending`

### Dashboard is read-only
- No create/edit/delete on the dashboard
- Aggregate counts + recent appointments table
- Mary's requirement: "a nice dashboard" — clean, informative, not a CRUD interface

### Form validation is server-side only
No JavaScript required. Invalid submissions re-render the form with an error message.

### Testing follows Constitution policy
All new routes must be covered by Vitest tests before merging.

## Stakeholder Alignment

| Stakeholder | Requirement | How it's met |
|-------------|-------------|--------------|
| Mary | TypeScript end-to-end | `strict: true`, typecheck passes |
| Mary | Nice dashboard | `/dashboard` with counts + recent appointments |
| Steve | Modern browser, attractive | PicoCSS, responsive, dark theme |
| Product data | 40% mobile | All new pages mobile-first; tables scrollable |
