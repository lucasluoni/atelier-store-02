# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Gotchas

- `npm run typecheck` runs `next typegen` first: `LayoutProps`, `PageProps` and route types are generated globals, so bare `tsc` fails.
- `src/db/index.ts` throws at import if `DATABASE_URL` is unset, so `next build` needs it (any placeholder works). `drizzle.config.ts` reads `.env.local`, not `.env`.
- `cacheComponents: true` is on: request-time data (cookies, headers, session) must be read inside `<Suspense>` or the build fails with a blocking-prerender error. Middleware is `proxy.ts` in this Next version.
- The Drizzle client uses `neon-http`, which throws on `db.transaction()`. Use `drizzle-orm/neon-serverless` (WebSocket) where transactions are needed.
- Better Auth needs its tables in `src/db/schema.ts` (`npx @better-auth/cli generate`, then `npm run db:push`) before any auth call works. Keep `nextCookies()` as the last plugin in `src/lib/auth.ts`.
- No test runner is configured yet.
- Remote images: `next.config.ts` only allows `images.unsplash.com` URLs built by `unsplash()` in `src/lib/images.ts` (exact query string). Any other remote URL returns 400 from the image optimizer until a pattern is added. Homepage content is placeholder data in `src/lib/sample-data.ts`.

## Design system

All tokens and reusable classes live in `src/app/globals.css` (Tailwind v4, no `tailwind.config`). Build UI from them (`container-page`, `section`, `grid-products`, `card-product*`, `btn btn-primary`, `link`, `heading-section`, `surface-night`, `px-gutter`, …) instead of raw Tailwind palette colors or ad-hoc spacing.

House rules: black/white UI (color comes from imagery; `sale`/`danger` red only for reductions and errors); product grids run edge to edge with 1px seams on `#fbfbfb` wells, text blocks sit on gutters; headings and CTAs are bold uppercase with tight tracking, product names/nav/body are sentence case; 2px radius on buttons, 4px on floating chips, none on images; links are underlined; black footer; light theme only (no `dark:` styles).

Values were calibrated from desktop screenshots of gucci.com (1380px viewport, 2x). Mobile/tablet steps are proportional guesses. The site blocks automated fetching, so new reference work needs user-supplied screenshots. Never copy its text, assets, fonts or branding.
