# QA

## Automated (every phase)

```powershell
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm check:contrast
corepack pnpm build
corepack pnpm exec playwright install chromium
corepack pnpm e2e
```

Playwright runs desktop Chromium and Pixel 5 emulation. It checks the English-only route tree, practice answering, a full demo test attempt, demo checkout, theme snapshots and `/api/health`. Axe scans `/`, `/design`, `/exams`, `/tests` and `/contact` for zero critical or serious violations.

## Local component checks

Each shared component has:

1. a colocated Vitest test where interaction is relevant;
2. a state entry on `/design` (default, hover/focus, loading, empty, disabled, light/dark).

## Flow checklist

- [ ] Home has no language toggle and no `/en`, `/te` or `/hi` links.
- [ ] Login with OTP `123456`, onboarding, dashboard and profile work on one device.
- [ ] Practice answers appear in `/dashboard/practice`; they are not shown as readiness scores.
- [ ] A demo test autosaves, submits and produces a review at `/results/[attempt]`.
- [ ] Readiness only fills from answers actually given.
- [ ] Demo checkout creates an order in `/orders` without asking for payment details.
- [ ] Reduced motion enabled: no smooth scroll, no pinned sequence, short fades only.
- [ ] Placeholders `[YOUR PRICE]`, `[CONFIRM YEAR]`, `[REAL TESTIMONIAL]` and `[CONFIRM FROM OFFICIAL NOTIFICATION]` are never presented as real data.
- [ ] No exam date, official pattern, topper, rating or testimonial is invented.

## Production gates still required

Lighthouse budgets, real OTP/SMS verification, Razorpay webhook verification, video playback, backend persistence, consent records and load testing are added with their respective production phases.
