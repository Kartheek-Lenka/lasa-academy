# Design system: Aurora Glass

All colour, radius, shadow and motion values live in `src/styles/globals.css`. Components use CSS variables through Tailwind theme tokens (`bg-bg`, `text-ink`, `border-control-border`, `rounded-card`, etc.).

- Dark-first marketing hero; app can be light, dark or system via `ThemeToggle`.
- Aurora gradients only in `.aurora` hero/CTA surfaces; thin glowing arc via `.aurora-arc`; 4% noise overlay via `.noise-overlay`.
- One glass layer at most. Under `prefers-reduced-transparency`, glass falls back to solid `--bg-elev`. Forced-colors mode uses system canvas colours.
- Typography: Bricolage Grotesque (display), Onest (body), Anek Telugu / Anek Devanagari (Indic, first in `lang="te"` / `lang="hi"` stacks), JetBrains Mono (timers/IDs). Latin display + body are preloaded; Indic fonts are not.
- Tap targets ≥ 44px. Focus ring: 3px `--focus`, 2px offset. Status is never colour alone.
- Motion: transform/opacity only; durations 150/250/450/700ms; `prefers-reduced-motion` replaces motion with fades. Exam attempt screen will disable motion entirely in Phase 6.
- Contrast is verified by `scripts/check-contrast.mjs`: text pairs ≥ 4.5:1, UI pairs ≥ 3:1, in both themes. Subject chips use `--bg-elev` rather than `--primary-soft`: the specified light Physics token is only 4:1 on the soft blue, while it reaches 4.77:1 on the elevated surface.

The `/design` route is the local workbench: typography, buttons, surfaces, subject chips, skeleton, empty state, theme and language controls in all three locales.
