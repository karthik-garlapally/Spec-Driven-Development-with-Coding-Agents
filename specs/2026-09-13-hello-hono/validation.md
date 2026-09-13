# Phase 1 Validation — Hello Hono

## Definition of Done

All of the following must be true before this branch is merged.

### 1. TypeScript compiles cleanly

```
npm run typecheck
```

Must exit with code 0 and produce no errors or warnings.

### 2. Server starts

```
npm run dev
```

Must start without errors. The terminal should show the server is listening (port 3000 or logged port).

### 3. Route returns an HTML home page

```
curl -s http://localhost:3000
```

HTTP status must be `200 OK`. Response body must be HTML and must contain:

- An `<h1>` element with the text `AgentClinic`
- A tagline (any short descriptive text; exact wording is implementation choice)

### 4. Home page has visible styles

```
curl -s http://localhost:3000/static/style.css
```

Must return the CSS file with HTTP status `200 OK`. When viewed in a browser, the home page must look polished — not a bare browser-default page. At minimum: custom typography, a defined colour palette using CSS custom properties, and a layout that does not look like an unstyled document.

### 5. Hono version is pinned

`package.json` must list `hono` without a `^` or `~` range prefix.

### 6. Strict TypeScript is on

`tsconfig.json` must contain `"strict": true`.

### 7. Automated tests pass

```
npm test
```

All tests must pass with exit code 0. Required test coverage:
- `GET /` returns HTTP 200
- `GET /` response contains `<h1` and the text `AgentClinic`
- `GET /` response contains a tagline
- `GET /static/style.css` returns HTTP 200

### 8. Responsive layout

At 375px viewport width (common mobile size), the home page must:
- Show no horizontal scroll
- Keep nav links visible and tappable
- Keep all text readable (not clipped or overflowing)

## Not Required

- No CI pipeline required
- Browser rendering not checked beyond manual visual inspection of the styled page
