# 0001. Nested AGENTS.md files for the repo root, frontend and backend

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

The repo holds two separate apps: a Next.js frontend and a Strapi backend. Agent instructions started as one root `AGENTS.md`, plus a generated `frontend/AGENTS.md` from Next.js and a `.github/copilot-instructions.md` for commit format. The first cleanup merged everything into a single root file.

That root file then mixed frontend rules (Tailwind, `NEXT_PUBLIC_*`, lint) with backend rules (Strapi permissions, CORS, uploads). An agent working in one app had to read the other app's rules too. The [AGENTS.md format](https://agents.md/) supports nested files, where the file nearest to the edited file takes precedence.

## Decision

Keep three `AGENTS.md` files:

- `AGENTS.md` (root): rules for the whole repo: project, commits, review before commit, branching, security basics.
- `frontend/AGENTS.md`: Next.js, Tailwind, layout and lint rules.
- `backend/AGENTS.md`: Strapi, permissions, CORS and secrets rules.

Each file states each rule once. The app files link to the root for shared rules and never repeat them. Each folder also has a one-line `CLAUDE.md` containing `@AGENTS.md`, because Claude Code reads `CLAUDE.md` and not `AGENTS.md`.

## Consequences

- An agent working in `frontend/` or `backend/` loads only that app's rules plus the root rules.
- Each file stays short and easy to review.
- A rule that applies to both apps must be kept in the root file. If it is copied into the app files, the copies will drift.
- Every new folder with its own `AGENTS.md` needs a matching `CLAUDE.md`.
- Rejected: one root file only. It is simpler, but it grows with every app-specific rule and loads irrelevant rules.
