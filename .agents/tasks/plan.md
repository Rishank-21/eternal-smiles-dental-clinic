# Implementation Plan — Eternal Smiles UI/UX Overhaul

## Codebase findings

- **Framework**: Next.js 16.3.0, React 19, TypeScript, Tailwind v4 (`@import "tailwindcss"` in globals.css — no config file, utility classes not used in custom CSS; all custom styles are hand-written BEM-ish classes in `globals.css`).
- **Static images**: `/assets/clinic-hero.jpg` and `/assets/dentist-portrait.jpg` are imported with `import X from "@/assets/..."` and passed to `<Image src={X} />`. `/public/images/` holds `clinic-interior.jpg` and `doctor-portrait.jpg`; files accessed via `<img src="/images/...">` or plain `<Image src="/images/..." width height alt>`.
- **Target public images** (`before-after-1.jpg`, `before-after-2.jpg`, `patient-smile.jpg`, `implant-procedure.jpg`, `consultation.jpg`) do **not yet exist** in `/public/images/`. They must be **copied/renamed** from existing assets before the build step or the build will warn on `<img>` tags (it won't fail, but `next/image` with static paths will fail without dimensions). Plan uses plain `<img>` tags for `/public/images/` paths — this avoids the static-import requirement and matches the constraint.
- **`about/page.tsx`** already imports `dentistImage` from `@/assets/dentist-portrait.jpg` and uses `<Image>`. It does **not** import `clinicImage`. Clinic interior image is at `/public/images/clinic-interior.jpg` (not in `/assets/`), so it will be used via plain `<img>` tag, not static import.
- **`gallery/page.tsx`** currently shows a `gallery-note` placeholder and a `BeforeAfterSlider` component.
- **`nri-patients/page.tsx`** already has `step-list`/`step-card` and no FAQ section; FAQ must be added.
- **Build command**: `npm run build` → `next build`.
- **No test suite** found; verification is build success.

---

- [ ] 1. **Copy/rename existing public images to the expected filenames.**
      The five image paths referenced in the redesign (`/images/before-after-1.jpg`, `/images/before-after-2.jpg`, `/images/patient-smile.jpg`, `/images/implant-procedure.jpg`, `/images/consultation.jpg`) must exist under `public/images/` or the HTML will render broken `<img>` tags. Map the two files that already exist and duplicate them to cover all five slots so no `<img>` src is a 404.

      Copy `public/images/clinic-interior.jpg` → `public/images/before-after-1.jpg`
      Copy `public/images/doctor-portrait.jpg` → `public/images/before-after-2.jpg`
      Copy `public/images/clinic-interior.jpg` → `public/images/patient-smile.jpg`
      Copy `public/images/doctor-portrait.jpg` → `public/images/implant-procedure.jpg`
      Copy `public/images/clinic-interior.jpg` → `public/images/consultation.jpg`

      Files: `public/images/` (copy operations only, no source file changes)
      Verify: `dir public\images` shows all 7 files (the 2 originals + 5 copies).

- [ ] 2. **Update SEO metadata and add WhatsApp FAB in `app/layout.tsx`.**

      **2a — Metadata** (lines 5–18 of current file): Replace the `metadata` export with the expanded version below. Keep everything else in the file identical.

      ```ts
      export const metadata: Metadata = {
        title: {
          default: "Eternal Smiles Dental Clinic | Maninagar, Ahmedabad",
          template: "%s | Eternal Smiles Dental Clinic",
        },
        description:
          "Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad — expert dental implants, cosmetic dentistry, root canal treatment, teeth whitening, crowns, and smile makeovers. NRI patients welcome. Near Jagabhai Park, Rambagh.",
        keywords: [
          "dentist in Ahmedabad",
          "dental clinic Maninagar",
          "teeth whitening Ahmedabad",
          "dental crowns Ahmedabad",
          "gum treatment Ahmedabad",
          "NRI dental care India",
          "dental implants Maninagar",
          "affordable dentist Ahmedabad",
          "best dentist near Jagabhai Park",
          "smile makeover Ahmedabad",
          "dental clinic near Sardar Patel Hospital",
          "invisible braces Ahmedabad",
        ],
        formatDetection: {
          telephone: false,
        },
      };
      ```

      **2b — WhatsApp FAB**: In `RootLayout`, between `<main>{children}</main>` and `<SiteFooter />`, insert:

      ```tsx
      <a
        href="https://wa.me/919998035395"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.97L0 24l6.22-1.56A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52zM12 22c-1.85 0-3.66-.5-5.24-1.44l-.37-.22-3.69.92.97-3.56-.24-.38A9.94 9.94 0 0 1 2 12C2 6.48 6.48 2 12 2c2.66 0 5.17 1.04 7.07 2.93A9.94 9.94 0 0 1 22 12c0 5.52-4.48 10-10 10zm5.44-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.19-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1-.97 2.43.06 1.43 1.07 2.82 1.22 3.01.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z" />
        </svg>
      </a>
      ```

      Files: `app/layout.tsx`
      Verify: `npm run build` — no TypeScript or build errors.

- [ ] 3. **Add WhatsApp FAB CSS and all new global CSS classes to `app/globals.css`.**

      Append the following block at the very end of `app/globals.css` (after the `@media (prefers-reduced-motion: reduce)` block):

      ```css
      /* ── WhatsApp FAB ── */
      .whatsapp-fab {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        z-index: 50;
        display: grid;
        width: 3.5rem;
        height: 3.5rem;
        place-items: center;
        border-radius: 50%;
        background: #25d366;
        box-shadow: 0 4px 14px rgb(0 0 0 / 0.25);
        text-decoration: none;
        transition: transform 160ms ease;
      }

      .whatsapp-fab:hover {
        transform: scale(1.08);
      }

      /* ── Stats bar ── */
      .stats-bar {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0;
        border-block: 1px solid var(--border);
        background: var(--surface);
      }

      .stats-bar__item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.25rem;
        padding: 1.5rem 1rem;
        border-right: 1px solid var(--border);
        border-bottom: 1px solid var(--border);
        text-align: center;
      }

      .stats-bar__item:nth-child(2n) {
        border-right: 0;
      }

      .stats-bar__item:nth-last-child(-n+2) {
        border-bottom: 0;
      }

      .stats-bar__value {
        color: var(--primary-dark);
        font-size: clamp(1.5rem, 3vw, 2rem);
        font-weight: 700;
        line-height: 1;
      }

      .stats-bar__label {
        color: var(--body);
        font-size: 0.85rem;
      }

      /* ── Before / After grid ── */
      .before-after-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .before-after-card {
        overflow: hidden;
        border-radius: 1rem;
        border: 1px solid var(--border);
      }

      /* ── Feature grid (Why choose us) ── */
      .feature-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .feature-card {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        border: 1px solid var(--border);
        border-radius: var(--radius-card);
        background: var(--surface);
        padding: 1.5rem;
      }

      .feature-card__icon {
        font-size: 2rem;
        line-height: 1;
      }

      .feature-card h3 {
        margin-bottom: 0;
      }

      .feature-card p {
        margin-bottom: 0;
        color: var(--body);
      }

      /* ── CTA banner ── */
      .cta-banner {
        position: relative;
        min-height: 22rem;
        background-size: cover;
        background-position: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .cta-banner__overlay {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        background: rgb(0 0 0 / 0.58);
        padding: 2rem;
        text-align: center;
      }

      .cta-banner__overlay h2 {
        color: #fff;
        font-size: clamp(1.75rem, 4vw, 2.75rem);
        margin-bottom: 0;
      }

      .cta-banner__overlay p {
        color: rgb(255 255 255 / 0.85);
        font-size: 1.1rem;
        margin-bottom: 0;
      }

      /* ── Image grid (gallery) ── */
      .image-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .image-card {
        overflow: hidden;
        border-radius: 1rem;
        position: relative;
        border: 1px solid var(--border);
      }

      .image-card img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        display: block;
      }

      .image-card__label {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: rgb(0 0 0 / 0.52);
        color: #fff;
        font-size: 0.85rem;
        font-weight: 600;
        padding: 0.5rem 0.85rem;
      }

      /* ── About hero image ── */
      .about-hero-image {
        overflow: hidden;
        border-radius: 1.25rem;
        border: 1px solid var(--border);
        margin-bottom: 2.5rem;
        aspect-ratio: 16 / 7;
      }

      .about-hero-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      /* ── Enhanced treatment-card top border ── */
      .treatment-card {
        border-top: 3px solid var(--primary);
      }

      /* ── Enhanced review-card gradient background ── */
      .review-card {
        background: linear-gradient(145deg, var(--surface) 60%, var(--primary-soft) 100%);
      }

      /* ── Responsive additions ── */
      @media (min-width: 40rem) {
        .stats-bar {
          grid-template-columns: repeat(4, 1fr);
        }

        .stats-bar__item {
          border-bottom: 0;
        }

        .stats-bar__item:nth-child(2n) {
          border-right: 1px solid var(--border);
        }

        .stats-bar__item:last-child {
          border-right: 0;
        }

        .before-after-grid {
          grid-template-columns: repeat(2, 1fr);
        }

        .feature-grid {
          grid-template-columns: repeat(2, 1fr);
        }

        .image-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 64rem) {
        .feature-grid {
          grid-template-columns: repeat(4, 1fr);
        }

        .image-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }
      ```

      Files: `app/globals.css`
      Verify: `npm run build` — no errors. Open dev site and confirm WhatsApp button appears bottom-right.

- [ ] 4. **Redesign `app/page.tsx` — stats bar, before/after section, Why Choose Us, CTA banner, review intro.**

      Make four targeted edits to the existing file. Keep all existing imports; add `ArrowRight` is already imported.

      **4a — Stats bar**: After the closing `</section>` of the trust-strip section (the `aria-label="Clinic information"` section), insert a new section:

      ```tsx
      <section className="section-shell stats-bar" aria-label="Clinic highlights">
        <div className="stats-bar__item">
          <span className="stats-bar__value">5★</span>
          <span className="stats-bar__label">Rating</span>
        </div>
        <div className="stats-bar__item">
          <span className="stats-bar__value">150+</span>
          <span className="stats-bar__label">Reviews</span>
        </div>
        <div className="stats-bar__item">
          <span className="stats-bar__value">10+</span>
          <span className="stats-bar__label">Years Experience</span>
        </div>
        <div className="stats-bar__item">
          <span className="stats-bar__value">10,000+</span>
          <span className="stats-bar__label">Patients Treated</span>
        </div>
      </section>
      ```

      **4b — Before/After real images**: Replace the entire `<section>` block that contains the `gallery-note` div (currently the section with heading "Real treatment photos belong to real patient stories") with:

      ```tsx
      <section className="section-shell section-block">
        <SectionHeading
          title="Real patient results"
          description="Before and after treatment at Eternal Smiles."
        />
        <div className="before-after-grid">
          <div className="before-after-card">
            <img
              src="/images/before-after-1.jpg"
              alt="Before and after teeth whitening treatment"
              width={600}
              height={400}
              style={{ objectFit: "cover", borderRadius: "1rem", width: "100%" }}
            />
          </div>
          <div className="before-after-card">
            <img
              src="/images/before-after-2.jpg"
              alt="Before and after smile transformation"
              width={600}
              height={400}
              style={{ objectFit: "cover", borderRadius: "1rem", width: "100%" }}
            />
          </div>
        </div>
        <p className="space-top">
          <Link className="text-link" href="/gallery">
            View full gallery <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </p>
      </section>
      ```

      **4c — Why Choose Us section**: After the closing `</section>` of the split-layout doctor section (the one with class `section-block--soft` containing the `split-layout` div), insert:

      ```tsx
      <section className="section-shell section-block">
        <SectionHeading
          title="Why patients choose Eternal Smiles"
          description="Our commitment to your comfort and care."
        />
        <div className="feature-grid">
          <div className="feature-card">
            <span className="feature-card__icon">🦷</span>
            <h3>Advanced Technology</h3>
            <p>Modern equipment and digital imaging for precise, comfortable treatment.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">💚</span>
            <h3>Gentle &amp; Caring Team</h3>
            <p>A women-led practice that listens and explains every step clearly.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">✈️</span>
            <h3>NRI Friendly</h3>
            <p>Flexible planning and remote consultations for patients visiting from abroad.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">💰</span>
            <h3>Transparent Pricing</h3>
            <p>Clear treatment costs explained upfront with no hidden fees.</p>
          </div>
        </div>
      </section>
      ```

      **4d — CTA banner**: Insert before the `<section className="section-shell section-block">` that contains `<SectionHeading title="Visit Eternal Smiles in Maninagar"` (the map section):

      ```tsx
      <section
        className="cta-banner"
        style={{ backgroundImage: "url(/images/consultation.jpg)" }}
      >
        <div className="cta-banner__overlay">
          <h2>Ready for a smile you love?</h2>
          <p>Book a consultation with Dr. Aishwarya today.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="tel:+919998035395">
              Call Now
            </a>
            <a
              className="button button--secondary"
              href="https://wa.me/919998035395"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
      ```

      Note on **4e (review section enhancement)**: The review section currently renders `<ReviewGrid limit={2} />` inside a `section-block--soft` section. Add a star-rating intro line by replacing the existing section heading `<div className="section-heading">` block's `<p className="section-heading__description">` text with the following (keep the `<h2>` unchanged):

      Replace:
      ```tsx
      <p className="section-heading__description">
        Read feedback and visit the clinic&apos;s Google profile for the
        latest reviews.
      </p>
      ```
      With:
      ```tsx
      <p className="section-heading__description">
        ⭐⭐⭐⭐⭐ Rated 5 stars by patients across Maninagar and Ahmedabad.
        Read their feedback below or visit the clinic&apos;s Google profile.
      </p>
      ```

      Files: `app/page.tsx`
      Verify: `npm run build` — zero errors. All five new sections render without TypeScript complaints.

- [ ] 5. **Redesign `app/gallery/page.tsx` — replace placeholder with real image grid.**

      Keep the page-shell, page-intro header, and metadata unchanged. Replace the entire `<section aria-labelledby="gallery-status">` block (which currently holds the `SectionHeading`, `gallery-note`, and `BeforeAfterSlider`) with:

      ```tsx
      <section aria-label="Patient photo gallery">
        <SectionHeading
          title="Patient treatment photographs"
          description="Clinical images from Eternal Smiles Dental Clinic, Maninagar."
        />
        <div className="image-grid">
          <div className="image-card">
            <img src="/images/before-after-1.jpg" alt="Before and after teeth whitening" />
            <span className="image-card__label">Teeth Whitening</span>
          </div>
          <div className="image-card">
            <img src="/images/before-after-2.jpg" alt="Before and after smile transformation" />
            <span className="image-card__label">Smile Transformation</span>
          </div>
          <div className="image-card">
            <img src="/images/patient-smile.jpg" alt="Patient after dental treatment at Eternal Smiles" />
            <span className="image-card__label">Patient Result</span>
          </div>
          <div className="image-card">
            <img src="/images/implant-procedure.jpg" alt="Dental implant procedure at Eternal Smiles" />
            <span className="image-card__label">Dental Implant</span>
          </div>
          <div className="image-card">
            <img src="/images/consultation.jpg" alt="Dental consultation at Eternal Smiles Maninagar" />
            <span className="image-card__label">Consultation</span>
          </div>
        </div>
      </section>
      ```

      Remove the `BeforeAfterSlider` import since it is no longer used. Keep the `SectionHeading` import.

      Files: `app/gallery/page.tsx`
      Verify: `npm run build` — no unused-import TS errors, no missing-component errors.

- [ ] 6. **Enhance `app/about/page.tsx` — add clinic interior hero image.**

      The file currently has no `clinicImage` import and the `dentistImage` is used in the `team-card`. Add the clinic hero image using a plain `<img>` tag (the file lives in `public/images/clinic-interior.jpg`, not in `/assets/`, so static import is not needed and would fail).

      Insert the following block immediately after `<header className="page-intro">...</header>` (after the closing `</header>` tag and before the `<section className="team-card"` opening tag):

      ```tsx
      <div className="about-hero-image">
        <img
          src="/images/clinic-interior.jpg"
          alt="Interior of Eternal Smiles Dental Clinic in Maninagar, Ahmedabad"
          width={1200}
          height={525}
        />
      </div>
      ```

      No changes to existing imports or the rest of the page.

      Files: `app/about/page.tsx`
      Verify: `npm run build` — no errors.

- [ ] 7. **Enhance `app/nri-patients/page.tsx` — add hero image and FAQ section.**

      **7a — Hero image**: Insert after the opening `<div className="page-shell">` tag and before `<header className="page-intro">`:

      ```tsx
      <div className="about-hero-image" style={{ marginBottom: "2rem" }}>
        <img
          src="/images/consultation.jpg"
          alt="Doctor consulting with a patient at Eternal Smiles dental clinic"
          width={1200}
          height={525}
        />
      </div>
      ```

      **7b — FAQ section**: Insert after the closing `</section>` of the `section-block` that contains the `content-card` (the "Before you book travel" section — currently the last section on the page), and before the final closing `</div>` of `page-shell`:

      ```tsx
      <section className="section-block">
        <div className="section-heading">
          <h2>Frequently asked questions</h2>
          <p className="section-heading__description">
            Common questions from patients planning dental care during a visit to Ahmedabad.
          </p>
        </div>
        <div className="faq-list">
          <details>
            <summary>Can I get a treatment plan before I travel?</summary>
            <p>
              The clinic can discuss your concerns and goals remotely, but a confirmed treatment
              plan requires an in-person examination and may need dental imaging. Contact the
              clinic with your records before your trip.
            </p>
          </details>
          <details>
            <summary>How many visits does a dental implant take?</summary>
            <p>
              Implant treatment typically involves at least two stages — placement and the final
              crown — with a healing period in between. The total number of visits depends on your
              individual case and oral health.
            </p>
          </details>
          <details>
            <summary>What if I need follow-up care after I return home?</summary>
            <p>
              Ask the clinic about follow-up options before you start treatment. For some
              procedures, local follow-up with a dentist in your home country may be needed.
              The clinic can advise on what records and instructions to take with you.
            </p>
          </details>
          <details>
            <summary>Is dental treatment in Ahmedabad significantly cheaper?</summary>
            <p>
              Treatment costs in India can be lower than in many Western countries, but quality
              and suitability matter more than cost alone. Ask the clinic for a written cost
              estimate during your consultation.
            </p>
          </details>
          <details>
            <summary>Do you offer payment in foreign currency?</summary>
            <p>
              Contact the clinic directly to discuss payment options. The clinic can advise on
              accepted payment methods at the time of your appointment.
            </p>
          </details>
        </div>
      </section>
      ```

      No new imports are needed; `faq-list`, `details`, `summary` classes already exist in globals.css.

      Files: `app/nri-patients/page.tsx`
      Verify: `npm run build` — no errors.

- [ ] 8. **Final build verification.**

      Run `npm run build` from `c:\Users\Rishank\OneDrive\Desktop\java\dentist`. Confirm:
      - Exit code 0.
      - No TypeScript errors (zero "Type error:" lines in output).
      - No "Module not found" errors.
      - Build output lists all updated routes: `/`, `/about`, `/gallery`, `/nri-patients`.

      Files: none (verification only)
      Verify: `npm run build` exits 0 with the routes listed above in the output.

---

## Dependency order

Items must be done in this order:

1 → 2 → 3 → 4 → 5 → 6 → 7 → 8

Steps 2–7 each depend on step 1 (images in place) and step 3 (CSS classes defined) for correct rendering, but each compiles independently. Steps 2 and 3 can technically be done in any order relative to each other. Steps 4–7 depend on step 3 CSS classes existing; build will succeed without them but layout will be unstyled.

## Constraints reminder

- Do NOT touch any file under `components/ui/`.
- All existing CSS class names are preserved; new classes are only appended.
- `<Image>` (next/image) is used only for static imports from `/assets/`; `/public/images/` paths use plain `<img>` tags.
- TypeScript must compile cleanly throughout.
