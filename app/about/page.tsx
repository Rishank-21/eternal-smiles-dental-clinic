import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dentistImage from "@/assets/dentist-portrait.jpg";

export const metadata: Metadata = {
  title: "About the Clinic",
  description:
    "Learn about Eternal Smiles Dental Clinic & Implant Center, a women-owned dental practice in Maninagar, Ahmedabad.",
};

const F = { fontFamily: "var(--font-body)" } as const;

export default function AboutPage() {
  return (
    <>
      {/* Full-bleed hero — matches services page pattern */}
      <div className="services-hero">
        <div className="section-shell">
          <span className="section-label" style={{ color: "rgb(255 255 255 / 0.55)" }}>
            Eternal Smiles Dental Clinic
          </span>
          <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem" }}>
            About the clinic
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", maxWidth: "38rem", marginBottom: "1.75rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
            A women-owned dental practice in Rambagh, Maninagar, Ahmedabad — built on honest advice, modern care, and a clinic that feels welcoming from the first visit.
          </p>
          <Link className="button button--primary" href="/contact#book">
            Book an appointment
          </Link>
        </div>
      </div>

      <div className="page-shell">

        {/* Clinic interior photo */}
        <div className="about-hero-image" style={{ marginTop: "2.5rem" }}>
          <img
            src="/images/clinic-interior.jpg"
            alt="Luxury reception and waiting area at Eternal Smiles Dental Clinic, Maninagar"
            width={1200}
            height={525}
          />
        </div>

        {/* Doctor + story */}
        <section className="team-card" aria-labelledby="clinic-story-heading">
          <div className="portrait-frame">
            <Image
              src={dentistImage}
              alt="Dr. Aishwarya at Eternal Smiles Dental Clinic"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
          <div className="team-card__content">
            <span className="section-label">Our Story</span>
            <h2 id="clinic-story-heading" style={{ ...F, fontWeight: 400, marginBottom: "0.5rem" }}>
              Care that starts with listening
            </h2>
            <blockquote className="philosophy-quote">
              &ldquo;We built this practice on the belief that every patient deserves honest advice, modern care, and a clinic that feels welcoming from the first visit.&rdquo;
            </blockquote>
            <p style={F}>
              Whether you are visiting for a check-up, tooth pain, or a treatment consultation, our team takes time to explain what an examination shows and what choices are available. Care is planned around your dental health, timeline, and preferences.
            </p>
            <p style={F}>
              The clinic welcomes patients from Maninagar and surrounding Ahmedabad neighbourhoods, as well as NRI patients planning a visit to India.
            </p>
            <Link className="button button--primary" href="/team">
              Meet the team
            </Link>
          </div>
        </section>

        {/* Values */}
        <section className="section-block">
          <div className="section-heading">
            <span className="section-label">Our Values</span>
            <h2 style={{ ...F, fontWeight: 400 }}>What guides every treatment decision</h2>
            <p className="section-heading__description" style={F}>
              Three principles we return to for every patient, every appointment.
            </p>
          </div>
          <div className="process-grid">
            <div className="values-card">
              <span style={{ fontSize: "1.75rem" }} aria-hidden="true">🩺</span>
              <h3 style={{ ...F, fontWeight: 600 }}>Honest Diagnosis</h3>
              <p style={F}>We only recommend what your mouth genuinely needs. No upselling, no unnecessary procedures.</p>
            </div>
            <div className="values-card">
              <span style={{ fontSize: "1.75rem" }} aria-hidden="true">🧘</span>
              <h3 style={{ ...F, fontWeight: 600 }}>Patient Comfort</h3>
              <p style={F}>Anxiety is taken seriously here. Every step is explained, and you are always in control of the pace.</p>
            </div>
            <div className="values-card">
              <span style={{ fontSize: "1.75rem" }} aria-hidden="true">🔬</span>
              <h3 style={{ ...F, fontWeight: 600 }}>Precision &amp; Quality</h3>
              <p style={F}>Modern equipment, premium materials, and thorough follow-up ensure lasting results.</p>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="section-block">
          <div className="nri-panel">
            <div>
              <span className="section-label">Location &amp; Access</span>
              <h2 style={{ ...F, fontWeight: 400 }}>Easy to reach in central Maninagar</h2>
              <p style={F}>
                Find us opposite Sardar Patel Hospital, near Jagabhai Park in Rambagh, Maninagar — well connected by road and public transport across Ahmedabad.
              </p>
              <Link className="button button--primary" href="/contact">
                Get directions
              </Link>
            </div>
            <div>
              <h3 style={{ ...F, fontWeight: 600 }}>A welcoming practice</h3>
              <p style={F}>
                Eternal Smiles is a women-owned, LGBTQ+ friendly clinic. Contact us before your first visit if you have any questions.
              </p>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
