# Tech Stack

AgentClinic is a server-side TypeScript application. All rendering happens on the server; the browser receives plain HTML that works well and looks good.

## Core

| Layer | Choice | Rationale |
|---|---|---|
| Language | TypeScript | Type safety end-to-end; satisfies Mary's requirement |
| Runtime | Node.js | Stable, well-supported, vast ecosystem |
| Server framework | **Hono** | Lightweight, TypeScript-first, fast, excellent DX; routes and middleware feel natural |
| Templating | Hono JSX (server-side) | JSX without React overhead; components are just functions |
| CSS (base) | **PicoCSS** (classless variant) | Semantic HTML gets sensible styles for free; no class names needed; mobile-first by default |
| CSS (custom) | Plain CSS + CSS custom properties | Project-specific overrides and brand tokens on top of Pico |

## Recommended: Hono

[Hono](https://hono.dev) is chosen over Express/Fastify because:

- First-class TypeScript with zero config
- Built-in JSX renderer for server-side HTML
- Middleware model is simple and composable
- Runs on Node, Deno, Bun, and edge runtimes without changes

## Data

- **SQLite** (via `better-sqlite3`) for local development and early production — simple, embedded, no infrastructure
- Migrations via plain SQL files; no ORM to start

## Testing

**Framework:** [Vitest](https://vitest.dev) — fast, TypeScript-native, no extra config required.

**Policy:**
- Every feature phase must include tests before merging.
- Tests must cover the important behaviour of the feature (routes return correct status codes, HTML contains required content, key logic paths).
- Tests must not depend on implementation details that are likely to change (CSS class names, exact string formatting).
- All tests must pass in CI before a branch is merged.

**Running tests:**
```
npm test
```

**Test script in package.json:** `"test": "vitest run"`

**What we test:** HTTP route responses, HTML structure, core business logic.

**What we do not test:** Visual styling, CSS properties, internal implementation details.

## Tooling

- `tsx` for development (run TypeScript directly, no build step needed)
- `tsc` for production builds
- `prettier` for formatting

## CSS Approach

- **PicoCSS** is the base layer — classless, semantic HTML gets sensible styles automatically. Loaded via npm package; no build step required.
- A supplementary `styles.css` provides project-specific overrides (brand colours, spacing tokens).
- All CSS is mobile-first: base styles target small screens; `min-width` media queries enhance larger viewports.
- No CSS framework beyond Pico — the browser receives plain HTML and a flat stylesheet.

## What We Are Not Using

- No React, Vue, or Svelte — server-side rendering keeps the stack simple
- No ORM — SQL is sufficient at this scale
- No Docker — not yet; that's a later phase concern
