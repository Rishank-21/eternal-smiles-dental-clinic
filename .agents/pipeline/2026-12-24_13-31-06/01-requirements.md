# Requirements: Premium UI/UX Redesign — Eternal Smiles Dental Clinic

## Summary

This is a **complete visual redesign** of an existing Next.js 15 (App Router) dental clinic website. All existing routes, TypeScript business logic, data files, and working interactive components are preserved verbatim. The deliverable is a redesigned CSS layer plus updated TSX markup in page and component files to apply a new premium design system. No new routes, no new APIs, no backend changes.

The site currently uses plain CSS in a single `app/globals.css` file (~1,000 lines), system fonts, and a blue-green primary color. The redesign introduces a warm editorial design system with a teal primary, warm gold accent, Cormorant Garamond display font, and Inter body font — targeting a premium healthcare aesthetic for both local Indian patients and NRI visitors.

**Tech stack remains locked:** Next.js 15, TypeScript, plain CSS (no Tailwind on custom components), Lucide React, App Router.

---

## Assumptions

1. **`app/globals.css` uses `@import "tailwindcss"`** at line 1 and uses `@theme inline {}` for Tailwind v4 token mapping. The full rewrite must preserve these two blocks (or equivalents) since `components/next-chrome.tsx` uses Tailwind utility classes (`flex`, `gap-*`, etc.) alongside custom CSS classes. If Tailwind utilities are removed, the header and footer markup will break.  
   *Assumption: the rewrite keeps `@import "tailwindcss"` and the `@theme inline` block at the top.*

2. **Image assets are already present.** All paths referenced (`/images/before-after-1.jpg`, `/images/before-after-2.jpg`, `/images/patient-smile.jpg`, `/images/implant-procedure.jpg`, `/images/consultation.jpg`, `/images/clinic-interior.jpg`, `/images/doctor-portrait.jpg`, `assets/clinic-hero.jpg`, `assets/dentist-portrait.jpg`) are assumed to exist. No new image fetching or generation is in scope.

3. **Google Fonts are loaded via `<link>` tags in `app/layout.tsx` `<head>`.** Next.js App Router does not have an explicit `<Head>` component; fonts will be added as `<link>` elements in the returned `<html>` element's `<head>` section using Next.js metadata or direct JSX.  
   *Assumption: font `<link>` tags are injected by adding a `<head>` override in the layout's `<html>` block, or via the existing metadata object — whichever compiles without error.*

4. **`components/ui/` is entirely off-limits.** No files in that directory are read or modified.

5. **The `appointment-form.tsx` and `before-after-slider.tsx` components are not modified**, but their CSS class styles (`.appointment-form`, `.before-after`, etc.) *are* redesigned inside `globals.css`.

6. **`lib/constants.ts` and `lib/content.ts` are not modified.** The `treatments`, `reviews`, and `articles` arrays are read-only. Any new data for emoji icons, section labels, or category badges is defined inside the component files that consume it.

7. **Mobile nav stays as an in-page dropdown** (the existing `{isOpen && <nav>}` pattern) rather than a full slide-in drawer overlay, because the drawer approach would require significant structural changes to `next-chrome.tsx` and new state management. The visual quality of the existing toggle will be improved through CSS.  
   *Assumption: a styled mobile nav panel (dark overlay background, full-width links) fulfills the design intent without a true slide-in drawer.*

8. **Stats bar on the homepage is a standalone HTML section**, not a reusable component. It is redesigned in place within `app/page.tsx` with a dark background class.

9. **The slim top bar ("phone + hours" strip above the header)** is added as a new element inside `SiteHeader` in `next-chrome.tsx`. It is hidden on mobile via CSS media query to avoid overcrowding small screens.

10. **Blog and article pages do not receive large featured image assets** because no blog-specific photography is listed in the available assets. The editorial redesign on the blog listing page uses existing images (`/images/patient-smile.jpg` or `/images/clinic-interior.jpg`) for the featured article slot only.

11. **`npm run build` must succeed with zero TypeScript errors.** Type-safety is a hard constraint throughout all TSX changes.

---

## Functional Requirements

### FR-01 — Design System Tokens (globals.css)
The CSS file must define all CSS custom properties listed below in `:root`:
- `--color-primary: #0d756e`, `--color-primary-dark: #0a5955`
- `--color-accent: #c9a96e` (warm gold)
- `--color-bg: #fafaf8`, `--color-surface: #ffffff`, `--color-surface-soft: #f4f4f0`, `--color-surface-dark: #0f1a19`
- `--color-text: #1a1a1a`, `--color-text-body: #4a4a4a`, `--color-text-muted: #8a8a8a`
- `--color-border: #e8e4e0`
- Spacing tokens: `--space-xs` through `--space-2xl`
- Radius tokens: `--radius-sm` through `--radius-xl`
- Shadow tokens: `--shadow-sm`, `--shadow-md`, `--shadow-lg`
- Font family variables: `--font-display` (Cormorant Garamond), `--font-body` (Inter)

All existing CSS variable names that are referenced in un-modified files (e.g. `appointment-form.tsx` references `--border`, `--surface`, `--foreground`) must remain defined — either as the original names or as aliases mapping old names to new tokens.

### FR-02 — Google Fonts
Cormorant Garamond (weights 400, 500, 600 + italic variants) and Inter (weights 300, 400, 500, 600, 700) must be loaded via Google Fonts preconnect + stylesheet `<link>` tags in `app/layout.tsx`.

### FR-03 — Typography Hierarchy
All heading and body styles in globals.css must use the new font families:
- `h1`: Cormorant Garamond 600, `clamp(2.75rem, 6vw, 5rem)`, `letter-spacing: -0.02em`
- `h2`: Cormorant Garamond 500, `clamp(2rem, 4vw, 3.25rem)`, `letter-spacing: -0.015em`
- `h3`: Cormorant Garamond 500, `clamp(1.15rem, 2vw, 1.4rem)`
- `body`: Inter 400, `1rem / 1.7`

### FR-04 — Header Redesign (next-chrome.tsx + globals.css)
- Add a slim top announcement bar above the main header showing phone number and clinic hours in gold text on the dark (`--color-surface-dark`) background. Bar is dismissible (hidden) on mobile screens (`max-width: 48rem`).
- Main header retains sticky behavior, logo left, desktop nav center (auto-margin left pushed to nav), CTA button right.
- Logo uses Cormorant Garamond for "Eternal Smiles" and Inter small caps for "Dental & Implant Center".
- Desktop nav links get an underline-grow hover animation (pseudo-element `scaleX` transition).
- Mobile menu toggle remains; nav panel gets dark overlay styling (near-black background, gold accent link color, full-width links).

### FR-05 — Footer Redesign (next-chrome.tsx + globals.css)
- Background: `--color-surface-dark` (near-black).
- 4-column grid on desktop (≥ 64rem): logo+tagline, quick links, treatments list, contact+hours.
- Current 3-column layout maps to new 4th column by extracting a treatments list from the navigation items.
- Link color: `--color-accent` (gold).
- Bottom bar: copyright left, disclaimer right, separated by a subtle border.

### FR-06 — Homepage Redesign (app/page.tsx)
- **Hero**: Add a `.hero__badge` pill element ("⭐ Rated 5.0 by 150+ patients") above the `<h1>`. Hero keeps the split layout (text 45%, image 55%) with the clinic interior image.
- **Stats bar**: Apply a `.stats-bar--dark` variation with `--color-surface-dark` background and `--color-accent` number color. 4 items remain unchanged.
- **Treatment cards**: Remove numeric `treatment-card__index`, replace with emoji icon (defined in `TreatmentGrid`) and a `.specialty-badge` category pill.
- **Doctor split section**: Add a credential line ("BDS · 10+ Years · 10,000+ Patients") below the section heading.
- **Why Choose Us**: Feature cards get hover lift shadow.
- **Before/After grid**: Retains existing 2-image grid with `before-after-grid` class. Add section heading.
- **Reviews**: Each card gets a large `"` quotation character via `.quote-mark` CSS.
- **NRI panel**: Retains existing layout; styling elevated to premium card with dark left accent border.
- **CTA Banner**: Retains existing background image section with overlay gradient.
- All existing page sections are kept — no sections removed.

### FR-07 — Services Page (app/services/page.tsx)
- Add a `.page-hero` image section at the top using `/images/implant-procedure.jpg`.
- Treatment nav grid cards: replace numeric index with emoji icon.
- Treatment detail cards: add a teal left border stripe (3px solid `--color-primary`).
- All existing treatment content (`detail`, `whatToExpect`, `aftercare`) is preserved.

### FR-08 — Team Page (app/team/page.tsx)
- Add a `.page-hero` full-width banner background (uses `--color-surface-dark` or a gradient — no additional image required since no team-specific hero photo is listed).
- Doctor portrait made prominent in the team card.
- Add credential badges (`.specialty-badge` elements) below the doctor's name: "BDS", "10+ Years Experience", "Implant Specialist".
- Add a philosophy quote block in italic Cormorant Garamond.
- All existing team card content preserved.

### FR-09 — About Page (app/about/page.tsx)
- Existing clinic interior hero image retained, restyled with `.page-hero` class.
- Add a philosophy/values section with 3 items (e.g. "Patient First", "Transparent Care", "Modern Technology") between the hero and the split layout.
- Improve the split layout visual styling.
- All existing content preserved.

### FR-10 — Gallery Page (app/gallery/page.tsx)
- Section subtitle added below the page heading.
- Image grid: 3 columns desktop, 2 tablet, 1 mobile (existing `.image-grid` behavior extended).
- Label overlays retained; hover zoom effect retained and improved.
- All 5 existing image cards kept.

### FR-11 — Testimonials Page (app/testimonials/page.tsx)
- ReviewGrid component receives improved `.review-card` styles with large quote mark and gold stars.
- Add a Google reviews CTA section below the review grid with a prominent button linking to `CLINIC.mapsHref`.
- All existing review content preserved.

### FR-12 — Blog Page (app/blog/page.tsx)
- Featured first article rendered full-width with a background image (uses `/images/patient-smile.jpg` or `/images/clinic-interior.jpg`) and overlay text — `.article-featured` class.
- Remaining articles rendered in a 3-column grid (existing behavior).
- Each article card: category pill styled, title in Cormorant Garamond, description in Inter.

### FR-13 — NRI Patients Page (app/nri-patients/page.tsx)
- Replace the `before-after-card` wrapper with a `.page-hero` class for the consultation image.
- Add a "Why India?" cost savings callout section with 3 cost comparison points.
- Timeline/step list section styled as a horizontal numbered timeline on desktop (`.timeline`, `.timeline__item` classes).
- FAQ section: existing 5 items retained.
- All existing CTAs and WhatsApp links preserved.

### FR-14 — Shared Components (components/clinic-sections.tsx)
- `SectionHeading`: add optional `label?: string` prop that renders a `.section-label` pill above the `<h2>`.
- `TreatmentGrid`: add an emoji icon map keyed by treatment slug, render an icon element inside each treatment card. Remove the numeric index element (`treatment-card__index`).
- `ReviewGrid`: each review card renders a `.quote-mark` `aria-hidden` decorative element (large `"` character) before the blockquote.

### FR-15 — New CSS Classes Required
The following classes must be defined in globals.css:
- `.hero__badge` — pill above h1 (small, pill-shaped, gold border or teal background)
- `.section-label` — small all-caps label pill above section headings
- `.stats-bar--dark` — dark background variation of stats bar
- `.quote-mark` — large decorative `"` character on review cards
- `.page-hero` — full-width image hero for inner pages (aspect ratio 16/6, `object-fit: cover`)
- `.timeline` — horizontal step layout on desktop, stacked on mobile
- `.timeline__item` — numbered step item with counter
- `.specialty-badge` — treatment category pill (small, teal, rounded)
- `.article-featured` — full-width first article card with background image overlay
- `.top-bar` — slim announcement bar above header

### FR-16 — Build Verification
After all file changes, `npm run build` must complete with exit code 0 and no TypeScript errors. All 10 routes must appear in the Next.js build output.

---

## Non-Functional Requirements

### NFR-01 — Responsive Design
Every redesigned section must be visually correct at:
- Mobile: 320px–767px
- Tablet: 768px–1023px
- Desktop: 1024px and above

Navigation must be usable on all sizes. The slim top bar collapses or hides on mobile. Hero text must remain readable against the image. Image grids must reflow from 3 columns → 2 → 1.

### NFR-02 — Accessibility
- All interactive elements retain focus-visible outlines.
- Decorative elements (quote marks, emoji icons, badge labels) carry `aria-hidden="true"`.
- Color contrast: body text on all backgrounds must meet WCAG AA (4.5:1). The gold accent `#c9a96e` on dark `#0f1a19` background must be verified — if it fails contrast, the shade must be lightened to `#d4b87a` or equivalent.
- The WhatsApp FAB retains its existing `aria-label`.

### NFR-03 — Performance
- No new JavaScript bundles introduced (no new client components beyond what already exists).
- Google Fonts are loaded with `preconnect` to avoid render-blocking.
- Existing `Image` components with `priority` and `loading="lazy"` attributes are not removed.

### NFR-04 — TypeScript Correctness
- No `any` types introduced.
- All new props on existing components (`label?` on `SectionHeading`, updated `TreatmentGrid`) must have explicit TypeScript types.
- All TSX files must pass the TypeScript compiler as part of `npm run build`.

### NFR-05 — CSS Architecture
- `app/globals.css` remains the single CSS file. No CSS modules, no inline styles added beyond what already exists. Exception: `style={{ backgroundImage }}` on the CTA banner is already present in `page.tsx` and may be retained.
- No Tailwind utility classes added to custom component markup (the prohibition is on custom components; `next-chrome.tsx` already uses Tailwind and may continue to use it).

### NFR-06 — No Content Removal
No existing patient-facing text, treatment information, SEO metadata, or medical disclaimers may be removed. Text may be reorganized into different layout containers but must remain present in the rendered HTML.

---

## Acceptance Criteria

1. `npm run build` exits with code 0, no TypeScript compile errors, and all 10 routes appear in the build output table (`/`, `/about`, `/services`, `/team`, `/gallery`, `/testimonials`, `/blog`, `/blog/[slug]`, `/contact`, `/nri-patients`).

2. The `:root` block in `globals.css` defines every token listed in FR-01, including `--color-accent`, `--color-surface-dark`, `--font-display`, and all spacing/shadow/radius tokens.

3. Inter and Cormorant Garamond are loaded via Google Fonts `<link>` tags in the HTML `<head>` output of any page. Verifiable by inspecting the rendered HTML.

4. The `<h1>` on every page uses `font-family: var(--font-display)` (Cormorant Garamond) and `font-size: clamp(2.75rem, 6vw, 5rem)`.

5. The homepage hero section contains a `.hero__badge` element with text referencing the 5-star rating, positioned above the `<h1>`.

6. The stats bar on the homepage has the `stats-bar--dark` class and renders with a near-black background and gold number text — no white background behind the stats.

7. Each treatment card in `TreatmentGrid` renders an emoji icon instead of the numeric index (e.g. "01", "02"). No `.treatment-card__index` elements appear in the rendered output.

8. Each review card in `ReviewGrid` contains a `.quote-mark` element (the `"` character) that appears as decorative text, confirmed `aria-hidden="true"`.

9. `SectionHeading` accepts a `label` prop and renders a `.section-label` element above the `<h2>` when the prop is provided. TypeScript type for the prop is `string | undefined`, not `any`.

10. The site footer renders on a dark (`--color-surface-dark`) background with gold (`--color-accent`) link color — the existing light `#eaf3f2` footer background is gone.

11. A `.top-bar` strip is visible in the site header on desktop (≥ 768px viewport width), showing phone number and clinic hours in gold text on a dark background. It is not visible (display: none or hidden) on screens narrower than 768px.

12. The services page (`/services`) renders a `.page-hero` element above the treatment nav grid that displays `/images/implant-procedure.jpg`. Each treatment detail card has a 3px teal left border.

13. The NRI patients page (`/nri-patients`) uses `.page-hero` for the consultation image (not `.before-after-card`). The step list section uses `.timeline` and `.timeline__item` classes and renders as a horizontal layout on desktop.

14. The blog page (`/blog`) renders the first article in a `.article-featured` full-width card, distinct from the remaining cards in the 3-column grid.

15. All 5 gallery images on `/gallery` remain present. The image grid is 3 columns at ≥ 1024px, 2 columns at 640px–1023px, 1 column below 640px.

16. No files in `components/ui/`, `lib/constants.ts`, `lib/content.ts`, `components/appointment-form.tsx`, or `components/before-after-slider.tsx` are modified. Verifiable by `git diff --name-only`.

17. All interactive forms (`AppointmentForm`) remain functional — the WhatsApp URL construction logic is unchanged.

18. The WhatsApp FAB (`a.whatsapp-fab`) is present on every page, visually styled with the redesigned `.whatsapp-fab` CSS, and retains its `aria-label="Chat on WhatsApp"`.

19. `prefers-reduced-motion: reduce` is respected — the media query block in globals.css disables transitions for users who have opted out of motion.

20. No patient testimonial text, doctor credentials, treatment descriptions, SEO `<title>` tags, or `<meta description>` values are removed or changed from their existing content.

---

## Out of Scope

- **New routes or pages.** No new URL paths are created.
- **Backend or API changes.** The WhatsApp-based appointment form flow is not changed.
- **New photography or asset generation.** Only existing images are used. No stock photography integration.
- **CMS or content management.** `lib/content.ts` data is not migrated to any external source.
- **Analytics, tracking scripts, or cookie consent banners.**
- **i18n / multi-language support.**
- **Dark mode toggle.** A `prefers-color-scheme: dark` media query is not added.
- **True slide-in drawer mobile nav** (see Assumption 7 — styled panel only).
- **Blog post individual page redesign** (`app/blog/[slug]/page.tsx`) beyond any CSS class changes already applied to `.article-layout`, `.article-body`, and `.article-aside` in globals.css.
- **Before-after interactive slider redesign** — `before-after-slider.tsx` logic is untouched; only the CSS classes it uses are restyled.
- **Any component inside `components/ui/`.**
- **`package.json` changes, new npm dependencies.**
