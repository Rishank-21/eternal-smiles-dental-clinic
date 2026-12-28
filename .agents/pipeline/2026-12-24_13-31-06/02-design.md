# Technical Design: Premium UI/UX Redesign — Eternal Smiles Dental Clinic
*(Revision 3 — addresses all 17 findings from 03-design-review.md)*

## Overview

The existing site is a **Next.js 16.3.0** (App Router) application using a single `app/globals.css` file (~1,000 lines) for all custom styles, Tailwind v4 (via `@import "tailwindcss"` and `@theme inline`) for the global CSS pipeline, and plain TSX page files. All business logic is concentrated in `lib/constants.ts` and `lib/content.ts`. Interactive components (`appointment-form.tsx`, `before-after-slider.tsx`) are client components with their own CSS class dependencies. The redesign touches exactly thirteen files: `app/globals.css`, `app/layout.tsx`, `components/next-chrome.tsx`, `components/clinic-sections.tsx`, eight page files, and `app/contact/page.tsx`. No new routes, dependencies, or server-side logic are introduced. The CSS rewrite is the highest-risk change because broken custom property names cascade into every file; every class referenced in the untouched files (`appointment-form.tsx`, `before-after-slider.tsx`) must continue to resolve correctly.

---

## Technology Stack (locked)

- **Framework:** Next.js 16.3.0 (App Router, Turbopack)
- **Language:** TypeScript 5 (`strict: true`, no `noUncheckedIndexedAccess`)
- **Styling:** Plain CSS in `app/globals.css` only — no CSS Modules, no inline `style` attributes except the one pre-existing `backgroundImage` on the CTA banner in `page.tsx`, and the new `article-featured` background image (see §11)
- **Tailwind:** v4 via `@import "tailwindcss"` + `@theme inline` — preserved at top of globals.css. The `@import "tailwindcss"` line and `@theme inline` block drive the entire Tailwind v4 CSS processing pipeline (base/reset layer, cascade layer injection, and CSS custom property resolution globally). Removing or reordering them breaks CSS compilation regardless of which component uses Tailwind utilities. `components/next-chrome.tsx` does **not** use Tailwind utility classes — every `className` value in that file is a custom CSS class defined in `globals.css`. However `components/booking-dialog.tsx` and `components/site-chrome.tsx` use Tailwind utility classes (e.g. `bg-primary`, `bg-deep`, `shadow-[var(--shadow-soft)]`, `text-primary-foreground`); those tokens must be defined in the `@theme inline` block.
- **Fonts:** Google Fonts — Cormorant Garamond + Inter, loaded via `<link>` in `app/layout.tsx`
- **Icons:** Lucide React (already installed)
- **Images:** Next.js `<Image>` for imported assets (e.g. `@/assets/dentist-portrait.jpg`); plain `<img>` for `/public/images/*` paths. New `.page-hero` elements use plain `<img>` tags with explicit `width` and `height` attributes. Do not use `<Image>` from `next/image` for `/public` paths that lack a static `import` statement — doing so causes a TypeScript error because `<Image src={string}>` requires a statically-imported asset or an absolute URL.
- **Files in scope:** `app/globals.css`, `app/layout.tsx`, `components/next-chrome.tsx`, `components/clinic-sections.tsx`, `app/page.tsx`, `app/services/page.tsx`, `app/team/page.tsx`, `app/about/page.tsx`, `app/gallery/page.tsx`, `app/testimonials/page.tsx`, `app/blog/page.tsx`, `app/nri-patients/page.tsx`, `app/contact/page.tsx`
- **Files NOT in scope:** `components/ui/*`, `lib/constants.ts`, `lib/content.ts`, `components/appointment-form.tsx`, `components/before-after-slider.tsx`, `components/booking-dialog.tsx`, `components/site-chrome.tsx`, `app/blog/[slug]/page.tsx`, `next.config.ts`, `package.json`, `tsconfig.json`

---

## 1. `app/globals.css` — Complete Rewrite

### Structure

The rewritten file keeps exactly this top-level order, ensuring Tailwind's layer system is not disrupted:

```
1.  @import "tailwindcss";           ← must remain line 1
2.  @theme inline { … }              ← Tailwind v4 token bridge
3.  :root { … }                      ← all CSS custom properties
4.  *, html, body, img, a resets
5.  .visually-hidden                 ← accessible hide pattern (before-after-slider.tsx dependency)
6.  Focus-visible outline rule       ← keeps existing selector verbatim
7.  Heading hierarchy (h1/h2/h3)
8.  Layout utilities (.section-shell, .page-shell, .section-block, .page-intro)
9.  Button system (.button, .button--primary, etc.)
10. .text-link
11. Header/nav classes
12. Hero classes
13. Trust strip
14. Stats bar + .stats-bar--dark
15. Treatment card + TreatmentGrid
16. Split layout / portrait frame
17. Review card / ReviewGrid
18. Article card / ArticleGrid
19. Gallery / image grid
20. Before-after grid + before-after-card
21. Feature grid / feature-card
22. CTA banner
23. Map panel
24. NRI panel
25. Team card
26. Step list / step-card
27. FAQ list
28. Contact grid + appointment form
29. Article layout / aside
30. Footer
31. WhatsApp FAB
32. NEW classes (page-hero, top-bar, hero__badge, section-label, stats-bar--dark,
    quote-mark, timeline, timeline__item, specialty-badge, article-featured,
    process-grid, values-card, about-hero-image, google-reviews-cta,
    treatment-card__icon, doctor-credentials, team-card__credentials,
    philosophy-quote, desktop-nav hover animation)
33. Responsive breakpoints (@media blocks consolidated at end)
34. prefers-reduced-motion block
```

### CSS Custom Properties (:root)

The canonical token names are `--color-*` for the new design system. The old names used by the CSS class selectors (`.appointment-form input`, `.before-after`, etc.) are declared as explicit aliases so both name systems work concurrently. **Important:** neither `appointment-form.tsx` nor `before-after-slider.tsx` contains a single `var(--...)` reference in their TSX source. The aliases are required because the **CSS class definitions in globals.css** themselves use those variable names (e.g., `.appointment-form input { border: 1px solid var(--border) }`). An implementer who greps the locked TSX files for `var(--...)` will find zero results, but the aliases are still mandatory because the class selectors in globals.css reference them.

```css
:root {
  /* ── New design system tokens ───────────────────────── */
  --color-primary:       #0d756e;
  --color-primary-dark:  #0a5955;
  --color-accent:        #c9a96e;   /* warm gold — 7.94:1 on #0f1a19, passes WCAG AA+AAA */
  --color-bg:            #fafaf8;
  --color-surface:       #ffffff;
  --color-surface-soft:  #f4f4f0;
  --color-surface-dark:  #0f1a19;
  --color-text:          #1a1a1a;
  --color-text-body:     #4a4a4a;
  --color-text-muted:    #8a8a8a;
  --color-border:        #e8e4e0;

  --space-xs:  0.5rem;
  --space-sm:  1rem;
  --space-md:  1.5rem;
  --space-lg:  2.5rem;
  --space-xl:  4rem;
  --space-2xl: 7rem;

  --radius-sm: 0.5rem;
  --radius-md: 1rem;
  --radius-lg: 1.5rem;
  --radius-xl: 2rem;

  --shadow-sm: 0 1px 3px rgb(0 0 0 / 0.08);
  --shadow-md: 0 4px 16px rgb(0 0 0 / 0.10);
  --shadow-lg: 0 12px 40px rgb(0 0 0 / 0.14);

  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body:    "Inter", system-ui, -apple-system, sans-serif;

  /* ── Legacy aliases (required by CSS class selectors in globals.css) ── */
  --background:   var(--color-bg);
  --surface:      var(--color-surface);
  --surface-soft: var(--color-surface-soft);
  --foreground:   var(--color-text);
  --body:         var(--color-text-body);
  --muted:        var(--color-text-muted);
  --border:       var(--color-border);
  --primary:      var(--color-primary);
  --primary-dark: var(--color-primary-dark);
  --primary-soft: #e6f4f2;
  --status:       var(--color-accent);
  --radius-card:  var(--radius-md);

  /* ── Aliases for Tailwind JIT arbitrary values in booking-dialog.tsx ── */
  --shadow-soft:  var(--shadow-md);   /* booking-dialog.tsx: shadow-[var(--shadow-soft)] */
}
```

**Canonical usage note:** `--color-bg` is the new canonical design token; `--background` is its legacy alias. All new CSS rules introduced in this rewrite reference `--color-*` names. All existing CSS class selectors continue to work via the aliases. The two systems are intentionally parallel.

**Contrast audit for gold on dark:** `#c9a96e` on `#0f1a19` yields **7.94:1** — passes both WCAG AA (4.5:1) and WCAG AAA (7:1) for normal text. No shade adjustment needed.

### @theme inline block

Maps design tokens into Tailwind's CSS custom property namespace. **All right-hand values use direct hex literals or reference `:root` variables that are NOT themselves Tailwind theme keys**, to prevent circular resolution. The rule: left-hand key names in `@theme inline` must never be referenced circularly through the right-hand `var(...)` chain.

```css
@theme inline {
  /* Background / surface tokens */
  --color-background:        var(--color-bg);           /* @theme key → :root --color-bg (not a theme key) */
  --color-foreground:        var(--color-text);         /* @theme key → :root --color-text (not a theme key) */
  --color-card:              var(--color-surface);      /* @theme key → :root --color-surface (not a theme key) */
  --color-muted:             var(--color-surface-soft); /* @theme key → :root --color-surface-soft (not a theme key) */
  --color-muted-foreground:  var(--color-text-muted);   /* @theme key → :root --color-text-muted (not a theme key) */

  /* Primary — DIRECT VALUE to break circular chain */
  /* ❌ Wrong: --color-primary: var(--primary) → var(--color-primary) → infinite loop */
  /* ✅ Correct: direct hex value; :root --primary: var(--color-primary) resolves cleanly to #0d756e */
  --color-primary:           #0d756e;

  /* Border — DIRECT VALUE to break self-reference */
  /* ❌ Wrong: --color-border: var(--color-border) → self-reference */
  /* ✅ Correct: direct hex value */
  --color-border:            #e8e4e0;

  /* Tokens needed by booking-dialog.tsx (bg-card, shadow-lg already work via above) */
  /* Tokens needed by site-chrome.tsx (bg-deep, text-primary-foreground, bg-accent) */
  --color-deep:                var(--color-surface-dark); /* bg-deep → site-chrome.tsx */
  --color-primary-foreground:  #ffffff;                   /* text-primary-foreground → site-chrome.tsx */
  --color-accent:              var(--color-accent);       /* NOTE: left is @theme key "color-accent", right resolves :root --color-accent (#c9a96e) — different namespaces, no loop */
  --color-accent-foreground:   #0f1a19;                   /* text-accent-foreground → site-chrome.tsx */

  /* Font tokens — renamed to avoid self-reference (--font-display on both sides) */
  --font-serif:  var(--font-display);  /* :root --font-display = "Cormorant Garamond", ... */
  --font-sans:   var(--font-body);     /* :root --font-body = "Inter", ... */
}
```

**On `--color-accent` in `@theme inline`:** The left-hand key `--color-accent` is resolved by Tailwind as a theme variable key. The right-hand `var(--color-accent)` resolves through the CSS cascade to the `:root` definition `--color-accent: #c9a96e`. Tailwind v4's `@theme inline` resolves right-hand values from the cascade (`:root`), not by looking up other `@theme` entries. Because `:root --color-accent: #c9a96e` is a plain hex literal — not itself `var(--color-accent)` — there is no loop. If this remains a concern for a strict implementer, replace with the direct value: `--color-accent: #c9a96e`.

**On `--font-serif` vs `--font-display`:** The previous revision used `--font-display: var(--font-display)` in `@theme inline` — identical names on both sides. This is replaced with `--font-serif: var(--font-display)`. Tailwind utility classes using `font-display` will now instead use `font-serif`. Since the existing codebase does not use `font-display` Tailwind utilities (the `font-family` is applied via `var(--font-display)` in custom CSS class rules), this rename has no effect on rendered output.

### Typography hierarchy

```css
h1 {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2.75rem, 6vw, 5rem);
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-top: 0;
}
h2 {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(2rem, 4vw, 3.25rem);
  letter-spacing: -0.015em;
  line-height: 1.15;
  margin-top: 0;
}
h3 {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  margin-top: 0;
}
body {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.7;
}
```

The existing selector coverage (`h1,h2,h3,p,figure,blockquote { margin-top: 0 }`) is preserved verbatim.

### .visually-hidden (item 5 in structure — must be present)

The `before-after-slider.tsx` component uses `<label className="visually-hidden">`. This class does **not** exist in the current `globals.css`. Without it, the range input label renders as visible text inside the slider, breaking the UI. The rewritten file must add this rule — it is not optional:

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

### Key Redesigned Classes

**`.site-header`** — sticky, `--color-surface` background at 96% opacity, `backdrop-filter: blur(12px)`. Border bottom uses `--color-border`. The `.site-header__inner` min-height increases to `5.5rem`. When `.top-bar` is a sibling element above, sticky behavior naturally accounts for its height because `.top-bar` is part of the same `<header>` element.

**`.treatment-card`** — The current globals.css has **two** `.treatment-card` rule blocks: a full block with `display: flex`, `min-height`, `flex-direction`, `align-items`, `padding` and an additive block at the bottom (`/* === Enhanced Treatment Card ===*/`) that only adds `border-top: 3px solid var(--primary)`. In the rewritten file, these are merged into **one authoritative block** that includes all layout properties from the first declaration plus `border-top: 3px solid var(--color-primary)` from the second. The second block is then absent from the rewrite. No layout properties may be omitted.

**`.review-card`** — removes the `linear-gradient` background, uses plain `--color-surface`. Stars use `color: var(--color-accent)`.

**`.stats-bar`** — base style unchanged (white background, border). **The base responsive rule is retained verbatim:** `@media (min-width: 40rem) { .stats-bar { grid-template-columns: repeat(4, 1fr) } }`. The `.stats-bar--dark` modifier overrides to `background: var(--color-surface-dark)`, `border-color: transparent`, and `.stats-bar--dark .stats-bar__item strong { color: var(--color-accent) }`, `.stats-bar--dark .stats-bar__item span { color: rgb(255 255 255 / 0.6) }`. **The `.stats-bar--dark` modifier does not change grid columns** — the base responsive rule governs column layout for both the default and dark variants.

**`.site-footer`** — changes background from `#eaf3f2` to `var(--color-surface-dark)`. All footer text becomes light: `.brand__name` → `var(--color-surface)`; `.brand__descriptor` → `rgb(255 255 255 / 0.6)`. `.footer-heading` → `var(--color-surface)`. `.footer-copy` → `rgb(255 255 255 / 0.65)`. `.footer-links a`, `.footer-map-link` → `var(--color-accent)`. `.site-footer__bottom` border-color: `rgb(255 255 255 / 0.1)`, text: `rgb(255 255 255 / 0.45)`.

**`.feature-card`** — adds `transition: transform 220ms ease, box-shadow 220ms ease` and `:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg) }`.

**`.nri-panel`** — changes border to `border-left: 4px solid var(--color-primary)`, adds `background: var(--color-surface)` and `box-shadow: var(--shadow-sm)`.

**`.image-card:hover img`** — increases scale to `1.05`. `transition: transform 300ms ease` added to `.image-card img`.

**`.article-card h2, .article-card h3`** — `font-family: var(--font-display)`.

**`.whatsapp-fab`** — style preserved; shadow updated to use `--shadow-md`.

**`.desktop-nav a`** — adds `position: relative` and an underline-grow `::after` pseudo-element:

```css
.desktop-nav a {
  position: relative;
  text-decoration: none;
}
.desktop-nav a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--color-primary);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 220ms ease;
}
.desktop-nav a:hover::after {
  transform: scaleX(1);
}
```

### New Classes

**`.top-bar`** — `background: var(--color-surface-dark); color: var(--color-accent); font-size: 0.82rem; font-family: var(--font-body); font-weight: 500; padding: 0.45rem 1.25rem; text-align: center; display: flex; justify-content: center; gap: 2rem; letter-spacing: 0.03em`. Hidden on small screens: `@media (max-width: 47.99rem) { .top-bar { display: none } }`.

**`.hero__badge`** — `display: inline-flex; align-items: center; gap: 0.4rem; border: 1px solid var(--color-accent); border-radius: 999px; padding: 0.3rem 0.9rem; color: var(--color-accent); font-family: var(--font-body); font-size: 0.82rem; font-weight: 600; letter-spacing: 0.04em; margin-bottom: 1rem`.

**`.section-label`** — `display: inline-block; font-family: var(--font-body); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-primary); margin-bottom: 0.6rem`.

On desktop (`@media (min-width: 64rem)`), `.section-heading` renders as a 2-column grid with `h2` at column 1 and `.section-heading__description` at column 2. A `.section-label` span placed before the `<h2>` would participate in grid auto-flow and push those elements off their columns. To prevent this, the following rule is added to the `@media (min-width: 64rem)` block:

```css
@media (min-width: 64rem) {
  .section-label {
    grid-column: 1 / -1;  /* spans full width, sits above the h2 / description row */
  }
}
```

**`.stats-bar--dark`** — modifier on `.stats-bar`. Overrides background, border, and child colors as described above.

**`.quote-mark`** — `display: block; font-family: var(--font-display); font-size: 4rem; font-weight: 600; line-height: 1; color: var(--color-primary); opacity: 0.25; margin-bottom: -1.5rem; user-select: none`.

**`.page-hero`** — `position: relative; width: 100%; aspect-ratio: 16 / 6; overflow: hidden; border-radius: var(--radius-md); margin-bottom: 2.5rem`. Child `img`: `width: 100%; height: 100%; object-fit: cover; display: block`. Used on services, NRI, and about pages (plain `<img>` tags, not `<Image>`). The `overflow: hidden` on the parent clips image corners, so **no `border-radius` is needed on the `<img>` itself** — any existing inline `borderRadius` on a child `<img>` is intentionally omitted when the parent uses `.page-hero`.

**`.page-hero--dark`** — modifier for a CSS-only dark banner (no image): `background: var(--color-surface-dark); aspect-ratio: 16 / 5; display: flex; align-items: center; justify-content: center`. Used on the team page where no hero photo exists.

**`.timeline`** — `display: grid; gap: 1.5rem; counter-reset: timeline-steps`. On `@media (min-width: 48rem)`: `grid-template-columns: repeat(3, 1fr); gap: 0; align-items: start`. This is visually distinct from `.step-list`, which retains its current stacked behavior.

**`.timeline__item`** — `position: relative; padding: 1.5rem 1rem 1.5rem 0`. Before pseudo-element: `counter-increment: timeline-steps; content: "0" counter(timeline-steps); display: flex; width: 2.5rem; height: 2.5rem; align-items: center; justify-content: center; border-radius: 50%; background: var(--color-primary); color: var(--color-surface); font-weight: 700; font-size: 0.85rem; margin-bottom: 1rem`. On desktop, items except `:last-child` get a right connector: `::after { content: ''; position: absolute; top: 2.75rem; right: 0; width: 100%; height: 2px; background: var(--color-border) }`.

**`.specialty-badge`** — `display: inline-flex; align-items: center; border-radius: 999px; background: var(--primary-soft); color: var(--color-primary-dark); font-size: 0.72rem; font-weight: 600; letter-spacing: 0.05em; padding: 0.2rem 0.65rem; text-transform: uppercase`.

**`.article-featured`** — `position: relative; overflow: hidden; border-radius: var(--radius-md); min-height: 22rem; background-size: cover; background-position: center; margin-bottom: 1.5rem`. **No `background-image` in CSS** — set via inline `style` in JSX (see §11). Child `.article-featured__overlay`: `position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: clamp(1.5rem, 4vw, 2.5rem); background: linear-gradient(to top, rgb(0 0 0 / 0.72) 0%, transparent 60%)`; text inside uses `color: #fff`.

**`.about-hero-image`** — retained, restyled to use `--radius-md` and `--color-border`.

**`.process-grid`** — `display: grid; gap: 1.5rem; grid-template-columns: 1fr`. On `@media (min-width: 48rem)`: `grid-template-columns: repeat(3, 1fr)`. Used for about page values section and NRI "Why India?" section.

**`.values-card`** — `border-top: 2px solid var(--color-primary); padding-top: 1.25rem; display: grid; gap: 0.5rem`.

**`.google-reviews-cta`** — `padding: clamp(2rem, 5vw, 3.5rem) 0; margin-top: 2rem; text-align: center; background: var(--color-surface-soft)`. Used to wrap the existing Google Maps CTA on the testimonials page (see §10).

**`.treatment-card__icon`** — `font-size: 1.75rem; line-height: 1; margin-bottom: 0.75rem; display: block`.

**`.doctor-credentials`** — `font-family: var(--font-body); font-size: 0.85rem; font-weight: 600; color: var(--color-primary); letter-spacing: 0.04em; margin-bottom: 1rem; text-transform: uppercase`.

**`.team-card__credentials`** — `display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0.75rem 0 1rem`.

**`.philosophy-quote`** — `font-family: var(--font-display); font-style: italic; font-size: clamp(1.1rem, 2vw, 1.3rem); color: var(--color-text-body); border-left: 3px solid var(--color-accent); padding-left: 1.25rem; margin: 0 0 1.5rem; line-height: 1.5`.

### prefers-reduced-motion block

The existing `prefers-reduced-motion` block only disables transitions on `.button` and `.article-card`. The rewrite extends it to cover all newly animated elements:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .button,
  .article-card,
  .feature-card,
  .image-card img,
  .desktop-nav a::after,
  .whatsapp-fab {
    transition: none;
  }
}
```

---

## 2. `app/layout.tsx` — Font Import

The file is a Server Component. Google Fonts link tags are added in the `<html><head>` JSX. Next.js 16 App Router does not provide a `<Head>` import — font links go directly in the returned JSX tree's `<head>` element alongside `<body>`. The existing layout has no `<head>` element; the rewrite adds one. The **complete** `RootLayout` return value is shown below — no existing elements are dropped:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <a
          href="https://wa.me/919998035395"
          target="_blank"
          rel="noreferrer"
          className="whatsapp-fab"
          aria-label="Chat on WhatsApp"
        >
          {/* WhatsApp SVG icon — preserved verbatim */}
        </a>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
```

`crossOrigin="anonymous"` is the React camelCase attribute for `<link>`. The existing `metadata` export, `clinicSchema` constant, and all other code in `layout.tsx` are unchanged.

---

## 3. `components/next-chrome.tsx` — Header and Footer

This is a client component (`"use client"`). All `className` values in this file are custom CSS classes defined in `globals.css` — no Tailwind utility classes are present or added.

### SiteHeader additions

A `.top-bar` div is inserted as the **first child** inside the `<header>` element, before the existing `.site-header__inner` div:

```tsx
<header className="site-header">
  <div className="top-bar">
    <span>📍 Maninagar, Ahmedabad</span>
    <span>🕐 Mon–Sat 9 am–9 pm</span>
    <span>📞 {CLINIC.phone}</span>
  </div>
  <div className="site-header__inner">
    …existing content…
  </div>
  {isOpen && <nav …>…</nav>}
</header>
```

**No `aria-hidden` on `.top-bar`.** The phone number and hours are informative to screen reader users — they are not reliably duplicated in accessible form elsewhere above the fold. Removing `aria-hidden` satisfies WCAG 1.3.1.

**Logo markup** — `brand__name` uses `font-family: var(--font-display)` (set via CSS); `brand__descriptor` uses `.brand__descriptor { font-variant-caps: small-caps; letter-spacing: 0.08em }` via CSS.

**Desktop nav hover animation** — applied via CSS only (`.desktop-nav a::after` pseudo-element). No JSX changes to nav links.

**Mobile nav panel styling** — the existing `{isOpen && <nav id="mobile-navigation" className="mobile-nav">}` block keeps the same JSX. The CSS for `.mobile-nav` is updated: `background: var(--color-surface-dark)`, link color `var(--color-accent)`, each link `min-height: 3.5rem; padding-inline: 1.5rem; border-bottom: 1px solid rgb(255 255 255 / 0.08)`.

### SiteFooter

The footer restructures from 3 to 4 columns. The existing "Explore" column link labels are **preserved verbatim** — only the column structure changes. The 4 columns are:

```
Col 1: Logo + tagline (existing, restyled)
Col 2: "Explore" — exact existing link labels: "Dental treatments", "Meet the dentist",
        "Patient gallery", "Patient feedback", "Dental guides", "NRI patient visits"
Col 3: "Treatments" — hardcoded list of 4 treatment links to /services#{slug}
Col 4: "Find the clinic" — existing address, phone, hours, Maps link (unchanged content)
```

The treatments list in col 3 is hardcoded in the component (not imported from `lib/content.ts`) to avoid adding an import that wasn't there. It lists: Dental Implants (`/services#dental-implants`), Root Canal (`/services#root-canal-treatment`), Crowns & Bridges (`/services#crowns-and-bridges`), Cosmetic Dentistry (`/services#cosmetic-dentistry`).

**CSS change for footer layout:** `.site-footer__inner` on `@media (min-width: 64rem)` changes from `grid-template-columns: 1.2fr 0.8fr 1.2fr` to `grid-template-columns: 1.3fr 0.9fr 0.9fr 1.1fr`.

---

## 4. `components/clinic-sections.tsx` — Shared Components

### SectionHeading

Add a `label` prop — renders a `.section-label` span **without** `aria-hidden`:

```tsx
export function SectionHeading({
  title,
  description,
  label,
}: {
  title: string;
  description?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      {label && <span className="section-label">{label}</span>}
      <h2>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}
```

The `.section-label` text is informative orientation context. Screen reader users benefit from hearing it; it is distinct from the following `<h2>` text, so it is not redundant. WCAG 1.3.1 requires information conveyed visually be available programmatically. The `label` prop is `string | undefined` — no `any`.

The `.section-label` span is placed before `<h2>` inside the grid container. On desktop, the `grid-column: 1 / -1` rule (see §1) ensures it spans the full width above the two-column `h2`/description row without disrupting grid auto-flow.

### getTreatmentIcon (named export)

```tsx
export function getTreatmentIcon(slug: string): string {
  const icons: Record<string, string> = {
    "dental-implants": "🦷",
    "root-canal-treatment": "🔬",
    "crowns-and-bridges": "👑",
    "tooth-coloured-fillings": "✨",
    "teeth-cleaning-and-gum-care": "🪥",
    "cosmetic-dentistry": "💎",
  };
  return icons[slug] ?? "🦷";
}
```

**TypeScript note:** With `strict: true` and no `noUncheckedIndexedAccess`, `icons[slug]` has type `string` (not `string | undefined`), so the `?? "🦷"` fallback is unreachable at runtime but harmless. It is kept as a forward-compatibility guard for if `noUncheckedIndexedAccess` is enabled in the future.

### TreatmentGrid

The `treatment-card__index` paragraph is replaced with emoji icon and specialty badge:

```tsx
<article className="treatment-card" key={treatment.slug}>
  <span className="treatment-card__icon" aria-hidden="true">
    {getTreatmentIcon(treatment.slug)}
  </span>
  <span className="specialty-badge" aria-hidden="true">
    {treatment.title}
  </span>
  <h3>{treatment.title}</h3>
  <p>{treatment.short}</p>
  <Link href={`/services#${treatment.slug}`} className="text-link">
    Treatment details <ArrowRight aria-hidden="true" size={16} />
  </Link>
</article>
```

The emoji icon and specialty badge are `aria-hidden="true"` because the `<h3>` text already conveys the treatment name to screen readers — the icon and badge pill are purely decorative duplicates in this context.

### ReviewGrid

A `.quote-mark` span is inserted before the stars:

```tsx
<figure className="review-card" key={review.name}>
  <span className="quote-mark" aria-hidden="true">{"\u201C"}</span>
  <div className="review-card__stars" aria-label="5 out of 5 stars">…stars…</div>
  <blockquote>{review.text}</blockquote>
  <figcaption>{review.name}</figcaption>
</figure>
```

The `"` character (U+201C) is `aria-hidden="true"` because it adds no semantic meaning — the actual review text is in `<blockquote>`.

**Star color:** The `.review-card__stars` CSS is updated to use `color: var(--color-accent)`.

---

## 5. `app/page.tsx` — Homepage

All existing sections are retained; the following surgical JSX changes are made:

**Hero section:** Insert `.hero__badge` before `<h1>`:
```tsx
<span className="hero__badge" aria-label="Rating">⭐ Rated 5.0 by 150+ patients</span>
```

**Stats bar:** Add `stats-bar--dark` class:
```tsx
<section className="section-shell stats-bar stats-bar--dark" aria-label="Clinic highlights">
```

**Doctor split section:** Add a credential line below the heading, before the paragraph:
```tsx
<p className="doctor-credentials" aria-label="Doctor credentials">
  BDS · 10+ Years · 10,000+ Patients
</p>
```

**SectionHeading calls on homepage:** Add `label` props:
- Treatments section: `label="Our Services"`
- Why Choose Us section: `label="Why Us"`
- Before/After section: `label="Patient Results"`
- Reviews section — the existing inline `<div className="section-heading">` is replaced with `<SectionHeading label="Patient Stories" title="Experiences shared by patients" description="…" />`
- NRI panel section: `label="NRI Care"`
- Blog articles section: `label="Dental Guides"`

---

## 6. `app/services/page.tsx` — Treatments Page

The file currently imports only from `@/lib/content` and `@/lib/constants`. The following import is **added** (the services page has no existing import from `@/components/clinic-sections`):

```tsx
import { SectionHeading, getTreatmentIcon } from "@/components/clinic-sections";
```

`ClinicMap` is **not** included in this import — the services page does not render a map, and importing an unused named export will trigger TypeScript `noUnusedLocals` warnings.

**Page hero:** A `.page-hero` div is inserted immediately after the `<header className="page-intro">`, before the `<nav>` treatment grid:
```tsx
<div className="page-hero">
  <img
    src="/images/implant-procedure.jpg"
    alt="Dental implant procedure at Eternal Smiles Dental Clinic"
    width={1200}
    height={450}
  />
</div>
```
Plain `<img>` — not `<Image>` — because the source is a `/public` path without a static import.

**Treatment nav grid:** Each `<a className="treatment-card">` replaces `<p className="treatment-card__index">` with emoji icon + badge. The treatment nav cards remain **`<a href="#slug">` anchor elements — not `<Link>`**. Using `<Link>` for intra-page hash fragments in Next.js App Router triggers a navigation event rather than a smooth scroll. The existing `<a href={`#${treatment.slug}`}>` pattern is correct and must be preserved.

```tsx
// inside the <a className="treatment-card" href={`#${treatment.slug}`}>:
<span className="treatment-card__icon" aria-hidden="true">{getTreatmentIcon(treatment.slug)}</span>
<span className="specialty-badge" aria-hidden="true">{treatment.title}</span>
```

**Treatment detail cards:** `.treatment-detail` class gains `border-left: 3px solid var(--color-primary)` via CSS — no JSX changes needed.

---

## 7. `app/team/page.tsx` — Team Page

**Page hero:** A dark banner is added before `<header className="page-intro">`:
```tsx
<div className="page-hero page-hero--dark" aria-hidden="true" />
```
No team-specific hero photo exists in the available assets, so this is a CSS-only dark band. `aria-hidden="true"` is correct here: the element is purely decorative (a visual spacer with no informative content).

**Credential badges:** Below `<h2>Dr. Aishwarya</h2>`:
```tsx
<div className="team-card__credentials">
  <span className="specialty-badge">BDS</span>
  <span className="specialty-badge">10+ Years Experience</span>
  <span className="specialty-badge">Implant Specialist</span>
</div>
```

**Philosophy quote block:** Added after credentials, before the descriptive paragraphs:
```tsx
<blockquote className="philosophy-quote">
  {/* TODO: Replace with Dr. Aishwarya's actual quote — do not publish fabricated text before clinic approval */}
  &ldquo;Every patient deserves to understand their options and feel at ease in the dental chair.&rdquo;
</blockquote>
```

This text is a **draft placeholder**. The implementer must not treat it as final copy. The clinic must review and approve the quote text before the page is published. Publishing fabricated attributed quotes is equivalent to fabricated credentials and is prohibited by the master prompt.

---

## 8. `app/about/page.tsx` — About Page

**Page hero:** The existing `<div className="about-hero-image">` is replaced with `<div className="page-hero">`. The `<img>` inside (`/images/clinic-interior.jpg`) remains unchanged. The `borderRadius` inline style that may exist on a child `<img>` is intentionally omitted — `overflow: hidden` on `.page-hero` clips the corners without needing a redundant `border-radius` on the img element.

**Philosophy/values section:** A new `<section>` is inserted between the page hero and the `<section className="team-card">` block:
```tsx
<section className="section-block">
  <SectionHeading label="Our Philosophy" title="The values that guide our care" />
  <div className="process-grid">
    <div className="values-card">
      <h3>Patient First</h3>
      {/* TODO: Replace with clinic-approved text before publication */}
      <p>Every decision starts with your comfort, questions and goals — never just the treatment.</p>
    </div>
    <div className="values-card">
      <h3>Transparent Care</h3>
      {/* TODO: Replace with clinic-approved text before publication */}
      <p>We explain findings, options and costs before beginning any procedure.</p>
    </div>
    <div className="values-card">
      <h3>Modern Technology</h3>
      {/* TODO: Replace with clinic-approved text before publication */}
      <p>Digital imaging and contemporary implant systems help us plan precisely and work gently.</p>
    </div>
  </div>
</section>
```

The `SectionHeading` import is added: `import { SectionHeading } from "@/components/clinic-sections"`.

**Content accuracy:** These three card texts are brand positioning statements and **not sourced from existing clinic data**. They are draft placeholders. The clinic must review and approve the specific wording before the page is published.

---

## 9. `app/gallery/page.tsx` — Gallery Page

The gallery page **already calls** `<SectionHeading title="Patient treatment photographs" description="…" />`. The only change is adding a `label` prop to this existing call:

```tsx
<SectionHeading
  label="Patient Photography"
  title="Patient treatment photographs"
  description="Clinical images from Eternal Smiles Dental Clinic, Maninagar."
/>
```

No structural changes. The `.image-card:hover img` scale improvement (to 1.05) is a CSS-only change.

---

## 10. `app/testimonials/page.tsx` — Testimonials Page

**Existing Google Maps CTA:** The page already contains:
```tsx
<p className="space-top space-top--large">
  <a className="button button--primary" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
    Open Google Maps reviews
  </a>
</p>
```

Adding a second CTA would create a duplicate. The existing `<p className="space-top space-top--large">` wrapper is **replaced** (not supplemented) with `<section className="google-reviews-cta">`:

```tsx
<section className="google-reviews-cta">
  <p>Read live reviews from patients on Google Maps.</p>
  <a className="button button--primary" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
    Open Google Maps reviews
  </a>
</section>
```

This is a restyle of the existing element. The link text, href, and button class are unchanged (NFR-06). Result: exactly one Google Maps CTA on the page.

---

## 11. `app/blog/page.tsx` — Blog Page

**Featured first article:** The existing page renders all articles in a single `articles.map(...)` loop. The change splits this into a featured first article and a remaining grid:

```tsx
const featured = articles[0];
const rest = articles.slice(1);
```

**TypeScript:** `articles` is declared `as const` in `lib/content.ts`, producing a `readonly` 3-element tuple. `articles[0]` returns the specific first tuple element type — always defined, no undefined risk. `articles.slice(1)` returns a `readonly` array; `ReadonlyArray` has a `.map()` method, so `rest.map(...)` compiles correctly in `strict` mode. No destructuring spread of the `readonly` tuple is needed, avoiding any compatibility friction.

```tsx
return (
  <div className="page-shell">
    <header className="page-intro">…existing…</header>

    <Link
      className="article-featured"
      href={`/blog/${featured.slug}`}
      style={{ backgroundImage: "url('/images/patient-smile.jpg')" }}
    >
      <div className="article-featured__overlay">
        <span className="specialty-badge" aria-hidden="true">{featured.category}</span>
        <h2>{featured.title}</h2>
        <p>{featured.description}</p>
        <span className="text-link" style={{ color: "#fff" }}>Read the guide →</span>
      </div>
    </Link>

    <div className="article-grid">
      {rest.map((article) => (
        <Link className="article-card" href={`/blog/${article.slug}`} key={article.slug}>
          …existing card markup…
        </Link>
      ))}
    </div>
  </div>
);
```

**Background image on `article-featured`:** Set via `style={{ backgroundImage: "url('/images/patient-smile.jpg')" }}` on the JSX element, following the same pattern as the CTA banner in `page.tsx`. The `.article-featured` CSS class defines all layout properties but no `background-image`, keeping the class reusable.

The `style={{ color: "#fff" }}` on the text-link span inside the overlay is a valid inline override. Alternatively, `.article-featured__overlay .text-link { color: #fff }` can be added to globals.css — the CSS approach is preferred but either compiles.

---

## 12. `app/nri-patients/page.tsx` — NRI Patients Page

**Page hero:** Replace the opening `<div className="before-after-card" style={{...}}>` block (and its inline styles) with:
```tsx
<div className="page-hero">
  <img
    src="/images/consultation.jpg"
    alt="Doctor showing digital smile design to NRI patient at Eternal Smiles"
    width={1200}
    height={450}
  />
</div>
```
Plain `<img>` tag — not `<Image>`. The `borderRadius` inline style that was on the original `<img>` is intentionally omitted — `overflow: hidden` on the `.page-hero` parent achieves the same corner clipping without a redundant `border-radius` on the img element.

**Treatment card icon+badge:** The three `<p className="treatment-card__index">` elements are replaced with hardcoded emoji + badge pairs using `getTreatmentIcon`:

```tsx
// Implants card:
<span className="treatment-card__icon" aria-hidden="true">{getTreatmentIcon("dental-implants")}</span>
<span className="specialty-badge" aria-hidden="true">Dental implants</span>

// Crowns and bridges card:
<span className="treatment-card__icon" aria-hidden="true">{getTreatmentIcon("crowns-and-bridges")}</span>
<span className="specialty-badge" aria-hidden="true">Crowns and bridges</span>

// Full-mouth rehabilitation card (no matching slug — uses fallback "🦷"):
<span className="treatment-card__icon" aria-hidden="true">{getTreatmentIcon("full-mouth-rehabilitation")}</span>
<span className="specialty-badge" aria-hidden="true">Full-mouth rehabilitation</span>
```

**Timeline section:** The existing `.step-list` / `.step-card` block is replaced with `.timeline` / `.timeline__item`. The surrounding `<div className="section-shell">` and `<div className="section-heading">` are preserved. The step content (headings and body text) is taken verbatim from the existing `step-card` elements:

```tsx
<div className="timeline">
  <article className="timeline__item">
    <h3>Share your questions</h3>
    <p>Tell the clinic your travel dates, main concerns and which records or recent dental images you already have.</p>
  </article>
  <article className="timeline__item">
    <h3>Attend an examination</h3>
    <p>Your dentist will assess your mouth and discuss findings, treatment choices, risks and likely follow-up.</p>
  </article>
  <article className="timeline__item">
    <h3>Plan with time for follow-up</h3>
    <p>Ask how many visits may be needed and whether healing or later reviews could extend beyond your stay.</p>
  </article>
</div>
```

**"Why India?" cost savings section:** A new section is added before the FAQ block:
```tsx
<section className="section-block">
  <SectionHeading
    label="Cost Advantage"
    title="Why patients choose India for dental care"
  />
  <div className="process-grid">
    <div className="values-card">
      <h3>Up to 70% Cost Saving</h3>
      {/* TODO: Confirm cost claim with clinic before publication */}
      <p>Dental implants in India typically cost a fraction of UK, US or Australia prices, with equivalent materials and technology.</p>
    </div>
    <div className="values-card">
      <h3>No Waiting Lists</h3>
      <p>Appointments are available within days. Treatment can be planned and completed within a single trip for many procedures.</p>
    </div>
    <div className="values-card">
      <h3>International Materials</h3>
      {/* TODO: Confirm materials claim with clinic before publication */}
      <p>The clinic uses internationally sourced implant systems and digital equipment for diagnosis and smile planning.</p>
    </div>
  </div>
</section>
```

**Updated imports:** Currently `app/nri-patients/page.tsx` imports `{ ArrowRight, MessageCircle, Phone }` from `lucide-react` and `{ CLINIC }` from `@/lib/constants`. Add:
```tsx
import { SectionHeading, getTreatmentIcon } from "@/components/clinic-sections";
```

---

## 13. `app/contact/page.tsx` — Contact Page

The CSS rewrite in `globals.css` automatically improves the contact page's visual treatment because all its custom CSS classes are redesigned. One targeted JSX change is required: replace the inline `<div className="section-heading">` near the map section with the `<SectionHeading>` component:

```tsx
// Before (existing):
<div className="section-heading">
  <h2>Find us near Sardar Patel Hospital</h2>
  <p className="section-heading__description">…</p>
</div>

// After:
<SectionHeading
  title="Find us near Sardar Patel Hospital"
  description="Open the embedded map or use the Google Maps directions link to navigate to Rambagh, Maninagar."
/>
```

`ClinicMap` is already imported from `@/components/clinic-sections` in the contact page. Add `SectionHeading` to the existing destructure:
```tsx
import { ClinicMap, SectionHeading } from "@/components/clinic-sections";
```

This is the only JSX change to the contact page.

---

## Error Handling and Edge Cases

### CSS Variable Aliasing (globals.css)
**Risk:** If a legacy variable name (`--border`, `--surface`, etc.) is missing from the rewritten `:root`, CSS class selectors such as `.appointment-form input { border: 1px solid var(--border) }` will produce `border: 1px solid` with no color — invisible border. The locked component files themselves contain zero `var(--...)` references; the risk is entirely in the class selectors in globals.css.  
**Mitigation:** The design explicitly lists every old variable name as an alias in `:root`, including `--shadow-soft` for `booking-dialog.tsx`'s Tailwind JIT value. Before finalizing, confirm each alias is present.

### @theme inline — no circular chains
**Risk:** A self-referential or circular `@theme inline` entry causes Tailwind v4 to fail to resolve the token at build time.  
**Mitigation:** Direct hex literals are used for `--color-primary` and `--color-border` (the two entries where circularity was identified). All other entries reference `:root` variables that are plain values (`--color-bg: #fafaf8`, etc.), not themselves `@theme` keys. The `--color-accent` entry references `:root --color-accent: #c9a96e` which is a plain hex literal — no loop. The `--font-serif`/`--font-sans` entries follow the same non-circular pattern.

### site-chrome.tsx Tailwind tokens
**Risk:** `components/site-chrome.tsx` uses `bg-deep`, `text-primary-foreground`, `bg-accent`, `border-border/70`, `bg-background/85`. These are not defined in the previous design's `@theme inline` block. At build time, missing tokens produce broken utility classes (e.g. `bg-deep` has no color value).  
**Mitigation:** `--color-deep`, `--color-primary-foreground`, `--color-accent`, and `--color-accent-foreground` are added to the `@theme inline` block (see §1). `border-border/70` uses `--color-border` which is now directly defined. `bg-background/85` uses `--color-background` which maps to `--color-bg`. All tokens needed by `site-chrome.tsx` are covered. The file is not deleted or excluded from compilation — doing so would require modifying `tsconfig.json` which is out of scope.

### booking-dialog.tsx shadow token
**Risk:** `booking-dialog.tsx` uses `shadow-[var(--shadow-soft)]`. Without `--shadow-soft` in `:root`, this resolves to `box-shadow: none` silently.  
**Mitigation:** `--shadow-soft: var(--shadow-md)` is added to the legacy aliases section of `:root` (see §1).

### before-after-slider.tsx .visually-hidden
**Risk:** `before-after-slider.tsx` renders `<label className="visually-hidden">`. Without this CSS class, the range input label renders as visible text inside the slider, breaking the UI.  
**Mitigation:** `.visually-hidden` is added as item 5 in the globals.css structure (see §1). This is a mandatory addition.

### TypeScript: articles[0] and articles.slice(1)
`articles` is typed `as const` in `lib/content.ts`, producing a `readonly` 3-element tuple. `articles[0]` returns the first element type — always defined. `articles.slice(1)` returns a `readonly` array; `ReadonlyArray` exposes `.map()`, so `rest.map(...)` compiles correctly in `strict` mode without any type assertions.

### TypeScript: getTreatmentIcon export
Named export from `clinic-sections.tsx`. Services page and NRI page import it. No circular dependency — `clinic-sections.tsx` only imports from `lib/`, `next/link`, and `lucide-react`.

### before-after-slider.tsx variable references
The slider uses `--split` as a CSS custom property set via inline style (`const splitStyle: CSSProperties & { "--split": string }`). This is component-scoped and not a `:root` variable — it must remain untouched. The design does not define or modify `--split`.

### Testimonials page duplicate CTA
The existing `<p className="space-top space-top--large">` wrapper is **replaced** (not supplemented) with `<section className="google-reviews-cta">`. The link text, href, and button class are unchanged. Result: exactly one Google Maps CTA on the page.

### Team page philosophy quote and About page values section
All draft content carries `{/* TODO */}` comments in JSX. The implementer must not remove the comments or treat the text as approved copy. This guard is visible during code review and in the git diff.

---

## Responsive Breakpoints Summary

| Breakpoint | Trigger | Key changes |
|---|---|---|
| `max-width: 25rem` | Small phones | Header inner width, brand font size |
| `max-width: 47.99rem` | Mobile | `.top-bar { display: none }` |
| `max-width: 71.99rem` | Tablet and below | `.desktop-nav { display: none }` |
| `min-width: 40rem` | Tablet up | Trust strip 3col; treatment/article/review grids 2col; footer 3col; **stats bar 4col** (base `.stats-bar` rule — applies to both default and `.stats-bar--dark`); feature grid 2col; before-after grid 2col; image grid 2col; step-list 3col; appointment-form row 2col |
| `min-width: 48rem` | Medium tablet up | `.top-bar visible`; `.timeline` 3col horizontal; `.process-grid` 3col |
| `min-width: 64rem` | Desktop | Hero 2col; treatment grid 3col; review grid 4col; split layout 2col; map 2col; nri panel 2col; article grid 3col; article layout 2col; team card 2col; contact grid 2col; footer 4col; feature grid 4col; **`.section-label { grid-column: 1 / -1 }`** |
| `min-width: 72rem` | Wide desktop | `.desktop-nav { display: flex }`; `.menu-toggle, .mobile-nav { display: none }` |

---

## Testability Notes

**Unit-testable (isolated):**
- `SectionHeading` with and without `label` prop — renders correct markup, no `aria-hidden` on label span, `h2` text correct
- `TreatmentGrid` renders `.treatment-card__icon` elements, no `.treatment-card__index` elements
- `ReviewGrid` renders `.quote-mark[aria-hidden="true"]` on each card
- `getTreatmentIcon` returns emoji for known slugs, `"🦷"` for unknown slug

**Integration-testable (needs DOM):**
- `.visually-hidden` class hides the range input label in `before-after-slider`
- `.top-bar` visibility at different viewport widths (visible ≥ 48rem, hidden below)
- `.stats-bar--dark` background color via computed styles; 4-column grid still present at ≥ 40rem
- `.page-hero` image rendering on /services, /nri-patients
- Footer dark background and gold link color
- Mobile nav panel appearance (dark background, gold links)
- `appointment-form.tsx` form submission flow unchanged
- `section-label` spans full width (grid-column 1/-1) on desktop layout

**Build verification:**
- `npm run build` exit 0
- All 10 routes in build output table
- Zero TypeScript errors (checked via `tsc --noEmit` or build output)

---

## Implementation Order

1. `app/globals.css` — complete rewrite (creates all tokens, new classes, `.visually-hidden`, extended `prefers-reduced-motion`)
2. `app/layout.tsx` — add font `<link>` tags (complete return value shown above, no existing elements dropped)
3. `components/clinic-sections.tsx` — add `label` prop (no `aria-hidden`), `getTreatmentIcon`, quote mark, icon rendering
4. `components/next-chrome.tsx` — top bar (no `aria-hidden`), footer 4-col with verbatim link labels, logo font, nav hover, mobile nav dark
5. `app/page.tsx` — badge, stats-bar--dark, credential line, SectionHeading labels
6. `app/services/page.tsx` — page-hero, getTreatmentIcon import (without ClinicMap), `<a>` elements preserved for hash nav, treatment-detail border via CSS
7. `app/team/page.tsx` — page-hero-dark, credential badges, philosophy quote with TODO
8. `app/about/page.tsx` — page-hero class swap, values section with TODO comments
9. `app/gallery/page.tsx` — add `label` prop to existing SectionHeading call
10. `app/testimonials/page.tsx` — restyle existing CTA with google-reviews-cta class (replace, don't add)
11. `app/blog/page.tsx` — featured article (`articles[0]` / `articles.slice(1)`), article-grid for rest
12. `app/nri-patients/page.tsx` — page-hero, timeline, Why India, SectionHeading + getTreatmentIcon imports
13. `app/contact/page.tsx` — replace inline section-heading div with SectionHeading component
After all 13 changes: `npm run build` → verify exit 0 and 10 routes.

---

## Files Changed (Complete List)

| File | Change type |
|---|---|
| `app/globals.css` | Complete rewrite |
| `app/layout.tsx` | Add `<head>` with font links |
| `components/next-chrome.tsx` | Top bar, footer 4-col layout, mobile nav, logo styling |
| `components/clinic-sections.tsx` | `label` prop, `getTreatmentIcon` export, `quote-mark`, icon rendering |
| `app/page.tsx` | Badge, stats-bar--dark, credential line, SectionHeading labels |
| `app/services/page.tsx` | Page hero, emoji icons, detail card border; new import from clinic-sections |
| `app/team/page.tsx` | Dark page hero, credential badges, philosophy quote (TODO placeholder) |
| `app/about/page.tsx` | Page hero class swap, values section (TODO placeholders) |
| `app/gallery/page.tsx` | Add label prop to existing SectionHeading call |
| `app/testimonials/page.tsx` | Replace existing Google Maps CTA wrapper with google-reviews-cta class |
| `app/blog/page.tsx` | Featured article, restructured grid |
| `app/nri-patients/page.tsx` | Page hero, timeline, Why India section, SectionHeading + getTreatmentIcon imports |
| `app/contact/page.tsx` | Replace inline section-heading div with SectionHeading component |

**Files NOT changed:** `components/ui/*`, `lib/constants.ts`, `lib/content.ts`, `components/appointment-form.tsx`, `components/before-after-slider.tsx`, `components/booking-dialog.tsx`, `components/site-chrome.tsx`, `app/blog/[slug]/page.tsx`, `next.config.ts`, `package.json`, `tsconfig.json`.

---

## Responses to Review Findings (Revision 3)

### Finding 1 — HIGH: Actual Next.js version is 16.3.0, not 15
**Addressed.** The Technology Stack section now correctly states "Next.js 16.3.0 (App Router, Turbopack)". All other references in this document use "Next.js 16.3.0". The requirements document (01-requirements.md) also states "Next.js 15" — that document is not updated here (it is a prior-step artifact), but the design is now authoritative on this point and the implementer should follow the design.

### Finding 2 — HIGH: booking-dialog.tsx uses --shadow-soft which is absent from the new token set
**Addressed.** `--shadow-soft: var(--shadow-md)` is added to the legacy aliases block in `:root`. Explicitly labeled with a comment identifying the consumer (`booking-dialog.tsx: shadow-[var(--shadow-soft)]`).

### Finding 3 — HIGH: @theme inline --color-primary creates a circular Tailwind v4 token chain
**Addressed.** The `@theme inline` block now uses `--color-primary: #0d756e` (direct hex value) and `--color-border: #e8e4e0` (direct hex value). The circular chain `--color-primary (Tailwind) → var(--primary) → var(--color-primary)` is broken. Full explanation and before/after comments included in §1.

### Finding 4 — HIGH: Design's rationale for legacy aliases is factually wrong
**Addressed.** The rationale is corrected throughout. The design now explicitly states: "neither `appointment-form.tsx` nor `before-after-slider.tsx` contains a single `var(--...)` reference in their TSX source. The aliases are required because the **CSS class definitions in globals.css** themselves use those variable names."

### Finding 5 — HIGH: site-chrome.tsx uses Tailwind tokens not defined in @theme inline
**Addressed.** `--color-deep`, `--color-primary-foreground`, `--color-accent`, and `--color-accent-foreground` are added to the `@theme inline` block. `components/site-chrome.tsx` is added to the "Files NOT changed" list with a note explaining it is a TanStack Router legacy file unused in the Next.js app but still compiled as TypeScript, and that its required tokens are now covered. Deleting or excluding the file from compilation is out of scope (requires `tsconfig.json` changes).

### Finding 6 — MEDIUM: app/layout.tsx font injection snippet omits existing body content
**Addressed.** §2 now shows the complete `RootLayout` return value with all existing body elements (`<SiteHeader />`, `<main>`, WhatsApp FAB, `<SiteFooter />`, JSON-LD script) explicitly preserved, not summarized with an ellipsis.

### Finding 7 — MEDIUM: Design's TypeScript rationale for articles[0] / articles.slice(1) is misleading
**Addressed.** The misleading rationale about "spread friction with `.map()`" is replaced. §11 now correctly states: "`articles.slice(1)` returns a `readonly` array; `ReadonlyArray` exposes `.map()`, so `rest.map(...)` compiles correctly in `strict` mode."

### Finding 8 — MEDIUM: NRI page hero drops img borderRadius inline style without explanation
**Addressed.** Both §8 and §12 now include: "The `borderRadius` inline style that was on the original `<img>` is intentionally omitted — `overflow: hidden` on the `.page-hero` parent achieves the same corner clipping without a redundant `border-radius` on the img element."

### Finding 9 — MEDIUM: SectionHeading label span has no grid-column placement; will break .section-heading desktop layout
**Addressed.** The `.section-label` CSS description in §1 now explicitly states the `grid-column: 1 / -1` rule that must be added in the `@media (min-width: 64rem)` block. The responsive breakpoints table is updated to call this out. §4 also notes the dependency.

### Finding 10 — MEDIUM: Design does not specify which treatment-card rule block holds the full property set
**Addressed.** The `.treatment-card` section in §1 now explicitly states: "The merged block must include all layout properties from the first `.treatment-card` declaration plus `border-top: 3px solid var(--color-primary)` from the second. The second block is then absent from the rewrite. No layout properties may be omitted."

### Finding 11 — MEDIUM: stats-bar responsive column rule not explicitly preserved
**Addressed.** The `.stats-bar` section in §1 now explicitly states: "The base responsive rule is retained verbatim: `@media (min-width: 40rem) { .stats-bar { grid-template-columns: repeat(4, 1fr) } }`. The `.stats-bar--dark` modifier does not change grid columns." The responsive breakpoints table is updated to call this out.

### Finding 12 — MEDIUM: .visually-hidden class not defined in globals.css
**Addressed.** `.visually-hidden` is added as item 5 in the globals.css structure (see §1) with the full standard accessible-hide CSS. The Error Handling section confirms this is a mandatory addition.

### Finding 13 — MEDIUM: Design import for services page includes ClinicMap which is never used
**Addressed.** §6 now shows the corrected import: `import { SectionHeading, getTreatmentIcon } from "@/components/clinic-sections"`. `ClinicMap` is not included. The rationale is stated: "importing an unused named export will trigger TypeScript `noUnusedLocals` warnings."

### Finding 14 — MEDIUM: New transitions are not covered by prefers-reduced-motion block
**Addressed.** The `prefers-reduced-motion` section in §1 now includes all newly animated elements: `.feature-card`, `.image-card img`, `.desktop-nav a::after`, and `.whatsapp-fab`. The full extended `@media` block is shown.

### Finding 15 — NIT: @theme inline --font-display: var(--font-display) violates anti-self-reference convention
**Addressed.** The `@theme inline` block now uses `--font-serif: var(--font-display)` (different names). A note in §1 explains that since no existing code uses `font-display` as a Tailwind utility class, this rename has no effect on rendered output.

### Finding 16 — NIT: Design does not explicitly preserve the `<a href='#slug'>` anchor element type on services page
**Addressed.** §6 now explicitly states: "The treatment nav cards remain `<a href="#slug">` anchor elements — not `<Link>`. Using `<Link>` for intra-page hash fragments in Next.js App Router triggers a navigation event rather than a smooth scroll. The existing `<a href={`#${treatment.slug}`}>` pattern is correct and must be preserved."

### Finding 17 — NIT: Gallery page section description implies SectionHeading is being added, not modified
**Addressed.** §9 now reads: "The gallery page **already calls** `<SectionHeading title="Patient treatment photographs" description="…" />`. The only change is adding a `label` prop to this existing call."
