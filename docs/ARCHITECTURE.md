# Architecture

Single Next.js 15 App Router application, not a monorepo.

## Layering

- `src/app/[locale]` — public + app routes, i18n prefixed. Server Components by default.
- `src/components` — shared global components; `ui/` holds Radix/shadcn-style primitives.
- `src/features/<domain>` — domain features added per phase (practice, exam, payments, CMS).
- `src/lib` — env validation, utilities, motion tokens.
- `src/db` — Drizzle schema, client, migrations.
- `src/content` — MDX notes and seed content (Phase 4).
- `src/styles/globals.css` — all design tokens and global a11y fallbacks.
- `e2e` — Playwright smoke/visual/a11y.
- `infra` — deployment alternatives (Phase 10).

## Decisions

- Next.js is pinned to 15.x because the product spec fixes Next 15; `create-next-app@latest` now scaffolds Next 16 and is intentionally not used.
- `next-intl` v4 with `middleware.ts` (not `proxy.ts`) and `setRequestLocale` for static rendering under Next 15.
- Auth.js v5 (`next-auth@beta`) is specified by the product; the project has since joined Better Auth, so Phase 3 will document the migration path rather than silently switching stacks.
- Tailwind v4 has no JS config; tokens are CSS variables surfaced through `@theme inline`. Components never hard-code colours or font families.
- `next-view-transitions` provider wraps the locale layout; `template.tsx` is the reduced-motion-aware Motion fallback.
- Drizzle connection uses `pg`; DATABASE_URL is optional during Phase 1 so local UI work needs no database. Real migrations are applied when a Postgres URL is available.

## Gates

Every phase ends with lint → typecheck → unit tests → contrast → build → browser smoke → commit. External-service phases add e2e for their own flows.
