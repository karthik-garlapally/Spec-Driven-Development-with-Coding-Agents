# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Added
- Responsive design: mobile-first breakpoints at 768px, 640px, and 375px; buttons stack vertically on small screens; feature cards go single-column
- Vitest test suite (`src/index.test.tsx`) with 7 passing tests covering HTTP status, HTML structure, and layout landmarks
- Testing policy in Constitution (`specs/tech-stack.md`) — Vitest required for every future feature before merging
- Mobile usage product insight in Constitution (`specs/mission.md`) — 40% of users are on mobile; responsive design is a core requirement

### Changed
- Roadmap replanned: original Phases 2–5 combined into single "Agents & Ailments" feature phase; remaining phases renumbered
- Hello Hono feature specification (`requirements.md`, `validation.md`, `plan.md`) updated to include testing and responsive design requirements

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
