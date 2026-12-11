# The Personal Edition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Turn the Swiss-editorial portfolio into a personal magazine ("The Personal Edition") using only the existing palette, with generated SVG art, a motion system, Night Edition, command palette, filtered archive, editorial case studies, full SEO, and a Playwright/axe/Lighthouse stress test.

**Architecture:** Server components by default; small client islands for header, palette, theme, filters, cursor, clock, copy, rail/progress. Night Edition by remapping the existing CSS palette variables under `[data-theme="night"]` (no class migration). Generated plates are server-rendered SVG.

**Tech Stack:** Next.js 16.3.2, React 19.2.8, Motion 13.1.1, Tailwind CSS 4, TypeScript, Playwright + axe-core.

**Spec:** `C:\Users\Admin\.opencode\plan\2026-12-11-personal-edition-design.md`

## Global Constraints

- Palette only: `#252525 #3A3A3A #5C5C5C #8A8A8A #C7C7C7 #F7F7F5 #D52B1E`.
- Read `node_modules/next/dist/docs/` before code; Link `transitionTypes` and CSS view-transition names are the transition mechanism (fallback-safe).
- Reduced motion respected everywhere; native cursor preserved; hover never the only path.
- No invented metrics; schematic figures labelled; existing copy preserved.
- Exclude untracked `claude-remotion-skill/` from tsconfig/ESLint; never delete it.
- Keep `npm run build` = `next build && npm run verify:tokens` green.

## Review Focus

- Small mono labels in `--cool-gray` on paper fail contrast (3.2:1) — move ink labels to slate.
- `child-malnutrition-prediction` has empty chapters — rail must derive from non-empty sections.
- Night Edition must not break print (CV forces paper) or produce a flash (inline head script).
- View transitions must degrade where unsupported; navigation must still work.
- Cover headline lines must not clip serif descenders or overflow at 320px.

---

### Task 1: Foundations — site data, project model, build hygiene

**Files:** Create `src/lib/site.ts`; Modify `src/lib/projects.ts`, `content/projects/*.mdx`, `tsconfig.json`, `eslint.config.mjs`.
**Produces:** `site` (profile/nav/issue/now/practice/letter/colophon), `ProjectMeta.discipline?/pullQuote?/metric?`, `ProjectSummary.discipline`, `getFeaturedProjects`, `getProjectNeighbours`, `getDisciplines`.
- [ ] Add discipline/pullQuote/metric to MDX (facts only).
- [ ] Extend projects.ts; practice data carries long `description` + short `summary` + `highlights`.
- [ ] Exclude scratch folders in tsconfig + eslint.
- [ ] Verify: `npx tsc --noEmit` (scratch excluded) — expect no remotion errors.

### Task 2: Design tokens, fonts, theme, motion primitives

**Files:** Modify `src/app/globals.css`, `src/app/layout.tsx`; Create `src/components/motion/*`, `src/components/edition/*`.
**Produces:** Inter + Instrument Serif + IBM Plex Mono variables; night palette remap; grain; view-transition CSS; `MotionProvider`, `Reveal`, `InkRule`; `EditionToggle`; theme init script.
- [ ] Tokens + night + print guard + view transitions + reduced motion.
- [ ] Layout: fonts, `suppressHydrationWarning`, inline theme script, providers.
- [ ] Verify: `npm run build` compiles.

### Task 3: Chrome — header, footer, palette, cursor, progress

**Files:** Modify `src/components/Header.tsx`, `src/components/Footer.tsx`; Create `src/components/command/CommandPalette.tsx`, `src/components/motion/CursorCompanion.tsx`, `ScrollProgress.tsx`.
**Produces:** fixed header (palette trigger, edition toggle, progress hairline, contents mobile menu), colophon footer.
- [ ] Fix invalid `transition-background-color`.
- [ ] Palette: routes + 7 projects + actions, keyboard model, lazy load.
- [ ] Verify: build + manual keyboard pass in Playwright (Task 8).

### Task 4: Cover + home departments

**Files:** Create `src/components/home/{Cover,AuthorPlate,Now,Practice,OffTheClock,Letter}.tsx`, `src/components/work/ProjectPlate.tsx`; Modify `src/app/page.tsx`, `ProjectRow.tsx`, `Experience.tsx`, `BeyondCode.tsx`, `Contact.tsx`.
**Produces:** magazine homepage; generated plates/diagrams SVG per project.
- [ ] Cover with dot-matrix MH plate, colophon strip, CTAs.
- [ ] Selected Work (3 featured + also-archive list), Now ledger w/ Dhaka clock, Practice, Off the Clock, Letter w/ copy-email.
- [ ] Verify: screenshots 375/1440 day+night, no overflow.

### Task 5: Archive + case-study spread

**Files:** Modify `src/app/work/page.tsx`, `work/[slug]/page.tsx`, `src/components/{ProjectIndex,CaseStudy,CaseStudySections,CaseStudyNext}.tsx`; Create `work/{ArchiveIndex,ProjectPreview}.tsx`, `case-study/{ChapterRail,ReadingProgress}.tsx`.
**Produces:** filterable archive with cursor preview; case study with derived rail, pull quote, metric specimen, prev/next, JSON-LD.
- [ ] Filters with counts + aria-live; preview follows cursor (fine pointer), inline fallback.
- [ ] Shared plate `view-transition-name: project-${slug}`; Link transitionTypes.
- [ ] Verify: filter + navigation in Playwright.

### Task 6: Background, CV, Contact, 404

**Files:** Modify `src/app/{background,cv,contact,not-found}.tsx`, `Trajectory.tsx`, `Skills.tsx`; CV uses `site.practice.summary`.
- [ ] Timeline draw, skills index, education record, tear-out CV, letter contact, OUT OF PRINT 404.
- [ ] Verify: print still A4 paper in night mode.

### Task 7: SEO + structured data

**Files:** Create `src/app/{sitemap,robots,manifest}.ts`, `icon.tsx`, `apple-icon.tsx`, `work/[slug]/opengraph-image.tsx`; Modify root OG.
- [ ] Sitemap/robots/manifest/icons/per-project OG/JSON-LD/canonicals/viewport themeColor.
- [ ] Verify: routes return 200; OG renders.

### Task 8: Stress test — Playwright, axe, Lighthouse, CI, README

**Files:** Create `playwright.config.ts`, `e2e/*.spec.ts`, `lighthouserc.json`, `.github/workflows/ci.yml`; Modify `package.json`, `README.md`.
- [ ] Install `@playwright/test` + `@axe-core/playwright` (channel: installed Chrome).
- [ ] Specs: routes, filters, palette, theme persistence, menu trap, copy, reduced motion, overflow, snapshots.
- [ ] Lighthouse budgets; CI workflow; README.
- [ ] Verify: `npm run build`, `lint`, `typecheck`, `test:e2e`, screenshots.

### Task 9: Final review + fix pass

- [ ] Fresh reviewer pass on the branch diff; fix Critical/Important; re-verify build/lint/e2e.
