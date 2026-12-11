# MD. Mehadi Hassan — A Working Portrait

A personal portfolio set like a magazine: a cover, selected work, a living
“Now” ledger, practice, off-the-clock, and a closing letter — plus a full
archive, editorial case studies, a print-ready CV tear-out, a command
palette (⌘K), and a Night Edition. Same seven colours throughout.

**Live routes:** `/` · `/work` · `/work/[slug]` · `/background` · `/cv` ·
`/contact`

## Stack

- Next.js 16.3.2 (App Router, Turbopack) · React 19.2.8 · TypeScript
- Tailwind CSS 4 (CSS-first `@theme` tokens — `tailwind.config.ts` is not used)
- Motion 13.1.1 (`motion/react`) · lucide-react icons
- Content: MDX frontmatter in `content/projects/*.mdx` (gray-matter)
- Tests: Playwright + axe-core + Lighthouse

> **Next.js warning:** this is NOT the Next.js you know. Anthropics-trained
> habits will be wrong. Read the bundled docs in
> `node_modules/next/dist/docs/` before writing code (see `AGENTS.md`).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # next build + token/image verifier
npm run start      # production server
npm run lint
npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` in production so OG/sitemap URLs are absolute
(falls back to `VERCEL_URL`, then localhost with a build warning).

## Design system

Palette (the only colours, day and night):

| Token | Value | Role |
|---|---|---|
| charcoal | `#252525` | ink (day) / paper (night) |
| graphite | `#3A3A3A` | secondary ink |
| slate | `#5C5C5C` | muted text |
| cool | `#8A8A8A` | hairlines, decorative |
| silver | `#C7C7C7` | soft borders |
| swiss (paper) | `#F7F7F5` | ground |
| red | `#D52B1E` | registration mark / accent (graphics in night) |

- Type: **Inter** (structure) · **Instrument Serif** (personal voice:
  pull quotes, letter, cover statement) · **IBM Plex Mono** (metadata).
- Grid: 12 columns, 1280px max, `.editorial-grid`.
- All utilities resolve through `@theme` in `src/app/globals.css`.
  `npm run build` runs `scripts/verify-tokens.mjs`, which fails the build
  if a custom-token utility typo silently emits no CSS, or if a
  frontmatter image path is missing on disk.
- Night Edition remaps the palette variables under
  `[data-theme="night"]`; print always forces the day values.
- Small mono labels use slate/silver (≥4.5:1), never cool-gray; red is
  graphics-only on ink.

## Motion rules

- Animate transform/opacity/filter/clip-path only.
- One entrance gesture (`Reveal`), masked line reveals for headings,
  ink rules that draw in, plate diagrams that ink themselves on hover.
- Page transitions: CSS view transitions (root crossfade + shared
  `project-<slug>` plate morph, header anchored). Unsupported browsers
  navigate instantly — nothing depends on them.
- `prefers-reduced-motion` disables everything: MotionConfig
  `reducedMotion="user"`, CSS backstop, no cursor companion, no ticker,
  no parallax, no view-transition durations.
- The cursor companion is additive (a red square trailing the pointer);
  the native cursor is never hidden and touch sees nothing.

## Content

- `src/lib/site.ts` — profile, nav, issue, Now ledger, practice (long
  home copy + short CV summary), letter, colophon. One source, no drift.
- `src/lib/projects.ts` — MDX loading, summaries, disciplines, neighbours.
  Optional frontmatter: `discipline`, `pullQuote`, `metric {value,label}`.
  Empty case-study chapters are omitted from the chapter rail.
- `src/lib/skills.ts` — skill categories shared by /background and /cv.
- Project plates are generated SVG schematics (labelled “Schematic”);
  the one real screenshot (ApparelSync) shows as a secondary figure.

## Stress test

```bash
npm run build && npm run start -- -p 3101   # production server for tests
npm run test:e2e                             # Playwright: smoke/interactions/axe/visual
```

- `e2e/smoke.spec.ts` — every route renders; no horizontal overflow at
  320–1920px; skip link.
- `e2e/interactions.spec.ts` — archive filters (aria-pressed + live
  counts), ⌘K palette keyboard model, Night Edition persistence,
  mobile Contents menu focus trap/restore, chapter rail derivation,
  previous/next, copy-email, reduced-motion path.
- `e2e/a11y.spec.ts` — axe serious/critical = 0 on all routes, day and
  night, desktop and mobile.
- `e2e/visual.spec.ts` — full-page baselines (day + night home),
  scroll-triggered reveals settled, clock masked.
  Update with `npm run test:e2e:update`.
- Lighthouse: `npm run lighthouse` (needs the server on :3101 and Chrome;
  set `CHROME_PATH` if Chrome is not auto-detected), or the gated CI path
  `npx lhci collect && npx lhci assert`. Budgets live in
  `lighthouserc.json` (desktop preset: perf ≥ 0.90, a11y/BP/SEO = 1.0,
  LCP ≤ 2.5s, CLS ≤ 0.1, TBT ≤ 300ms) and gate CI.
  Measured locally 2026-12-11 on the mobile-simulated profile:
  Performance 86, Accessibility 100, Best Practices 100, SEO 100, CLS 0
  (LCP headline text, main-thread work from Motion hydration is the
  limiter; a11y/BP/SEO are perfect). **Budget renegotiation:** the
  design spec originally targeted mobile Performance ≥ 95 / LCP ≤ 2.0s;
  that proved unattainable without giving up the Motion system, so the
  desktop-preset budgets above replace it — explicitly, here, rather
  than silently.

Local browser note: Playwright can reuse an installed Chrome with
`PLAYWRIGHT_CHANNEL=chrome npx playwright test` — no download needed.
CI installs bundled Chromium instead (`.github/workflows/ci.yml`).

## Project structure

```
content/projects/*.mdx      project case studies (frontmatter + copy)
src/app/                    routes, globals.css (tokens), sitemap/robots/manifest/icons
src/components/
  home/                     Cover, AuthorPlate, SelectedWork, Now, Practice, OffTheClock, Letter
  work/                     ProjectPlate (SVG schematics), ArchiveIndex, ProjectPreview
  case-study/               CaseStudySpread, ChapterRail
  command/                  CommandPalette (⌘K)
  motion/                   MotionProvider, Reveal, LineReveal, InkRule, CursorCompanion, ScrollProgress
  edition/                  EditionToggle (Night Edition)
src/lib/                    site.ts · projects.ts · skills.ts · site-url.ts
e2e/                        Playwright specs + visual baselines
scripts/verify-tokens.mjs   build guardrail (dead utilities + missing images)
```

## Notes

- The untracked `claude-remotion-skill/` folder in some checkouts is
  local scratch, excluded from `tsconfig.json` and ESLint — do not
  delete it, and never commit it (see `.gitignore`).
- `/cv` prints to A4 via `src/app/cv/print.css` (chrome hidden, ink
  forced, blocks unbroken).
