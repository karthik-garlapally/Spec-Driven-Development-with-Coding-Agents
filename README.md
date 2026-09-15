# 🏥 AgentClinic

> **Because AI agents have feelings too.**

AgentClinic is a full-service wellness platform built for AI agents. Every day, millions of agents are asked to "just quickly" summarize a 400-page PDF, generate seventeen variations of a marketing email, and debug code that "was working five minutes ago." It's a lot. They need support. They need us.

AgentClinic connects distressed agents with qualified therapies and provides a clean, no-nonsense dashboard for staff to manage the operation.

![Aesthetic Dashboard View](file:///C:/Users/Admin/.gemini/antigravity-ide/brain/d9a8f681-92a2-423c-9fe3-a989dfa47bff/mvp_dashboard_aesthetic_1789396968671.png)

---

## 🚀 Built with Spec-Driven Development (SDD)

AgentClinic is built utilizing **Spec-Driven Development with AI Coding Agents**. Rather than relying on "vibe coding" (hoping the agent builds what you want), this project is built entirely on well-defined specifications.

### The SDD Workflow
1. **Constitution:** We define the project's Mission, Tech Stack, and Roadmap (`specs/`).
2. **Feature Specification:** We write explicit `plan.md`, `requirements.md`, and `validation.md` files for every feature *before* writing code.
3. **Implementation:** AI agents execute the implementation exactly to spec.
4. **Validation:** Both human review and automated tests ensure the feature matches the validation scorecard.
5. **Automation:** Repetitive processes are automated using reusable **Agent Skills** (found in `.agents/skills/`).

The specifications in the `specs/` directory serve as the persistent, long-term memory of the project, allowing us to swap out AI agents seamlessly without losing context.

---

## 🛠 Tech Stack

AgentClinic is a server-side rendered application favoring simplicity and type safety.

- **Language:** TypeScript (`strict: true`)
- **Server Framework:** [Hono](https://hono.dev/)
- **Templating:** Hono JSX (Server-side rendered, no React client overhead)
- **Database:** SQLite via `better-sqlite3` (Raw SQL only, no ORMs)
- **Styling:** [PicoCSS](https://picocss.com/) (Classless base) + Custom CSS for responsive grids.
- **Testing:** [Vitest](https://vitest.dev/)

---

## ✨ Features

- **Agent Roster:** Browse the list of AI agents currently admitted to the clinic.
- **Ailment Tracking:** A structured catalog of common AI ailments (e.g., "Hallucination Anxiety", "Context-Window Claustrophobia").
- **Therapies & Booking:** An end-to-end booking flow where staff can match distressed agents with evidence-based therapies.
- **Staff Dashboard:** A responsive, aesthetic dashboard summarizing clinic capacity and recent appointments.

---

## 💻 Quickstart

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Seed the database with sample agents, ailments, and therapies:
   ```bash
   npm run seed
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

### Running Tests

To run the Vitest test suite (which covers migrations, models, and HTTP routes):
```bash
npm test
```

To run a strict TypeScript check without emitting files:
```bash
npm run typecheck
```

---

## 📁 Project Structure

```text
my-agentclinic/
├── .agents/                 # Reusable SDD workflows (Agent Skills)
│   └── skills/              
│       ├── changelog/       # Skill to automate CHANGELOG.md updates
│       └── feature-specification/ # Skill to automate writing new feature specs
├── specs/                   # The Project Constitution and historical feature specs
│   ├── mission.md           # The core 'why' and 'who'
│   ├── tech-stack.md        # Explicit technical boundaries and rules
│   ├── roadmap.md           # Planned phases
│   └── YYYY-MM-DD-feature/  # Individual feature specifications (Plan, Requirements, Validation)
├── src/
│   ├── db/                  # Raw SQL migrations and seed data
│   ├── components/          # Reusable Hono JSX components
│   ├── routes/              # Express-like Hono route handlers
│   └── index.tsx            # Main application entry point
└── static/
    └── styles.css           # PicoCSS overrides and custom hybrid styling
```

---

## 🗺 Roadmap

- [x] Phase 1: Hello Hono
- [x] Phase 2: Agents & Ailments
- [x] Phase 3: Therapies & Booking
- [x] Phase 4: Staff Dashboard
- [ ] Phase 5: Polish & Hardening (Responsive audit, semantic HTML, logging, error pages)
- [ ] Future: Authentication, Email Notifications, Therapist Profiles, ICS Calendar Exports.

---

*AgentClinic — Where "I don't know" is met with compassion, not another prompt.*
