# AGENTS.md (backend)

Rules for the Strapi app in `backend/`. Repo-wide rules (commits, review, branching, security basics) are in [../AGENTS.md](../AGENTS.md).

## Stack

Strapi 5 (headless CMS), TypeScript. SQLite in development, Postgres in production.

## Documentation

- Strapi 5: https://docs.strapi.io/cms/intro
- Backend customization (routes, controllers, services): https://docs.strapi.io/cms/backend-customization
- Configuration (database, server, middlewares): https://docs.strapi.io/cms/configurations
- REST API: https://docs.strapi.io/cms/api/rest
- Deployment and security: https://docs.strapi.io/cms/deployment

## Commands

Run from `backend/`.

| Command         | What it does                               |
| --------------- | ------------------------------------------ |
| `npm install`   | Installs dependencies                      |
| `npm run dev`   | Starts Strapi on http://localhost:1337     |
| `npm run build` | Builds the admin panel                     |
| `npm run start` | Starts Strapi without auto-reload          |

There is no lint script yet. Admin panel: http://localhost:1337/admin.

## Layout

```
config/               server, database, middlewares, plugins
src/api/              content types: schema, routes, controllers, services (none yet)
src/extensions/       overrides of plugin behaviour
database/migrations/
```

## Rules

### Code

- Build content types, routes, controllers and services through Strapi (the Content-Type Builder or the `src/api/<name>/` structure). Don't edit the database by hand.
- Don't edit generated folders: `dist/`, `.strapi/`, `.tmp/`.
- The frontend is the only client of this API. Keep responses limited to what the site needs.

### Security

- Secrets live only in `backend/.env` or the host's environment: `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` and database passwords. `.env.example` lists the names with placeholder values. Never commit `.env`.
- Lock down permissions: for the Public role, enable only the read endpoints the site needs. Never enable create, update or delete for the Public role without validation and rate limiting.
- Validate input in the content type schema (required, min, max, regex) or in a custom policy. Never trust the request body.
- Write endpoints that anyone can call (contact form, bookings) need rate limiting and spam protection.
- Allow named origins only in `config/middlewares.ts` (CORS). Never `*` together with credentials.
- Production uses Postgres and cloud storage for uploads (Cloudinary or S3). Local disk is wiped on most hosts.
- Admin panel and API tokens: give each token the least access it needs. Never put a token in the frontend bundle.
