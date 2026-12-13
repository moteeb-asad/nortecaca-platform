# NorteCaça Platform

NorteCaça is an online booking platform for hunting in Portugal. It connects hunters with hunting managers (the people who run hunting areas) and lets both sides plan, schedule and buy hunting trips in one place.

## Why this exists

Finding and booking a hunt in Portugal is slow and scattered. Hunters have to chase individual managers, and managers have little reach beyond word of mouth. NorteCaça aims to fix both sides:

- **For hunters:** browse hunts across the whole country, see what is available, and book without back-and-forth.
- **For hunting managers:** promote a hunting area to a wider audience. A manager fills in the contact form, shares a few photos, and the NorteCaça team takes care of the listing.
- **For the culture:** promote the richness of local hunting traditions.

The long-term goal is to become the leading portal for hunting opportunities in Portugal.

## Current status

Early development. The public marketing site is built; the backend is set up but not connected yet.

| Area     | Status                                                                                       |
| -------- | -------------------------------------------------------------------------------------------- |
| Frontend | Home (hero slider), About, Hunts, Partnerships and Contact pages. Layout and shared UI done. |
| Backend  | Strapi 5 installed with no content types yet.                                                |
| Booking  | Not started.                                                                                 |

## Tech stack

| Part     | Folder      | Stack                                                          |
| -------- | ----------- | -------------------------------------------------------------- |
| Frontend | `frontend/` | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| Backend  | `backend/`  | Strapi 5 (headless CMS), TypeScript, SQLite in development     |

## Requirements

- Node.js 20 to 24
- npm

## Run it locally

Use two terminals, one per app.

### 1. Backend (Strapi)

```bash
cd backend
npm install
cp .env.example .env   # then fill in the secrets, see below
npm run dev
```

- Admin panel: http://localhost:1337/admin
- The first visit asks you to create an admin account.
- Development uses SQLite by default (`DATABASE_CLIENT=sqlite`), so no database setup is needed.

`.env` needs these values. Generate each secret with `node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"`. `APP_KEYS` takes four comma-separated values.

```
HOST=0.0.0.0
PORT=1337
APP_KEYS=
API_TOKEN_SALT=
ADMIN_JWT_SECRET=
TRANSFER_TOKEN_SALT=
JWT_SECRET=
ENCRYPTION_KEY=
```

### 2. Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. The home page is the root route (`/`).

## Scripts

| Where       | Command                | What it does                         |
| ----------- | ---------------------- | ------------------------------------ |
| `frontend/` | `npm run dev`          | Dev server on port 3000              |
| `frontend/` | `npm run lint`         | ESLint                               |
| `frontend/` | `npm run typecheck`    | TypeScript check, no output          |
| `frontend/` | `npm run format:check` | Prettier check                       |
| `frontend/` | `npm run format`       | Prettier fix                         |
| `frontend/` | `npm run build`        | Production build                     |
| `frontend/` | `npm run start`        | Serve the production build           |
| `backend/`  | `npm run dev`          | Strapi with auto-reload on port 1337 |
| `backend/`  | `npm run build`        | Build the admin panel                |
| `backend/`  | `npm run start`        | Strapi without auto-reload           |

## Project layout

```
.
├─ frontend/
│  ├─ app/            routes: (main)/(with-header)/{home,about,hunts,partnerships,contact}
│  └─ src/
│     ├─ components/  layout (header, footer), ui (Button, image-text sections), icons
│     ├─ features/    code per feature: home, hunts, contact, shared
│     ├─ lib/         helpers (cn)
│     └─ types/
├─ backend/           Strapi app: config/, src/api/, database/, public/
├─ docs/decisions/    one file per architectural decision
└─ .github/workflows/ CI: lint, test and build for both apps on pull requests
```

## Pre-push hook

`npm install` in `frontend/` sets `core.hooksPath` to `.githooks/`. Before each push the hook runs the same checks as CI for the apps you changed. Skip it once with `git push --no-verify`. CI still runs the checks.

## Branching

- `main`: stable.
- `develop`: integration branch. The maintainer's feature branches are merged here through pull requests.
- Work happens on `feature/*`, `docs/*` and similar branches cut from `develop`.

CI runs on every pull request into `main` or `develop`.

## Contributions

This is a personal project. It is not open for contributions: pull requests and issues from others are not accepted.

## AI agents

See [AGENTS.md](AGENTS.md) for the project rules, commit format and review process.
