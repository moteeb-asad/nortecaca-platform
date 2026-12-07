# 0002. The page banner decides the header style

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

Some pages start with a banner, and the header sits transparent on top of it with white text. Other pages (hunt detail, booking form, confirmations) have no banner and need a solid white header from the top. The old React app handled this with a `setFixedHeader` state that every page set in `useEffect`.

In the Next.js App Router, a page cannot pass props to its layout. A layout renders before the page and receives nothing from it. A page-to-header signal needs another mechanism.

Options considered:

- **A. Context.** Each page renders a client component that sets a header variant in a context. This states the variant on each page, but the server HTML has the default variant. A first load or refresh flashes from one style to the other. It also adds a client component and a provider.
- **B. The banner decides.** The banner marks itself with `data-page-banner`. The header is solid by default, and Tailwind's `group-has-[[data-page-banner]]` switches it to transparent when a banner is on the page.

## Decision

Use option B. `PageShell` wraps the page in a `group/shell` element. `PageBanner` and the home `Hero` render `data-page-banner`. The header is `fixed` and white by default. When a banner is present it becomes `absolute`, transparent and white-text, until the page is scrolled. `main` has top padding for the fixed header, and none when a banner is present.

Two route groups, `(with-header)` and `(without-header)`, both render `PageShell`. `PageShell` takes `showHeader`, which is `false` for `(without-header)`.

## Consequences

- No flash on first load, no context, and no prop to forget on a new page. The style is in the server HTML as CSS.
- A page with a banner always has a transparent header, and a page without one always has a solid header. A banner page with a solid header, or the reverse, is not possible without a new mechanism.
- Every banner must carry `data-page-banner`. A new banner component that forgets it gets a solid header and a gap above it.
- The 80px top padding is a fixed value. If the header height changes, update it in `PageShell`.
- Relies on the CSS `:has()` selector, supported by current browsers.
- If a page ever needs a header style that its banner doesn't imply, supersede this decision, probably with option A.
