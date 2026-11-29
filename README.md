# Lasa Academy

Exam-prep platform for TG EAPCET, AP EAPCET (Engineering) and JEE Main. Physics, Chemistry, Maths · Classes 11–12 · English, Telugu, Hindi.

**Promise:** "Know where you stand before the exam does." Calm, honest, direct. No invented statistics, toppers, ratings or exam facts. Placeholders are marked `[YOUR PRICE]`, `[CONFIRM YEAR]`, `[REAL TESTIMONIAL]` and never rendered as data.

## Phase 1 foundation (current)

- Next.js 15.5.29 App Router, React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui-style primitives
- Aurora Glass tokens (light/dark/system), next/font Latin + Indic stacks
- `next-intl` routing at `/en`, `/te`, `/hi`, per-element `lang` attributes
- View Transitions provider + Motion `template.tsx` fallback + top progress bar
- t3-env validation, Drizzle schema and first migration config
- Vitest component tests, Playwright smoke + axe, contrast gate in CI

## Local commands

```powershell
corepack pnpm install
corepack pnpm dev          # http://localhost:3000/en
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm check:contrast
corepack pnpm build
corepack pnpm e2e          # needs: corepack pnpm exec playwright install chromium
```

Component workbench: `/en/design`, `/te/design`, `/hi/design`. Every shared component has a local visual state there and a colocated `*.test.tsx`.

## Status

Phase 1 in progress. Phases 2–11 follow the master build prompt; see `docs/ARCHITECTURE.md`.
