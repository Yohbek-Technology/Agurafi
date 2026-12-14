# Agurafi Home Page Redesign — All Background Images Removed, New Section Layouts

The redesign replaces every background image across all nine Home page sections with pure CSS/SVG visuals: dark gradient surfaces, radial gold ambient glows, dot-grid overlays, and sinusoidal wave dividers for section-to-section transitions. Each section received a new layout to match — Solutions and HowWeWork move from interactive cards/tabs to horizontal step timelines, Challenges and WhyChooseUs become two-column splits, ServicesOverview and SocialProof switch from dark-glassmorphic cards to light surfaces with icon-only cards and a CSS marquee respectively, and FinalCta sheds its background image entirely for a centered gradient layout. A new `WaveDivider` component handles the dark↔light section curve transitions. All content remains wired from `lib/data.ts`; no new npm packages were added; `heroFloatMetrics` was extracted from an inline const to `lib/data.ts` as part of a review-fix pass. Build verified clean (pnpm build, 0 TypeScript errors, 7 static routes, exit 0).

**Watch for:** The `solutions.tsx` `capabilities` array and the `how-we-work.tsx` `stepDetails` array are still hardcoded locally rather than sourced from the existing `solutionsData` and `workStepsData` in `lib/data.ts` (confirmed). The ticker marquee has no accessible label for screen readers (confirmed). The `next-env.d.ts` path change (`dev/types` → `types`) is unrelated to the redesign (confirmed).

**Verdict**: APPROVED

---

## High-level view

Background images are fully removed across all nine components (confirmed by grep — only `video-gallery.tsx` and `video-showcase.tsx` still reference `workflow-pipeline-bg.jpg`, neither of which appears on the Home page).

The wave fill colors are correctly set after the review-fix pass: Solutions' bottom wave uses `fill="#f4f7f5"` (into ServicesOverview), and HowWeWork's bottom wave uses `fill="#f4f7f5"` (into SocialProof). The top `WaveDivider` on both dark sections uses `fill="[section's own background]"` with `flip`, which renders the wave in the same color as the section behind it — visually invisible, but harmless.

Two components carry hardcoded data instead of sourcing from `lib/data.ts`. `solutions.tsx` defines a local `capabilities` const whose four items are textually identical to `solutionsData` in `lib/data.ts`. `how-we-work.tsx` defines a local `stepDetails` const for deliverable bullet points that have no corresponding entry in `workStepsData` — a positional coupling that silently breaks if `workStepsData` is reordered or extended.

The CSS marquee in SocialProof doubles `partnerLogos` for seamless looping, pauses on hover and `:focus-within`, and disables under `prefers-reduced-motion`. The ticker container has no landmark role or `aria-label`; screen readers can read each logo's `alt` text but have no way to identify or skip the region.

The `next-env.d.ts` diff (`.next/dev/types` → `.next/types`) is a Next.js build artifact that should not be committed.

---

<details>
<summary>Issues (3)</summary>

1. **Duplicated capabilities data** — `solutions.tsx` defines a local `capabilities` const whose content is identical to `solutionsData` in `lib/data.ts`. Import `solutionsData` and map over it, or extend its type to include `href` and `num` fields. The duplication means changes to step descriptions need to be made in two places.

2. **HowWeWork deliverables have no data home** — `stepDetails` in `how-we-work.tsx` is a parallel hardcoded array indexed positionally against `workStepsData`. If a step is added, removed, or reordered in `lib/data.ts`, `stepDetails` silently falls out of sync. Add `deliverables: string[]` to the `WorkStepItem` type and move the content into `workStepsData`.

3. **Marquee section has no landmark accessibility** — The ticker's outer `<div>` has no `role` or `aria-label`. Adding `role="region" aria-label="Trusted clients"` (or wrapping in a `<section>`) and `role="list"` / `role="listitem"` on the item containers would let assistive technology announce the section and skip it if desired.

</details>

---

<details>
<summary>Details</summary>

## Hardcoded `capabilities` duplicates `solutionsData`

`solutions.tsx` has a module-level `const capabilities` with four objects — step label, number, title, description, icon, and href. These four entries are textually identical to the four objects in `solutionsData` exported from `lib/data.ts`, which was added as part of the same codebase. The only fields not on `SolutionItem` are `num` (a string "01"–"04") and `href`. The fix is to either extend `SolutionItem` with those two fields and fold `capabilities` into `solutionsData`, or import `solutionsData` and derive `num` from the array index. As it stands, changing a step title or description in `lib/data.ts` has no effect on what the Solutions section renders.

## Positional coupling in `how-we-work.tsx`

`stepDetails` is a fixed three-element array indexed directly against `workStepsData` by array position (`stepDetails[index].deliverables`). There is no type-level or runtime guard that the two arrays are the same length or in the same order. `workStepsData` has three steps, `stepDetails` has three entries — they match today, but adding a step to `lib/data.ts` would render the new step without deliverables (TypeScript wouldn't catch the index out-of-bounds since it's accessing a `string[]` via `index`; it would silently produce `undefined.deliverables` and crash). Moving `deliverables` onto `WorkStepItem` eliminates the coupling.

## Marquee accessibility gap

The ticker container is a plain `<div class="relative overflow-hidden">` with no landmark role. Each logo renders in a `<div>` with a `title` attribute and an `<img alt={partner.name}>`. Screen readers can read individual logo alt text, but there's no way to identify the region or skip past 24 items. `role="region" aria-label="Trusted clients"` on the outer container and `role="list"` / `role="listitem"` on the track and items would address this.

</details>

---

<details>
<summary>Files changed</summary>

| File | What changed |
|---|---|
| `app/globals.css` | Added `@keyframes ticker`, `.ticker-track` utility, pause on hover/focus-within, `prefers-reduced-motion` override |
| `app/page.tsx` | Removed intermediate dark-background wrapper div around Solutions/ServicesOverview; reordered SocialProof import |
| `components/hero.tsx` | Removed `hero-creative-bg.jpg`; new dark gradient + dot-grid + right-side floating metrics card composition; badge pill above headline; `heroFloatMetrics` imported from `lib/data.ts` |
| `components/solutions.tsx` | Removed `workflow-pipeline-bg.jpg`; horizontal 4-step timeline with ghost numbers, gold circles, wave dividers |
| `components/services-overview.tsx` | Removed bg image; light `#f4f7f5` surface; white cards with gold icon circles; small-caps section label |
| `components/challenges.tsx` | Removed bg image; dark `#031814`; two-column layout with ghost "GROW" text; gold left-border challenge/solution pairs |
| `components/why-choose-us.tsx` | Removed bg image + hub-spoke SVG animation; light surface; two-column split (text+stats left, feature cards right) |
| `components/how-we-work.tsx` | Removed `workflow-pipeline-bg.jpg` + interactive tab state; horizontal 3-step row with ghost numbers + wave dividers |
| `components/social-proof.tsx` | Removed bg image; light surface; CSS marquee ticker replacing static grid; "TRUSTED BY" small-caps label |
| `components/team.tsx` | Removed bg image; `#04201c` surface; photo-top card; gold `scale-x` bottom border on hover |
| `components/final-cta.tsx` | Removed bg image + 3D logo watermark; dark gradient + large radial gold glow + decorative gold rule; two CTAs |
| `components/wave-divider.tsx` | New — reusable sinusoidal SVG wave shape with `fill`, `flip`, `className` props |
| `lib/data.ts` | Added `heroFloatMetrics: Stat[]` export |
| `next-env.d.ts` | Build-artifact path change (`dev/types` → `types`); should not be committed |

Full diff: `git -C /home/yohannes/repo/Agurafi/.worktrees/home-redesign diff main...HEAD`

</details>
