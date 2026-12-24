import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dentistImage from "@/assets/dentist-portrait.jpg";

export const metadata: Metadata = {
  title: "About the Clinic",
  description:
    "Learn about Eternal Smiles Dental Clinic & Implant Center, a women-owned dental practice in Maninagar, Ahmedabad.",
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <header className="page-intro">
        <h1>Dental care with clear conversations and thoughtful planning</h1>
        <p className="page-intro__description">
          Eternal Smiles Dental Clinic &amp; Implant Center is a women-owned
          practice in Rambagh, Maninagar, Ahmedabad, led by Dr. Aishwarya.
          Patients can discuss concerns, understand available treatment options
          and ask questions before making a decision.
        </p>
      </header>

      <div className="about-hero-image">
        <img
          src="/images/clinic-interior.jpg"
          alt="Eternal Smiles Dental Clinic interior in Maninagar, Ahmedabad"
          width={1200}
          height={525}
        />
      </div>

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
          <h2 id="clinic-story-heading">Care that starts with listening</h2>
          <p>
            Whether you are visiting for a check-up, tooth pain or a treatment
            consultation, the team aims to explain what an examination shows
            and what choices are available. Care is planned around your dental
            health, questions and preferences.
          </p>
          <p>
            The clinic welcomes patients from Maninagar and nearby Ahmedabad
            neighbourhoods, as well as people visiting from elsewhere.
          </p>
          <Link className="button button--primary" href="/team">
            Meet the team
          </Link>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Everyday and restorative dentistry</h2>
          <p className="section-heading__description">
            The clinic offers general dental care, restorative treatments and
            consultations for dental implants. Your dentist can explain which
            options fit your own situation.
          </p>
        </div>
        <div className="nri-panel">
          <div>
            <h3>Location and access</h3>
            <p>
              Find us opposite Sardar Patel Hospital, near Jagabhai Park in
              Rambagh, Maninagar. Call ahead to ask about appointment
              availability.
            </p>
          </div>
          <div>
            <h3>Welcoming care</h3>
            <p>
              The practice identifies as women-owned and LGBTQ+ friendly. You
              can contact the clinic if you have questions before visiting.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
