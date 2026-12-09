# AGENTS.md (frontend)

Rules for the Next.js web app in `frontend/`. Repo-wide rules (commits, review, branching, security basics) are in [../AGENTS.md](../AGENTS.md).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `react-slick` for the hero slider.

## Documentation

- Next.js: read `node_modules/next/dist/docs/` first, then https://nextjs.org/docs
- Next.js security: https://nextjs.org/docs/app/guides/data-security
- React: https://react.dev/reference/react
- Tailwind CSS v4: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs/

## Commands

Run from `frontend/`.

| Command                | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm install`          | Installs dependencies                       |
| `npm run dev`          | Starts the web app on http://localhost:3000 |
| `npm run lint`         | Runs ESLint                                 |
| `npm run typecheck`    | Runs the TypeScript compiler, no output     |
| `npm run format:check` | Checks formatting with Prettier             |
| `npm run format`       | Fixes formatting with Prettier              |
| `npm run build`        | Builds the web app                          |

## Layout

```
app/                       routes only
└─ (main)/
   ├─ (with-header)/       pages with the header: home, about, hunts, partnerships, contact
   └─ (without-header)/    pages with no header (none yet)
src/
├─ components/             shared pieces: layout/ (PageShell, header, footer), ui/ (Button, PageBanner, ...), icons/
├─ features/               code for one feature: home/, hunts/, contact/, shared/
├─ lib/                    small helpers (cn.ts)
└─ types/                  shared types
```

## Rules

### Code

- TypeScript strict. No `any`: use `unknown` and narrow it.
- Route files in `app/` stay thin. Put components in `src/features/<feature>/` or `src/components/`.
- Import with the `@/src/...` alias, as the existing code does.
- Style with Tailwind utilities. Use the theme tokens in `app/globals.css` (`--color-brand`, `--color-accent`) instead of hard-coded colours. Merge class names with `cn()` from `src/lib/cn.ts`.
- Reuse the shared UI (`Button`, `ImageTextSection`, `MultiImageTextSection`) before adding a new one.
- Both route group layouts (`app/(main)/(with-header)/layout.tsx`, `app/(main)/(without-header)/layout.tsx`) only render `PageShell` from `src/components/layout/PageShell.tsx`. Put the header, footer and page frame there, not in the layouts or pages.
- Header style follows the page. A page that starts with a banner (`PageBanner`, or any element with `data-page-banner`) gets a transparent header over it. A page without a banner gets a solid white header. Don't pass a header prop from a page: a page can't pass props to its layout. See decision [0002](../docs/decisions/0002-banner-driven-header.md).
- Start every banner page with `PageBanner`, as its first element. Don't build one-off banners.
- The web app reads data from the Strapi API. It never connects to the database.

### Lint

`eslint.config.mjs` fails `npm run lint` on: `any`, `eval`, `new Function`, `javascript:` URLs, `dangerouslySetInnerHTML`, `target="_blank"` without `rel`, `console.log` (`warn` and `error` are allowed) and `pg` imports.

Don't turn a rule off or add a disable comment to get past it. If a rule seems wrong, ask the maintainer.

### Security

- Next.js puts every `NEXT_PUBLIC_*` variable into the browser bundle, where anyone can read it. Never give a secret that prefix.
- Calls that need a secret key happen on the server (a server component or route handler), never in a client component.
- Never put a session or token in `localStorage`. Use an `HttpOnly`, `SameSite=Lax` cookie, `Secure` in production.
- React escapes text by default. Never use `dangerouslySetInnerHTML` with user input.
- Treat anything from the API (hunt names, descriptions, user messages) as untrusted wherever it is shown.
