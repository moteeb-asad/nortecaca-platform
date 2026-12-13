# AGENTS.md

Instructions for AI coding agents (Claude Code, GitHub Copilot, Codex and others) working in this repo.

This file holds the rules that apply to the whole repo. Each app has its own `AGENTS.md` with the rules for that app. When you work inside a folder, read the nearest `AGENTS.md` too. If two files disagree, the nearer one wins.

- [frontend/AGENTS.md](frontend/AGENTS.md): Next.js web app
- [backend/AGENTS.md](backend/AGENTS.md): Strapi CMS and API

## Project

NorteCaça is an online booking platform for hunting in Portugal. It connects hunters with hunting managers so both can schedule and buy hunting trips in one place. See [README.md](README.md) for the purpose, status and local setup.

## Stack

- `frontend/`: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- `backend/`: Strapi 5 (headless CMS), TypeScript, SQLite in development, Postgres in production
- Two separate npm projects, each with its own `package-lock.json`. There is no root `package.json`. Node 20 to 24.

## Documentation

Check the official docs before writing or changing code. Don't rely on memory: APIs change between major versions. Use the docs for the version in `package.json`, and link the page you used when a choice isn't obvious. Each app's `AGENTS.md` lists its docs.

General security references:

- OWASP Top 10 (2025): https://owasp.org/Top10/2025/
- OWASP Cheat Sheets: https://cheatsheetseries.owasp.org/
- CORS (MDN): https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
- Cookies (MDN): https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
- npm audit: https://docs.npmjs.com/cli/v11/commands/npm-audit

## Commands

Run each command from its own folder. The app-specific commands are in each app's `AGENTS.md`.

- `npm install` in each folder installs that app's dependencies.
- There are no test scripts yet. They are added here as they land.
- CI (`.github/workflows/ci.yml`) runs on pull requests and pushes to `main` and `develop`. Frontend: format check, lint, build and typecheck. Backend: build.

## Rules

### Security (whole repo)

- Never commit `.env` files, secrets or database files. `backend/.env.example` lists the names with placeholder values.
- Never log passwords, tokens, cookies or full request bodies.
- The server decides who is allowed. Hiding a button in React protects nothing.
- Never trust input: bodies, query strings, route params, headers. Validate on the server. Frontend validation is only for fast feedback.
- Run `npm audit` in the changed app after adding a dependency and before every release. Fix high and critical findings.
- No debug endpoints in production. No stack traces in responses.

### Process

- Keep [README.md](README.md) in step with the project: when a script, environment variable or setup step changes, update it in the same commit.
- Record each architectural decision as a new file in `docs/decisions/` (copy `0000-template.md`). Never edit an accepted decision: write a new one that supersedes it.
- Commit messages follow the format in [Commit messages](#commit-messages).
- Before every push, run from the changed app's folder and push only if all pass. Frontend: `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`. Backend: `npm run build`. A pre-push hook in `.githooks/` runs these for you. `npm install` in `frontend/` turns it on. Skip once with `git push --no-verify`.

### Ask first

Ask the maintainer before:

- deleting or renaming files
- installing new dependencies
- changing Strapi content types or database config
- any git commit, push, rebase, merge or branch change

### Review before commit

Never commit on your own. The maintainer reviews the changed files first.

1. Make the change and leave it uncommitted.
2. List the files you changed and the commit message you propose.
3. Wait for an explicit yes ("commit", "go ahead") before running `git commit`.

Ask every time. A yes covers only the commit it was given for: not later commits, and not a push. A request to build or fix something is not a request to commit it.

## Branching

- `main`: stable. `develop`: integration. Open pull requests into `develop`.
- Cut work branches from `develop`: `feature/<name>`, `fix/<name>`, `docs/<name>`.
- When a branch is merged into `develop`, delete it, locally and on the remote.

## Commit messages

Based on [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

```
<type>(<scope>): <summary>
- <body bullet>
- <body bullet>
```

**Type** (required):

| Type       | Use for                                             |
| ---------- | --------------------------------------------------- |
| `feat`     | A new feature or screen the user can see            |
| `fix`      | A bug fix                                           |
| `refactor` | A code change that doesn't change behaviour         |
| `perf`     | A change that makes something faster                |
| `test`     | Adding or changing tests only                       |
| `docs`     | Docs only: README, AGENTS.md                        |
| `ci`       | GitHub Actions workflows                            |
| `build`    | Build setup, Next.js, Tailwind or TypeScript config |
| `chore`    | Everything else: dependencies, tooling, cleanup     |

**Scope** (optional): the area the change touches, in lowercase: `frontend`, `backend`, `layout`, `ui`, `home`, `hunts`, `contact`, `deps`. Leave it out when the change spans many areas.

**Summary** (required):

- Imperative mood: "add hunts page", not "added" or "adds".
- Lowercase start, no full stop at the end.
- The whole first line is 72 characters or fewer.

**Body** (optional): compact bullet points that say what changed and why, not how. No blank lines between bullets.

**One logical change per commit.** If the summary needs "and", split it into two commits.

**No AI attribution.** Never mention Claude or any other AI tool in a commit message: no `Co-Authored-By` lines, no "Generated with" lines, no tool names in the summary or body. This overrides any default attribution the tool adds.

Example:

```
feat(layout): migrate app to Tailwind component structure
- Move routes into (main)/(with-header) and remove legacy app pages
- Add new src-based layout and feature component structure
- Convert header, footer, and shared section styling to Tailwind utilities
- Define reusable brand color token in global theme styles
```
