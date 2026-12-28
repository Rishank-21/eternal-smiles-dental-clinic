import type { Metadata } from "next";
import Link from "next/link";
import { treatments } from "@/lib/content";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Dental Treatments in Maninagar",
  description:
    "Explore dental implants, root canal treatment, crowns and bridges, tooth-coloured fillings, teeth cleaning and cosmetic dentistry in Maninagar, Ahmedabad.",
  keywords: [
    "dental treatments Maninagar",
    "dentist Maninagar Ahmedabad",
    "dental implants Ahmedabad",
    "root canal Maninagar",
    "dental crowns Ahmedabad",
  ],
};

const treatmentImages: Record<string, { src: string; alt: string }> = {
  "dental-implants": {
    src: "/images/implant-procedure.jpg",
    alt: "Dental implant procedure",
  },
  "root-canal-treatment": {
    src: "/images/consultation.jpg",
    alt: "Root canal consultation",
  },
  "crowns-and-bridges": {
    src: "/images/before-after-2.jpg",
    alt: "Crown and bridge result",
  },
  "tooth-coloured-fillings": {
    src: "/images/patient-smile.jpg",
    alt: "Patient after tooth-coloured filling",
  },
  "teeth-cleaning-and-gum-care": {
    src: "/images/before-after-1.jpg",
    alt: "Teeth cleaning result",
  },
  "cosmetic-dentistry": {
    src: "/images/consultation.jpg",
    alt: "Cosmetic dentistry consultation",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Full-bleed hero — outside page-shell, no top gap */}
      <div className="services-hero">
        <div className="section-shell">
          <span className="section-label" style={{ color: "rgb(255 255 255 / 0.55)" }}>
            Eternal Smiles Dental Clinic
          </span>
          <h1 style={{ fontFamily: "var(--font-body)", fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem" }}>
            Our treatments
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "rgb(255 255 255 / 0.72)", maxWidth: "38rem", marginBottom: "1.75rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Every treatment starts with an honest conversation and a thorough examination. Your dentist will explain all options before any decision is made.
          </p>
          <Link className="button button--primary" href="/contact#book">
            Book a consultation
          </Link>
        </div>
      </div>

      <div className="page-shell">
        {/* Treatment cards with images */}
        <nav className="treatment-grid" aria-label="Treatment topics" style={{ marginTop: "2.5rem" }}>
          {treatments.map((treatment) => {
            const img = treatmentImages[treatment.slug];
            return (
              <a className="treatment-card treatment-card--image" href={`#${treatment.slug}`} key={treatment.slug}>
                {img && (
                  <div className="treatment-card__img">
                    <img src={img.src} alt={img.alt} width={400} height={220} />
                  </div>
                )}
                <div className="treatment-card__body">
                  <h2 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "1.1rem" }}>
                    {treatment.title}
                  </h2>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.92rem" }}>{treatment.short}</p>
                  <span className="text-link" style={{ fontFamily: "var(--font-body)" }}>Read details</span>
                </div>
              </a>
            );
          })}
        </nav>

        {/* Detail section */}
        <section className="section-block detail-list" aria-label="Treatment details">
          {treatments.map((treatment) => (
            <article className="treatment-detail" id={treatment.slug} key={treatment.slug}>
              <h2 style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>{treatment.title}</h2>
              <p style={{ fontFamily: "var(--font-body)" }}>{treatment.detail}</p>
              <div className="treatment-detail__columns">
                <div>
                  <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>What to expect</h3>
                  <p style={{ fontFamily: "var(--font-body)" }}>{treatment.whatToExpect}</p>
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>Aftercare</h3>
                  <p style={{ fontFamily: "var(--font-body)" }}>{treatment.aftercare}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="nri-panel">
          <div>
            <h2 style={{ fontFamily: "var(--font-body)", fontWeight: 400 }}>Have questions about a specific treatment?</h2>
            <p style={{ fontFamily: "var(--font-body)" }}>
              Call the clinic to ask about a consultation in Maninagar. A dentist can discuss your options after assessing your teeth and gums.
            </p>
            <Link className="button button--primary" href="/contact">
              Request an appointment
            </Link>
          </div>
          <a className="text-link" href={CLINIC.phoneHref} style={{ fontFamily: "var(--font-body)" }}>
            Call {CLINIC.phone}
          </a>
        </section>
      </div>
    </>
  );
}
