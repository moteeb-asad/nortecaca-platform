# AGENTS.md

Instructions for AI coding agents (Claude Code, GitHub Copilot, Codex and others) working in this repo.

## Project

NorteCaça is an online booking platform for hunting in Portugal. It connects hunters with hunting managers so both can schedule and buy hunting trips in one place. See [README.md](README.md) for the purpose, status and local setup.

This is not the Next.js you know: this version has breaking changes, and its APIs, conventions and file structure may differ from your training data. Before writing frontend code, read the relevant guide in `frontend/node_modules/next/dist/docs/` and heed deprecation notices.

## Stack

- `frontend/`: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `react-slick` for the hero slider
- `backend/`: Strapi 5 (headless CMS), TypeScript, SQLite in development, Postgres in production
- Two separate npm projects, each with its own `package-lock.json`. There is no root `package.json`. Node 20 to 24.

## Documentation

Check the official docs before writing or changing code. Don't rely on memory: APIs change between major versions (Next.js 16, React 19, Tailwind v4, Strapi 5). Use the docs for the version in `package.json`, and link the page you used when a choice isn't obvious.

**Frontend**

- Next.js: read `frontend/node_modules/next/dist/docs/` first (this version has breaking changes), then https://nextjs.org/docs
- React: https://react.dev/reference/react
- Tailwind CSS v4: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs/

**Backend**

- Strapi 5: https://docs.strapi.io/cms/intro
- Strapi backend customization (routes, controllers, services): https://docs.strapi.io/cms/backend-customization
- Strapi configuration (database, server, middlewares): https://docs.strapi.io/cms/configurations
- Strapi REST API: https://docs.strapi.io/cms/api/rest

**Security**

- Strapi deployment and security: https://docs.strapi.io/cms/deployment
- Next.js security: https://nextjs.org/docs/app/guides/data-security
- CORS (MDN): https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
- Cookies (MDN): https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
- OWASP Top 10 (2025): https://owasp.org/Top10/2025/
- OWASP Cheat Sheets: https://cheatsheetseries.owasp.org/
- npm audit: https://docs.npmjs.com/cli/v11/commands/npm-audit

## Commands

Run each command from its own folder.

| Command                        | What it does                                      |
| ------------------------------ | ------------------------------------------------- |
| `npm install` (in each folder) | Installs that app's dependencies                  |
| `npm run dev` in `frontend/`   | Starts the web app on http://localhost:3000       |
| `npm run dev` in `backend/`    | Starts Strapi on http://localhost:1337            |
| `npm run lint` in `frontend/`  | Runs ESLint                                       |
| `npm run build` in `frontend/` | Builds the web app                                |
| `npm run build` in `backend/`  | Builds the Strapi admin panel                     |

There are no test scripts yet. They are added here as they land. CI (`.github/workflows/ci.yml`) runs lint, test and build for both apps on pull requests into `main` and `develop`.

## Layout

```
frontend/
├─ app/                          routes only: (main)/(with-header)/{home,about,hunts,partnerships,contact}
└─ src/
   ├─ components/                shared pieces: layout/ (header, footer), ui/, icons/
   ├─ features/                  code for one feature: home/, hunts/, contact/, shared/
   ├─ lib/                       small helpers (cn.ts)
   └─ types/                     shared types
backend/
├─ config/                       server, database, middlewares, plugins
├─ src/api/                      content types (none yet)
└─ database/migrations/
```

## Rules

### Code

- TypeScript strict. No `any`: use `unknown` and narrow it.
- Route files in `frontend/app/` stay thin. Put components in `frontend/src/features/<feature>/` or `frontend/src/components/`.
- Import with the `@/src/...` alias, as the existing code does.
- Style with Tailwind utilities. Use the theme tokens in `frontend/app/globals.css` (`--color-brand`, `--color-accent`) instead of hard-coded colours. Merge class names with `cn()` from `src/lib/cn.ts`.
- Reuse the shared UI (`Button`, `ImageTextSection`, `MultiImageTextSection`) before adding a new one.
- Build content types, routes, controllers and services in Strapi, not by editing the database by hand. Don't edit generated folders (`backend/dist`, `backend/.strapi`, `backend/.tmp`).
- The frontend reads data from the Strapi API. It never connects to the database.

### Security

Check every change against these areas before calling it done.

**1. Secrets**

- Secrets (`APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY`, database passwords, API tokens) live only in `backend/.env` or the host's environment. Never commit `.env` files, secrets or database files. `backend/.env.example` lists the names with placeholder values.
- Next.js puts every `NEXT_PUBLIC_*` variable into the browser bundle, where anyone can read it. Never give a secret that prefix.
- Calls that need a secret key happen on the server (Strapi, or a Next.js server component or route handler), never in client components.
- Never log passwords, tokens, cookies or full request bodies.

**2. Authentication and authorization**

- The server decides who is allowed. Hiding a button in React protects nothing.
- Lock down Strapi permissions: for the Public role, enable only the read endpoints the site needs. Write endpoints (bookings, contact forms) need validation and rate limiting.
- Never put a session or token in `localStorage`. Use an `HttpOnly`, `SameSite=Lax` cookie, `Secure` in production.

**3. Input validation**

- Never trust input: bodies, query strings, route params, headers.
- Validate on the Strapi side (content type validators or custom policies). Frontend validation is only for fast feedback.
- React escapes text by default. Never use `dangerouslySetInnerHTML` with user input.

**4. CORS and deployment**

- Allow named origins only in `backend/config/middlewares.ts`. Never `*` together with credentials.
- Production uses Postgres and cloud storage for uploads. Local disk is wiped on most hosts.
- No debug endpoints in production. No stack traces in responses.

**5. Dependencies**

- Run `npm audit` in the changed app after adding a dependency and before every release. Fix high and critical findings.

### Process

- Keep [README.md](README.md) in step with the project: when a script, environment variable or setup step changes, update it in the same commit.
- Commit messages follow the format in [Commit messages](#commit-messages).
- Before every push, run from the changed app's folder and push only if all pass:
  1. `npm run lint`
  2. `npm run build`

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

| Type       | Use for                                         |
| ---------- | ----------------------------------------------- |
| `feat`     | A new feature or screen the user can see        |
| `fix`      | A bug fix                                       |
| `refactor` | A code change that doesn't change behaviour     |
| `perf`     | A change that makes something faster            |
| `test`     | Adding or changing tests only                   |
| `docs`     | Docs only: README, AGENTS.md                    |
| `ci`       | GitHub Actions workflows                        |
| `build`    | Build setup, Next.js, Tailwind or TypeScript config |
| `chore`    | Everything else: dependencies, tooling, cleanup |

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
