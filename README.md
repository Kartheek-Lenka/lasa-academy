# Lasa Academy

English-only exam-prep demo for TG EAPCET, AP EAPCET (Engineering) and JEE Main. Physics, Chemistry and Maths · Classes 11–12.

**Promise:** “Know where you stand before the exam does.” Calm, honest, direct. No invented statistics, toppers, ratings, prices, dates or exam facts. Placeholders stay visible as `[YOUR PRICE]`, `[CONFIRM YEAR]`, `[REAL TESTIMONIAL]` and `[CONFIRM FROM OFFICIAL NOTIFICATION]`.

## What is built

- Next.js 15.5.29 App Router, React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui-style primitives.
- Single English route tree at `/`. Telugu/Hindi toggles, `/te`, `/hi` and `next-intl` are removed.
- Auth.js v5 local credentials demo: any valid email, a name and OTP `123456`. No SMS is sent.
- Practice labs, timed demo tests, autosaved attempts, result review, readiness view and activity logs.
- Course catalogue, MDX/KaTeX sample note, pricing, demo checkout and local order records.
- Demo boundaries for auth, payment and video live behind provider interfaces. No real payment, stream or third-party OTP is contacted.
- Aurora Glass light/dark/system themes, Lenis smooth scrolling, Motion reveals and a GSAP pinned “how it works” section, all with reduced-motion fallbacks.
- Vitest, Playwright + axe, contrast gate and production build checks.

## Local commands

```powershell
corepack pnpm install
corepack pnpm dev          # http://localhost:3000
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm check:contrast
corepack pnpm build
corepack pnpm e2e          # needs: corepack pnpm exec playwright install chromium
```

Component workbench: `/design`. It shows typography, buttons, surfaces, chips, loading, empty, theme and toast states.

## Demo data

All user-generated state is stored in `localStorage` on the current device:

- `lasa.profile`
- `lasa.attempts`
- `lasa.practice`
- `lasa.orders`
- `lasa.draft.<testId>`

Clear it from `/profile`. Sample questions and chapter names are written only to demonstrate the interface; they are not official exam material.

## Deploy on Vercel

The repository is Vercel-ready with zero framework configuration beyond `vercel.json`:

1. In Vercel, choose **Add New → Project** and import `Kartheek-Lenka/lasa-academy`.
2. Keep the detected framework as **Next.js** and the root directory as `.`.
3. Vercel reads these from `vercel.json`:
   - Install command: `corepack pnpm install --frozen-lockfile`
   - Build command: `corepack pnpm build`
   - Output directory: `.next` (detected automatically)
4. Optional environment variables:
   - `AUTH_SECRET` — set a long random value in Vercel before sharing the demo publicly.
   - `NEXT_PUBLIC_SITE_URL` — set to the deployed URL for canonical metadata.
   - `DEMO_OTP` — defaults to `123456` if omitted.
5. Deploy. No database, payment, SMS or video keys are needed for this local demo.

Demo state lives in each browser's `localStorage`; it is not shared between visitors. This is a local demo build, not a production service.

## Production handoff

Before public release, replace the demo providers and confirm real content:

1. Auth.js Credentials → MSG91 OTP + Drizzle adapter.
2. `demoPaymentProvider` → Razorpay signed order + verified webhook.
3. `demoVideoProvider` → licensed stream provider.
4. Prices, durations, dates, official patterns, contact details, testimonials and legal copy.

See `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md` and `docs/QA.md`.
