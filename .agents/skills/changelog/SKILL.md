---
name: changelog
description: >
  Maintains a project CHANGELOG following Keep a Changelog conventions.
  Use whenever meaningful work is completed or merged: features, fixes,
  spec changes, replanning. Run after every merge to main.
---

# CHANGELOG Skill

## When to use this skill

Use this skill after:
- A feature branch is merged to `main`
- A replanning branch is merged
- A significant bugfix or breaking change is made
- A specification update is committed

## How to update the CHANGELOG

1. Open `CHANGELOG.md` at the project root.
2. If it doesn't exist, create it using the template below.
3. Identify the type of change from the git log or the work just completed.
4. Add entries under `## [Unreleased]` in the appropriate section.
5. Use **past tense, imperative voice** for entries (e.g. "Added", "Fixed", "Changed").
6. Keep entries user-focused — describe *what changed*, not *how*.
7. When a version is released, move unreleased entries under a new dated version heading.

## CHANGELOG.md template

```markdown
# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
### Changed
### Fixed
### Removed

---
```

## Entry types

| Type | Use for |
|------|---------|
| **Added** | New features, routes, pages, spec documents |
| **Changed** | Updates to existing behaviour, spec changes, refactors |
| **Fixed** | Bug fixes, spec/implementation inconsistencies corrected |
| **Removed** | Deleted files, deprecated features removed |
| **Security** | Vulnerability fixes |

## Rules

- One entry per meaningful change (not per file changed).
- Link to relevant spec or PR where helpful.
- Do not log internal refactors that don't affect observable behaviour.
- Entries under `[Unreleased]` are moved to a version section on release.
