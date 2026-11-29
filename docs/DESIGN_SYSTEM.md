# Design system: Aurora Glass

All colour, radius, shadow and motion values live in `src/styles/globals.css`. Components use CSS variables through Tailwind theme tokens (`bg-bg`, `text-ink`, `border-control-border`, `rounded-card`, etc.).

- Light, dark and system themes are available through `ThemeToggle`; the local demo starts from the system preference.
- Aurora gradients appear only in `.aurora` hero/CTA surfaces; thin glowing arc via `.aurora-arc`; 4% noise overlay via `.noise-overlay`.
- One glass layer at most. Under `prefers-reduced-transparency`, glass falls back to solid `--bg-elev`. Forced-colors mode uses system canvas colours.
- Typography: Bricolage Grotesque (display), Onest (body), JetBrains Mono (timers/IDs). Latin fonts are preloaded; the interface is English only.
- Tap targets ≥ 44px. Focus ring: 3px `--focus`, 2px offset. Status is never colour alone.
- Motion: transform/opacity only; durations 150/250/450/700ms. `prefers-reduced-motion` replaces reveals and route motion with short fades, disables the marquee and leaves pinned steps in normal document flow.
- Lenis provides smooth wheel scrolling after mount. GSAP ScrollTrigger drives the pinned “how it works” sequence. Motion `whileInView` handles section reveals.
- Contrast is verified by `scripts/check-contrast.mjs`: text pairs ≥ 4.5:1, UI pairs ≥ 3:1, in both themes. Subject chips use `--bg-elev` rather than `--primary-soft` to preserve contrast.
- MDX notes use `.prose-note`; KaTeX display blocks scroll horizontally on narrow screens.

The `/design` route is the local workbench: typography, buttons, surfaces, subject chips, skeleton, empty state, theme and toast states.
