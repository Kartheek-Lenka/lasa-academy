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

Playwright runs desktop Chromium and Pixel 5 emulation, scans `/en` and `/en/design` with axe (zero critical/serious), and checks `/api/health`.

## Local component checks

Each shared component has:

1. a colocated Vitest test (`*.test.tsx`) covering typed props, keyboard path and a11y state;
2. a state entry on `/[locale]/design` (default, hover/focus, loading, empty, disabled, light/dark, en/te).

## Manual checklist (before release)

- [ ] Telugu and Hindi render correctly on Android Chrome (mid-range device, 4G) and iOS Safari.
- [ ] No clipped Telugu ascenders/descenders at 360px width.
- [ ] Light, dark and system themes after reload; no flash of wrong theme.
- [ ] Keyboard-only pass over nav, theme toggle, language switcher and buttons.
- [ ] Reduced motion enabled: route changes cross-fade, no parallax or smooth scroll.
- [ ] Placeholders `[YOUR PRICE]`, `[CONFIRM YEAR]`, `[REAL TESTIMONIAL]` are never presented as real data.

## Not yet in Phase 1

Lighthouse budgets, visual snapshots for all pages, login/onboarding/practice/exam/checkout e2e and load test of attempt autosave are added with their respective phases.
