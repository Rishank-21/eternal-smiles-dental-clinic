import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Dental Care for NRI Patients",
  description:
    "Planning dental treatment during a visit to Ahmedabad? Discuss implants, crowns and restorative care with Eternal Smiles in Maninagar.",
  keywords: [
    "NRI dental treatment Ahmedabad",
    "dental tourism Ahmedabad",
    "dental implants Ahmedabad",
    "full mouth dental treatment Ahmedabad",
    "dentist for NRI patients India",
  ],
};

const F = { fontFamily: "var(--font-body)" } as const;

const travelMessage =
  "Hello Eternal Smiles, I am planning a visit to Ahmedabad and would like to discuss dental treatment options.";

export default function NriPatientsPage() {
  return (
    <>
      {/* Full-bleed hero with consultation image */}
      <div className="nri-hero">
        <img
          src="/images/consultation.jpg"
          alt="Doctor showing digital smile design to patient at Eternal Smiles"
          width={1400}
          height={600}
        />
        <div className="nri-hero__overlay">
          <div className="section-shell">
            <span className="section-label" style={{ color: "rgb(255 255 255 / 0.65)" }}>
              For NRI Patients
            </span>
            <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem", maxWidth: "16ch" }}>
              Plan your dental care around your visit
            </h1>
            <p style={{ ...F, color: "rgb(255 255 255 / 0.8)", maxWidth: "36rem", marginBottom: "1.75rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
              Flying into Ahmedabad? Share your travel dates and treatment goals — we&apos;ll coordinate everything before you arrive.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                className="button button--primary"
                href={`${CLINIC.whatsappHref}?text=${encodeURIComponent(travelMessage)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" size={17} />
                WhatsApp us
              </a>
              <a className="button button--ghost" href={CLINIC.phoneHref}>
                <Phone aria-hidden="true" size={17} />
                Call the clinic
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="page-shell">

        {/* Why India + cost callout */}
        <section style={{ marginTop: "3rem" }}>
          <div className="nri-why-grid">
            <div className="nri-why-card nri-why-card--highlight">
              <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.75rem" }} aria-hidden="true">💰</span>
              <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.5rem" }}>Significant cost savings</h3>
              <p style={{ ...F, color: "rgb(255 255 255 / 0.8)", fontSize: "0.95rem" }}>
                Dental treatment in India can cost 60–80% less than the UK, US, or Australia — with the same premium materials and expertise.
              </p>
            </div>
            <div className="nri-why-card">
              <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.75rem" }} aria-hidden="true">🏥</span>
              <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.5rem" }}>Premium clinic standards</h3>
              <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.95rem" }}>
                Modern equipment, sterilisation protocols, and internationally trained dentists — everything you&apos;d expect from a top clinic abroad.
              </p>
            </div>
            <div className="nri-why-card">
              <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.75rem" }} aria-hidden="true">📱</span>
              <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.5rem" }}>Pre-travel coordination</h3>
              <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.95rem" }}>
                Share X-rays and records via WhatsApp before you fly. We review and plan so your first in-person visit is productive.
              </p>
            </div>
            <div className="nri-why-card">
              <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.75rem" }} aria-hidden="true">🦷</span>
              <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.5rem" }}>Complete treatment records</h3>
              <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.95rem" }}>
                We provide full digital records, X-rays, and treatment notes for your home dentist to continue care after you return.
              </p>
            </div>
          </div>
        </section>

        {/* Popular treatments */}
        <section style={{ marginTop: "3.5rem" }}>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "1.5rem" }}>Popular treatments for NRI patients</h2>
          <div className="nri-treatment-grid">

            <div className="nri-treatment-card">
              <div className="nri-treatment-card__img">
                <img src="/images/implant-procedure.jpg" alt="Dental implants" width={500} height={300} />
              </div>
              <div className="nri-treatment-card__body">
                <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.4rem" }}>Dental Implants</h3>
                <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.92rem", marginBottom: "0.75rem" }}>
                  Replace missing teeth permanently. Plan placement and crown stages around your visit schedule.
                </p>
                <Link className="text-link" href="/services#dental-implants" style={F}>
                  View treatment details <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </div>

            <div className="nri-treatment-card">
              <div className="nri-treatment-card__img">
                <img src="/images/before-after-2.jpg" alt="Smile makeover" width={500} height={300} />
              </div>
              <div className="nri-treatment-card__body">
                <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.4rem" }}>Smile Makeover</h3>
                <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.92rem", marginBottom: "0.75rem" }}>
                  Veneers, whitening, and bonding combined into one transformation — planned and completed during your stay.
                </p>
                <Link className="text-link" href="/services#cosmetic-dentistry" style={F}>
                  View treatment details <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </div>

            <div className="nri-treatment-card">
              <div className="nri-treatment-card__img">
                <img src="/images/consultation.jpg" alt="Full mouth rehabilitation" width={500} height={300} />
              </div>
              <div className="nri-treatment-card__body">
                <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.4rem" }}>Full Mouth Rehabilitation</h3>
                <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.92rem", marginBottom: "0.75rem" }}>
                  Address multiple concerns in one coordinated plan. Requires a detailed assessment and staged appointments.
                </p>
                <Link className="text-link" href="/contact" style={F}>
                  Request an assessment <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* How it works */}
        <section style={{ marginTop: "3.5rem" }}>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "1.5rem" }}>How it works</h2>
          <div className="timeline">
            <div className="timeline__item">
              <h3 style={{ ...F, fontWeight: 600 }}>Share your goals</h3>
              <p style={F}>Send us your travel dates, dental concerns, and any recent X-rays via WhatsApp. We&apos;ll review and respond within 24 hours.</p>
            </div>
            <div className="timeline__item">
              <h3 style={{ ...F, fontWeight: 600 }}>In-person examination</h3>
              <p style={F}>Your dentist will examine your mouth, explain all findings, and present a clear treatment plan with timelines and costs.</p>
            </div>
            <div className="timeline__item">
              <h3 style={{ ...F, fontWeight: 600 }}>Treatment &amp; follow-up</h3>
              <p style={F}>We complete treatment within your stay where possible and provide full records so your home dentist can continue your care.</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ marginTop: "3.5rem" }}>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "1.25rem" }}>Frequently asked questions</h2>
          <div className="faq-list">
            <details>
              <summary style={F}>Can I get a treatment plan before I travel?</summary>
              <p style={F}>
                We can discuss your concerns and goals via WhatsApp before your trip. A confirmed plan requires an in-person examination. Share any recent X-rays or records with us beforehand to make the first visit more efficient.
              </p>
            </details>
            <details>
              <summary style={F}>How many visits does a dental implant take?</summary>
              <p style={F}>
                Implant treatment typically involves at least two stages — placement and the final crown — with a healing period in between. The total visits depend on your case. We can plan stages around multiple trips if needed.
              </p>
            </details>
            <details>
              <summary style={F}>What if I need follow-up care after I return home?</summary>
              <p style={F}>
                We provide complete digital records, treatment notes, and X-rays for your home dentist. For most procedures, local follow-up is straightforward with the right documentation.
              </p>
            </details>
            <details>
              <summary style={F}>Is dental treatment in Ahmedabad significantly cheaper?</summary>
              <p style={F}>
                Yes — typically 60–80% less than the UK, US, Canada, or Australia for the same quality of materials and care. We&apos;ll give you a written cost estimate during your consultation.
              </p>
            </details>
            <details>
              <summary style={F}>Do you offer payment in foreign currency?</summary>
              <p style={F}>
                Contact the clinic directly to discuss payment options. We can advise on accepted methods at the time of your appointment.
              </p>
            </details>
          </div>
        </section>

        {/* CTA */}
        <section style={{ marginTop: "3rem", marginBottom: "1rem" }}>
          <div className="nri-panel">
            <div>
              <h2 style={{ ...F, fontWeight: 400 }}>Ready to plan your dental visit?</h2>
              <p style={F}>
                Message us on WhatsApp with your travel dates and treatment questions. We typically respond within a few hours.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
                <a
                  className="button button--primary"
                  href={`${CLINIC.whatsappHref}?text=${encodeURIComponent(travelMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden="true" size={17} />
                  WhatsApp us now
                </a>
                <a className="button button--secondary" href={CLINIC.phoneHref}>
                  <Phone aria-hidden="true" size={17} />
                  Call {CLINIC.phone}
                </a>
              </div>
            </div>
            <ul className="nri-panel__points">
              <li style={F}>Pre-travel WhatsApp consultation</li>
              <li style={F}>Comprehensive in-person examination</li>
              <li style={F}>Coordinated multi-treatment plans</li>
              <li style={F}>Full records for your home dentist</li>
            </ul>
          </div>
        </section>

      </div>
    </>
  );
}
