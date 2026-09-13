# Phase 1 Requirements — Hello Hono

## Scope

Install and configure Hono with a `tsx` dev server. Expose a single `/` route that renders a minimal HTML home page via Hono JSX. Confirm TypeScript types work end-to-end.

## Out of Scope

- No shared layout or navigation (Phase 2)
- No database or additional routes
- No CI/CD pipeline

## Decisions

### Pin Hono version
Record the exact Hono version in `package.json` with no range prefix (e.g., `"hono": "4.x.y"`). Future phases must not silently upgrade without deliberate review.

### Enforce strict TypeScript
`tsconfig.json` must include `"strict": true`. This is non-negotiable from the first commit so the codebase never accumulates loose types.

### Nice-looking placeholder home page
The home page is the first thing any developer or stakeholder sees after cloning and running the project. It should look polished and intentional — not a bare technical stub. A minimal but attractive design (CSS custom properties, clean typography, on-brand colour palette) is required even at this early phase.

### Responsive design from day one
40% of users are on mobile (see mission.md Product Insights). The home page must be fully usable on small screens (≥320px). This is not a polish step — it is a core requirement on every page.

## Context

This phase exists to prove the baseline works: Node runs TypeScript, Hono serves a response, and the dev loop is functional. Nothing more.

The home page must render an `<h1>` containing "AgentClinic" and a short tagline that reflects the mission. The route returns HTML, not a plain string — Hono JSX handles the rendering.

This is the first visible page a developer sees when they clone and run the project.

## Stakeholder Notes

- **Mary** needs TypeScript end-to-end (satisfied by `strict: true` + successful `tsc --noEmit`)
- **Steve** wants an attractive site that works well in a modern browser — the styled placeholder satisfies this goal for Phase 1
- **Product data** — 40% mobile users means responsive layout is a first-class concern, not deferred polish
