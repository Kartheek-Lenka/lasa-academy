# Architecture

Single Next.js 15 App Router application, not a monorepo. English-only, rooted at `/`.

## Layering

- `src/app` — public, auth, dashboard, legal and API routes. Server Components by default; interactive screens are thin clients under `src/features`.
- `src/components` — shared global components; `ui/` holds Radix/shadcn-style primitives.
- `src/features/<domain>` — practice, tests, results, auth, dashboard, checkout, orders, profile and contact flows.
- `src/lib/data` — typed sample exams, subjects, questions, tests, courses, plans, FAQ and roadmap.
- `src/lib` — env validation, local demo store, payment boundary, utilities and motion tokens.
- `src/lib/video` — video provider boundary with a local demo implementation.
- `src/content` — MDX notes rendered with KaTeX.
- `src/db` — Drizzle schema, client and migrations for the future production adapter.
- `src/styles/globals.css` — Aurora Glass tokens, component classes and accessibility fallbacks.
- `e2e` — Playwright smoke, interaction, axe and visual checks.

## Decisions

- Next.js is pinned to `15.5.29`; `create-next-app@latest` scaffolds Next 16 and is intentionally avoided.
- There is no i18n layer. The UI is English only; no `/en`, `/te` or `/hi` routes remain.
- Auth.js v5 uses a local Credentials demo provider with OTP `123456`. Production swaps to MSG91 and the Drizzle adapter.
- Payments use `demoPaymentProvider` behind `PaymentProvider`. Production adds a Razorpay adapter with verified webhooks; no UI flow changes.
- Video uses `demoVideoProvider` behind `VideoProvider`; no stream is fetched in local demo.
- User state is validated with Zod and persisted in localStorage. It never leaves the browser.
- Lenis and GSAP are dynamically imported after mount. Motion reveals use `motion/react`. Reduced motion disables smooth scroll, pinned sequencing and non-essential transitions.
- `next-view-transitions` wraps the root layout; `template.tsx` is the reduced-motion-aware Motion fallback.
- Exam years, patterns, prices, durations and testimonials are placeholders until confirmed from authoritative sources.

## Local demo flows

- `/login` → demo OTP → `/onboarding` → `/dashboard`.
- `/practice/[subject]` → local answer log → `/dashboard/practice`.
- `/tests` → `/tests/[test]` → `/attempt/[test]` → `/results/[attempt]` → `/dashboard/readiness`.
- `/pricing` → `/checkout?plan=...` → `/orders`.
- `/profile` clears all local demo state.

## Gates

Every phase ends with lint → typecheck → unit tests → contrast → build → browser smoke → commit.
