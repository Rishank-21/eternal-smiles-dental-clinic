import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dentistImage from "@/assets/dentist-portrait.jpg";

export const metadata: Metadata = {
  title: "Meet the Dental Team",
  description:
    "Meet Dr. Aishwarya at Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad.",
};

const F = { fontFamily: "var(--font-body)" } as const;

export default function TeamPage() {
  return (
    <>
      {/* Full-bleed teal hero */}
      <div className="services-hero">
        <div className="section-shell">
          <span className="section-label" style={{ color: "rgb(255 255 255 / 0.55)" }}>
            Eternal Smiles Dental Clinic
          </span>
          <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem" }}>
            Meet our team
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", maxWidth: "38rem", marginBottom: "1.75rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Led by Dr. Aishwarya, our women-owned practice is built on honest conversations, gentle care, and expertise you can trust.
          </p>
          <Link className="button button--primary" href="/contact#book">
            Book an appointment
          </Link>
        </div>
      </div>

      <div className="page-shell">
        <article className="team-card" style={{ marginTop: "2.5rem" }}>
          <div className="portrait-frame">
            <Image
              src={dentistImage}
              alt="Dr. Aishwarya at Eternal Smiles Dental Clinic"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
          <div className="team-card__content">
            <span className="section-label">Principal Dentist</span>
            <h2 style={{ ...F, fontWeight: 500, marginBottom: "0.25rem" }}>Dr. Aishwarya</h2>
            <p style={{ ...F, fontSize: "0.85rem", fontWeight: 600, color: "var(--color-primary)", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              BDS · 10+ Years Experience · 10,000+ Patients
            </p>

            <blockquote className="philosophy-quote">
              &ldquo;Good dentistry starts with listening. I never recommend a treatment I would not choose for myself.&rdquo;
            </blockquote>

            <div className="team-card__credentials">
              <span className="specialty-badge">Dental Implants</span>
              <span className="specialty-badge">Cosmetic Dentistry</span>
              <span className="specialty-badge">Root Canal</span>
              <span className="specialty-badge">Smile Design</span>
            </div>

            <p style={F}>
              Dr. Aishwarya leads the practice and cares for patients visiting for general dentistry, restorative treatment, and implant consultations. The team explains findings and choices in straightforward language — no pressure, no rushed decisions.
            </p>
            <p style={F}>
              The clinic welcomes patients from Maninagar and surrounding Ahmedabad neighbourhoods, as well as NRI patients planning treatment during their visit to India.
            </p>
            <Link className="button button--primary" href="/contact">
              Book an appointment
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
