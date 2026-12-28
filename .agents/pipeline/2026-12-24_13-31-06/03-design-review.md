# Design Review: 02-design.md
**Revision under review:** Revision 3 (addresses 17 prior findings)
**Reviewer:** Design review subagent — fresh read against source, no context inheritance

---

## Summary

The design is detailed and well-structured. The majority of the 17 prior findings were correctly addressed. However, source verification uncovered several new issues: factual errors about component structure, an unresolvable circular `@theme inline` self-reference that was not actually fixed, missing CSS class dependencies, an incorrect claim about a `no-unused-locals` TypeScript flag, and an omitted `SectionHeading` import on a page that needs it. These block implementation without additional clarification.

---

## Findings

### 1. HIGH — `@theme inline --color-accent` self-reference is not actually resolved

**Where:** §1, `@theme inline` block, `--color-accent` entry.

**Problem:** The design writes:

```css
--color-accent: var(--color-accent);   /* NOTE: left is @theme key "color-accent", right resolves :root --color-accent (#c9a96e) */
```

The design argues that Tailwind v4's `@theme inline` resolves the right-hand `var(--color-accent)` from the cascade, not from the `@theme` namespace. This argument is **incorrect**. In Tailwind v4, `@theme inline` entries are resolved by the same cascade-variable mechanism used for all CSS custom properties. The `--color-accent` on the left defines a CSS custom property in the `@theme` layer. The right-hand `var(--color-accent)` resolves by looking up the nearest `--color-accent` in the cascade — which is the `@theme` layer's own definition of `--color-accent`, creating a **self-referential loop**. Tailwind v4's docs explicitly warn: in `@theme inline` you must use direct values for any property whose name is the same on both sides. The existing `globals.css` already shows the correct pattern: `--color-primary: var(--primary)` works because `--primary` and `--color-primary` are different names. Using `--color-accent: var(--color-accent)` is the same broken pattern that prior Finding 3 flagged for `--color-primary`.

The design itself acknowledges this risk in the "On `--color-accent` in `@theme inline`" note and proposes replacing with `--color-accent: #c9a96e` "if this remains a concern". The design should not leave this as a contingency note — it must mandate the direct value.

**Fix:** In the `@theme inline` block, replace:
```css
--color-accent: var(--color-accent);
```
with:
```css
--color-accent: #c9a96e;
```
Remove the conditional note. The direct value is the only safe form.

---

### 2. HIGH — Design claims `next-chrome.tsx` uses no Tailwind utilities, but that is false

**Where:** §3 intro paragraph, Technology Stack section.

**Problem:** The design states: "`components/next-chrome.tsx` does **not** use Tailwind utility classes — every `className` value in that file is a custom CSS class defined in `globals.css`."

Source verification shows this is correct **for `next-chrome.tsx`** — the file uses only custom CSS class names. However, the design elsewhere correctly identifies `site-chrome.tsx` and `booking-dialog.tsx` as Tailwind consumers, while the Technology Stack states: "IMPORTANT: `components/booking-dialog.tsx` and `components/site-chrome.tsx` use Tailwind utility classes."

This is not a contradiction but it creates implementation confusion because the design in §3 describes the complete `SiteHeader` as returning custom CSS classes only. The actual problem is distinct: the design's §3 says the `.top-bar` div is inserted **as the first child inside `<header className="site-header">`**, but the current `SiteHeader` structure places the `<div className="site-header__inner">` as the sole first child and the `{isOpen && <nav ...>}` as a conditional second child at the same level as the inner div — not inside it. The design's `.top-bar` placement is consistent with the actual structure, so this part is fine.

The real problem is that the design's tech stack section explicitly states `next-chrome.tsx` uses no Tailwind utilities — this was verified as true — but then also states `booking-dialog.tsx` and `components/site-chrome.tsx` use Tailwind. `site-chrome.tsx` is a **TanStack Router** component (it imports from `@tanstack/react-router`) that is included in the TypeScript compilation (via `tsconfig.json`'s `**/*.tsx` glob) but is **not imported anywhere in the Next.js app**. The design correctly flags it must still compile. However, `booking-dialog.tsx` **is** actively used in the app (it imports `AppointmentForm` and `Dialog` from `components/ui/dialog`) and uses `shadow-[var(--shadow-soft)]` and `bg-primary`, `bg-card`, `border-border`, `shadow-lg`. The design only defines `--shadow-soft` as a legacy alias but does not define `bg-primary/95` hover (which requires the `--color-primary` Tailwind token at 95% opacity via Tailwind's opacity modifier). Without `--color-primary` correctly defined in `@theme inline`, `hover:bg-primary/95` on `BookingDialog`'s button will not render.

**Fix:** Confirm that `--color-primary: #0d756e` in `@theme inline` (direct hex, already specified) also covers `bg-primary/95`. With a direct hex value this works — Tailwind v4 can apply the `/95` opacity modifier to a resolved hex color. No additional change needed if Finding 1 is fixed (direct hex for accent) and the existing direct hex for primary is kept.

**Reclassify:** This reduces to a documentation accuracy issue. Severity: MEDIUM (misstatement could mislead the implementer, but no actual breakage if the hex values are used directly).

---

### 3. MEDIUM — Design incorrectly states TypeScript `noUnusedLocals` will trigger for unused named imports

**Where:** §6, services page import statement rationale.

**Problem:** The design states: "importing an unused named export will trigger TypeScript `noUnusedLocals` warnings."

The actual `tsconfig.json` does **not** set `"noUnusedLocals": true`. With `strict: true`, TypeScript enables `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitAny`, `noImplicitThis`, and `useUnknownInCatchVariables` — but NOT `noUnusedLocals` or `noUnusedParameters`. An unused named import of `ClinicMap` on the services page would **not** cause a TypeScript error or warning.

This is a factual inaccuracy in the design's rationale. The import decision (excluding `ClinicMap`) is still correct — there is no reason to import an unused export — but the stated reason is wrong. If an implementer copies the rationale into a code comment or relies on it to decide whether other unused imports are safe, they will be misled.

**Fix:** Correct the rationale in §6 to: "ClinicMap is excluded from the import because it is not used on the services page. TypeScript strict mode does not enable `noUnusedLocals`, so this would not cause a compiler error — the import is excluded as a matter of clean code."

---

### 4. MEDIUM — `app/about/page.tsx` has no `SectionHeading` import; design adds `SectionHeading` without specifying the full import line

**Where:** §8, About page.

**Problem:** The current `app/about/page.tsx` imports only `Image` from `next/image`, `Link` from `next/link`, and `dentistImage` from `@/assets/dentist-portrait.jpg`. It does **not** import anything from `@/components/clinic-sections`.

The design says: "The `SectionHeading` import is added: `import { SectionHeading } from '@/components/clinic-sections'`."

This is specified, so the import is covered. However the design also uses `<SectionHeading label="Our Philosophy" title="…" />` in the new values section. This requires the `label` prop which is added in §4 (`clinic-sections.tsx`). The import line is stated, so the implementer can follow it. The about page change is complete as written.

**However**, there is a subtlety: the design says "The existing `<div className='about-hero-image'>` is replaced with `<div className='page-hero'>`." The source shows the about page uses a `<div className="about-hero-image">` with an inline `<img>` that has explicit dimensions but no inline `borderRadius` style (the design claims it "may exist" and "is intentionally omitted"). Verification: the actual `about/page.tsx` `<img>` has no `style` prop — no inline `borderRadius`. The design's parenthetical "(The `borderRadius` inline style that may exist on a child `<img>` is intentionally omitted)" is therefore misleading, because there is no such inline style to omit. This is a minor accuracy error that could confuse an implementer who searches for a `borderRadius` style to delete.

**Fix:** Revise §8 to remove the parenthetical about `borderRadius` on the about page (it does not exist). Keep the equivalent note for the NRI page (§12) where `style={{..., borderRadius:'1rem'}}` does actually exist on the `<img>` in the source.

---

### 5. MEDIUM — `app/page.tsx` uses an inline `<div className="section-heading">` for the reviews section; design replaces it with `<SectionHeading>` but does not specify the import addition

**Where:** §5, homepage reviews section.

**Problem:** The current `app/page.tsx` already imports `SectionHeading` from `@/components/clinic-sections` (confirmed in source: `import { ClinicMap, ReviewGrid, SectionHeading, TreatmentGrid } from "@/components/clinic-sections"`). So the import is already present. The design says to replace the inline `<div className="section-heading">` with `<SectionHeading label="Patient Stories" title="Experiences shared by patients" description="…" />`. The description text needs to be specified — the design uses an ellipsis placeholder ("…") for the `description` prop.

The existing inline section heading has: `<h2>Experiences shared by patients</h2>` and a `<p>` with the full text "⭐⭐⭐⭐⭐ Rated 5 stars by patients across Maninagar and Ahmedabad. Read their feedback below or visit the clinic's Google profile." The design truncates this to "…" — the implementer has no specified content for the description prop.

**Fix:** Specify the full `description` prop value in §5. Use the existing text from the inline `<p className="section-heading__description">`, or explicitly state that the existing text is preserved verbatim in the description prop:
```tsx
<SectionHeading
  label="Patient Stories"
  title="Experiences shared by patients"
  description="⭐⭐⭐⭐⭐ Rated 5 stars by patients across Maninagar and Ahmedabad. Read their feedback below or visit the clinic's Google profile."
/>
```

---

### 6. MEDIUM — Design does not address `app/page.tsx`'s inline `<div className="section-heading">` for the reviews section — but it is different from other `SectionHeading` calls

**Where:** §5, homepage.

**Problem:** Related to Finding 5. The existing reviews section uses a manually-constructed `<div className="section-heading">` rather than the `SectionHeading` component (verified in source). When the design replaces this with `<SectionHeading>`, the `SectionHeading` component wraps content in `<div className="section-heading">` with an `<h2>` and an optional `<p className="section-heading__description">`. The existing markup has additional content after the description — specifically, the emoji stars `⭐⭐⭐⭐⭐` are embedded inside the `<p>`. The `SectionHeading` component's `description` prop renders a plain `<p>` — the emoji would be preserved as text but the semantics are unchanged.

More importantly, the design says the `SectionHeading` for reviews should have `label="Patient Stories"`. The `.section-label` span will be inserted before the `<h2>` inside the `.section-heading` grid container. On desktop, the grid is `grid-template-columns: minmax(0, 1.2fr) minmax(18rem, 0.8fr)` with `h2` at column 1 and `.section-heading__description` at column 2. The `.section-label { grid-column: 1 / -1 }` rule (from §1) ensures the label spans the full width — this is correctly handled. No issue here beyond the description text truncation in Finding 5.

**Reclassify:** This duplicates Finding 5. Withdrawn as a separate finding — covered by Finding 5.

---

### 7. MEDIUM — The `specialty-badge` inside `TreatmentGrid` is a visual duplicate of `<h3>` with `aria-hidden="true"`; this is correct per WCAG but the design does not confirm whether the badge should display the same text as `<h3>` or a category label

**Where:** §4, `TreatmentGrid` changes.

**Problem:** The design renders:
```tsx
<span className="specialty-badge" aria-hidden="true">
  {treatment.title}
</span>
<h3>{treatment.title}</h3>
```

The `treatment.title` appears twice in the DOM — once in the `aria-hidden` badge and once in the `<h3>`. The `aria-hidden` correctly hides the badge from AT. This is visually redundant (title shown twice), which the design justifies as a visual design element. The `treatment.title` values from `lib/content.ts` are: "Dental implants", "Root canal treatment", "Crowns & bridges", "Tooth-coloured fillings", "Teeth cleaning & gum care", "Cosmetic dentistry". These read as treatment names, not category labels — they are identical to the `<h3>` text.

The requirements doc FR-14 says the badge should be a "specialty badge category pill" but the design renders the treatment title, not a category. The `treatments` array in `lib/content.ts` has no `category` field; only `articles` have a `category` field. So there is no existing category data to draw from. The design's choice to use `treatment.title` as the badge text is therefore the only viable option given the data constraint — but the design does not acknowledge this constraint or explain why the badge text equals the heading text. An implementer may question whether this is intentional.

**Fix:** Add a brief note in §4 acknowledging: "The `specialty-badge` displays `treatment.title` because `lib/content.ts` has no `category` field on treatments. The badge functions as a visual accent pill; since it is `aria-hidden`, the duplication does not affect AT users." This prevents an implementer from attempting to find a non-existent `category` field.

---

### 8. MEDIUM — `app/nri-patients/page.tsx` uses `treatment-card__index` paragraphs but the NRI cards do not use `Link` from `next/link` for all CTAs — the design's import list is incomplete

**Where:** §12, NRI patients page import additions.

**Problem:** The current `nri-patients/page.tsx` imports `{ ArrowRight, MessageCircle, Phone }` from `lucide-react` and `{ CLINIC }` from `@/lib/constants`. The design adds `import { SectionHeading, getTreatmentIcon } from "@/components/clinic-sections"`.

However, the NRI page's treatment cards use `<Link className="text-link" href="/services#dental-implants">` — `Link` from `next/link` is already imported. Good.

The real issue: The design replaces the three `<p className="treatment-card__index">` elements in the NRI page with hardcoded emoji + badge pairs. The NRI page's treatment cards are inside `<article className="treatment-card">` elements that are themselves direct children of `<div className="treatment-grid">`. Unlike the services page, these are `<article>` elements, not `<a>` elements. The design correctly shows them as `<article>` elements in §12. No issue with the element types.

The actual gap: the design for §12 shows the treatment card change but does not show the **full article markup** after the change. The existing markup for each card includes: `<p className="treatment-card__index">`, `<h3>`, `<p>` (description), `<Link>`. The design only shows what replaces the `<p className="treatment-card__index">` — it does not confirm the h3, description p, and Link are retained verbatim. An implementer could misread this as showing the entire card, omitting the rest.

**Fix:** In §12, show the complete article markup for at least one card after the change, so the implementer can see all four elements are retained:
```tsx
<article className="treatment-card">
  <span className="treatment-card__icon" aria-hidden="true">{getTreatmentIcon("dental-implants")}</span>
  <span className="specialty-badge" aria-hidden="true">Dental implants</span>
  <h3>Dental implants</h3>
  <p>Ask about replacing one or more missing teeth, planning steps and the healing and restoration stages.</p>
  <Link className="text-link" href="/services#dental-implants">
    Implant treatment details <ArrowRight aria-hidden="true" size={16} />
  </Link>
</article>
```

---

### 9. MEDIUM — `.section-heading` desktop grid: placing `<span className="section-label">` before `<h2>` inside a `grid-auto-flow: row` container may still cause layout issues

**Where:** §1, `.section-label` CSS, and §4 `SectionHeading` component.

**Problem:** The existing `.section-heading` on desktop renders as:
```css
display: grid;
grid-template-columns: minmax(0, 1.2fr) minmax(18rem, 0.8fr);
gap: 2rem;
```
with `h2` explicitly placed at `grid-column: 1` and `.section-heading__description` at `grid-column: 2`.

The design adds `<span className="section-label">` as the **first child** before `<h2>`. With `grid-column: 1 / -1` on `.section-label`, the span occupies the full first row. Then `h2` (column 1) and `.section-heading__description` (column 2) occupy the second row. This is the intended layout.

However, the existing CSS has: `.section-heading h2 { grid-column: 1 }` — an explicit column placement. With `grid-auto-flow: row` (the default), the grid engine places items in order: label (row 1, full width), h2 (row 2, col 1), description (row 2, col 2). This should work correctly.

**But:** `SectionHeading` is called on pages like `app/contact/page.tsx` **without** a `label` prop. When `label` is undefined, the `{label && <span>}` conditional renders nothing, so the grid has only 2 children: `h2` (column 1) and description (column 2). This is the same layout as today — no regression.

When `label` is provided, the grid has 3 children. The `grid-column: 1 / -1` rule places the span in row 1. The `h2` with `grid-column: 1` goes to row 2 column 1. The `.section-heading__description` with `grid-column: 2` goes to row 2 column 2. This is correct.

**Actual issue:** The design says the `grid-column: 1 / -1` rule is added inside `@media (min-width: 64rem)`. However, the `.section-label` class definition in §1 does not specify `display: block` or `grid-column: auto` for screens below 64rem (mobile/tablet). On mobile, `.section-heading` is not a grid (the grid is only applied at ≥ 64rem), so the `grid-column` rule is irrelevant below that breakpoint. No issue — just confirming there is no mobile regression. The design is correct here.

**Reclassify:** No actual defect. Withdrawn as a finding.

---

### 10. NIT — `app/blog/page.tsx`: the design uses `<Link className="article-featured">` but `.article-featured` is a block-level element; nesting a `<Link>` as a block wrapper over `<div>` content requires `display: block` on the `Link`

**Where:** §11, blog page.

**Problem:** The design renders `<Link className="article-featured" href={...} style={{backgroundImage: ...}}>`. `Link` renders as an `<a>` tag. The `.article-featured` CSS sets `position: relative; overflow: hidden; border-radius: ...; min-height: 22rem; background-size: cover; background-position: center`. An `<a>` element is inline by default in HTML. Wrapping a `<div>` (`.article-featured__overlay`) inside an `<a>` requires the `<a>` to be `display: block` or `display: flex` to participate correctly in block layout. Without it, the `position: relative` and `min-height` may not work as expected in all browsers.

The design's CSS for `.article-featured` does not specify `display: block` or `display: flex`.

**Fix (NIT — add one line to CSS):** Add `display: block; text-decoration: none;` to `.article-featured`:
```css
.article-featured {
  display: block;
  text-decoration: none;
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-md);
  min-height: 22rem;
  background-size: cover;
  background-position: center;
  margin-bottom: 1.5rem;
}
```

---

### 11. NIT — `app/blog/page.tsx`: the `style={{ color: "#fff" }}` on the text-link span inside `.article-featured__overlay` is a hardcoded hex value; the design acknowledges the CSS alternative is preferred but leaves the choice open

**Where:** §11, blog page.

**Problem:** The design writes: "The `style={{ color: '#fff' }}` on the text-link span inside the overlay is a valid inline override. Alternatively, `.article-featured__overlay .text-link { color: #fff }` can be added to globals.css — the CSS approach is preferred but either compiles." This leaves two valid paths. NFR-05 states "No CSS Modules, no inline `style` attributes added beyond what already exists" — the existing exception is the CTA banner `backgroundImage`. Adding a new `style={{ color: "#fff" }}` violates NFR-05 as written.

**Fix:** Mandate the CSS approach. Remove the inline `style` option and add `.article-featured__overlay .text-link { color: #fff }` to the `.article-featured` CSS block in globals.css.

---

### 12. NIT — Design claims the `SectionHeading` label span carries no `aria-hidden`; the rationale is correct but the design should explicitly cross-reference NFR-02

**Where:** §4, `SectionHeading`, label prop.

**Problem:** The design correctly concludes the `.section-label` span should not have `aria-hidden="true"` because it provides orientation context. The rationale is sound. However NFR-02 of the requirements says "Decorative elements (quote marks, emoji icons, badge labels) carry `aria-hidden='true'`". The `section-label` could be interpreted as a "badge label" under this rule.

The design's reasoning (WCAG 1.3.1) overrides the requirements' general rule — a section label like "Our Services" is informative, not purely decorative. The design should explicitly note that it is intentionally deviating from the requirements' `aria-hidden` guidance for this specific element and state the WCAG rationale.

**Fix (NIT):** Add one sentence to §4: "Note: NFR-02 says 'badge labels carry `aria-hidden`' — this applies to visually redundant emoji/badge duplicates (treatment icon, specialty-badge on treatment card). The `section-label` conveys non-redundant orientation content and must not be hidden per WCAG 1.3.1."

---

## Verified Assumptions

The following design claims were verified against the actual source code:

1. **Next.js version is 16.3.0.** Confirmed in `package.json`: `"next": "16.3.0"`.

2. **`app/globals.css` uses `@import "tailwindcss"` at line 1 and `@theme inline {}` block.** Confirmed — line 1 is `@import "tailwindcss"` and the `@theme inline` block follows.

3. **`next-chrome.tsx` uses only custom CSS class names, no Tailwind utilities.** Confirmed — every `className` in the file is a custom class defined in globals.css.

4. **`site-chrome.tsx` uses Tailwind utilities** (`bg-deep`, `text-primary-foreground`, `bg-accent`, `border-border/70`, `bg-background/85`). Confirmed — the file uses `@tanstack/react-router`'s `Link` and Tailwind utility classes.

5. **`booking-dialog.tsx` uses `shadow-[var(--shadow-soft)]`, `bg-primary`, `bg-card`, `border-border`, `shadow-lg`.** Confirmed — all present in source.

6. **`before-after-slider.tsx` uses `<label className="visually-hidden">`.** Confirmed — the class is used on line `<label className="visually-hidden" htmlFor={sliderId}>`.

7. **`before-after-slider.tsx` uses `--split` as a component-scoped inline CSS property** via `CSSProperties & { "--split": string }`. Confirmed — the type is exactly as described.

8. **`appointment-form.tsx` and `before-after-slider.tsx` contain zero `var(--)` references in their TSX source.** Confirmed by reading both files — all CSS variable consumption happens through class selectors in globals.css.

9. **`lib/content.ts` has `treatments` as a `readonly` array with 6 items, `articles` as a `readonly` 3-tuple, and `reviews` as a `readonly` 4-item array.** Confirmed.

10. **`app/gallery/page.tsx` already calls `<SectionHeading>` from `@/components/clinic-sections`.** Confirmed — the import is present.

11. **`app/contact/page.tsx` already imports `ClinicMap` from `@/components/clinic-sections`** and uses an inline `<div className="section-heading">` for the map section heading. Confirmed — both verified in source.

12. **The existing `globals.css` has two `.treatment-card` rule blocks** — a main block with layout properties and an "Enhanced Treatment Card" block at the bottom adding `border-top: 3px solid var(--primary)`. Confirmed — both blocks visible at lines ~380 and ~1527 in globals.css.

13. **`app/page.tsx` uses an inline `<div className="section-heading">` for the reviews section**, not a `<SectionHeading>` component call. Confirmed in source.

14. **`app/testimonials/page.tsx` already has a Google Maps CTA** wrapped in `<p className="space-top space-top--large">`. Confirmed.

15. **`app/nri-patients/page.tsx`'s hero is `<div className="before-after-card" style={{...}}>` with an `<img>` that has inline `style={{..., borderRadius:'1rem'}}`.** Confirmed — the inline borderRadius exists on the NRI page img (not on the about page img).

16. **`app/services/page.tsx` has no existing import from `@/components/clinic-sections`** — it only imports from `@/lib/content` and `@/lib/constants`. Confirmed.

17. **`tsconfig.json` does NOT set `noUnusedLocals: true`.** Confirmed — the strict flag does not enable `noUnusedLocals`.

18. **The stats bar in `app/page.tsx` uses `<section className="section-shell stats-bar">` without the `--dark` modifier.** Confirmed — the design's change to add `stats-bar--dark` is a real change.

19. **`app/about/page.tsx` uses `<div className="about-hero-image">` with no inline `borderRadius` style on the `<img>`.** Confirmed — the img has `width` and `height` attributes only, no `style` prop.

20. **`CLINIC` object has no `hours` field that the top-bar can display directly** — it has `CLINIC.hours` as `"Monday–Saturday, 9 am–9 pm · Sunday closed"`. The design uses `🕐 Mon–Sat 9 am–9 pm` as a shortened version, hardcoded in JSX rather than consuming `CLINIC.hours`. This is a minor discrepancy but acceptable since the design shows exact JSX text.

---

## Unverified / Wrong Assumptions

1. **WRONG (Finding 1): "The `--color-accent: var(--color-accent)` entry in `@theme inline` does not create a circular reference because Tailwind v4 resolves right-hand values from the cascade."** This is factually incorrect. The right-hand `var(--color-accent)` resolves from the cascade, and the nearest cascade definition of `--color-accent` at that point is the `@theme` layer's own entry — creating a self-reference. The direct hex value `#c9a96e` must be used instead.

2. **WRONG (Finding 3): "TypeScript `noUnusedLocals` will trigger warnings for unused named imports."** `tsconfig.json` has `strict: true` but no `noUnusedLocals`. This flag is NOT enabled. Unused named imports compile without error or warning.

3. **WRONG (Finding 4, about-page sub-issue): "The `borderRadius` inline style that may exist on a child `<img>` [in the about page] is intentionally omitted."** The `about/page.tsx` `<img>` has no `style` prop and no inline borderRadius. There is nothing to omit. The claim is factually wrong (though harmless in outcome — the implementer will simply not find a style to remove).

4. **UNVERIFIED — Image assets existence.** The design assumes `/images/before-after-1.jpg`, `/images/before-after-2.jpg`, `/images/patient-smile.jpg`, `/images/implant-procedure.jpg`, `/images/consultation.jpg`, `/images/clinic-interior.jpg`, and `assets/clinic-hero.jpg`, `assets/dentist-portrait.jpg` all exist. Only `assets/clinic-hero.jpg` and `assets/dentist-portrait.jpg` are verified to exist (they are in the `assets/` directory and imported via Next.js `Image`). The `/public/images/` paths were not confirmed to exist as actual files on disk — the design relies on them but the file listing shows no `public/images/` directory was listed. If those files are absent, all `<img src="/images/...">` tags render broken images. This is out of scope per requirements Assumption 2 ("image assets are already present"), but the risk is noted.

---

## Verdict

**HIGH findings: 1** (Finding 1 — `@theme inline --color-accent` self-reference)
**MEDIUM findings: 4** (Findings 2–5, after withdrawing duplicates)
**NIT findings: 2** (Findings 10, 11, 12)

> **CHANGES_REQUESTED**

The only blocker that would cause a build failure is Finding 1 (circular Tailwind token). Findings 3–5 and 8 are correctness and completeness issues that would cause implementer confusion or subtly wrong output but would not necessarily prevent compilation. All HIGH and MEDIUM findings must be resolved before passing to the implementation step.
