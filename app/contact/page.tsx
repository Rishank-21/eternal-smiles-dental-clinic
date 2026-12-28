import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { ClinicMap } from "@/components/clinic-sections";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment | Maninagar, Ahmedabad",
  description:
    "Contact Eternal Smiles Dental Clinic in Rambagh, Maninagar, Ahmedabad. Find the address, phone number, WhatsApp, opening hours, map and book a dental appointment.",
  keywords: [
    "Eternal Smiles Maninagar address",
    "dental clinic Maninagar Ahmedabad contact",
    "dentist near Jagabhai Park",
    "book dental appointment Ahmedabad",
    "dental slot booking Maninagar",
  ],
};

const F = { fontFamily: "var(--font-body)" } as const;

export default function ContactPage() {
  return (
    <>
      {/* Full-bleed hero */}
      <div className="services-hero">
        <div className="section-shell">
          <span className="section-label" style={{ color: "rgb(255 255 255 / 0.55)" }}>
            Eternal Smiles Dental Clinic
          </span>
          <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem" }}>
            Book a dental visit
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", maxWidth: "38rem", marginBottom: "1.75rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Call, WhatsApp, or fill the form below. We&apos;ll confirm your slot directly. Walk-ins welcome — a booked slot saves your wait.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <a className="button button--primary" href={CLINIC.phoneHref}>
              <Phone aria-hidden="true" size={17} />
              Call {CLINIC.phone}
            </a>
            <a className="button button--ghost" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={17} />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div className="page-shell">

        {/* Contact info cards */}
        <div className="contact-cards" style={{ marginTop: "2.5rem" }}>
          <div className="contact-card">
            <span className="contact-card__icon"><Phone size={20} /></span>
            <span className="contact-card__label" style={F}>Call the clinic</span>
            <a className="contact-card__value" href={CLINIC.phoneHref} style={F}>{CLINIC.phone}</a>
            <p className="contact-card__meta" style={F}>Fastest way to confirm a slot.</p>
          </div>

          <div className="contact-card">
            <span className="contact-card__icon"><MessageCircle size={20} /></span>
            <span className="contact-card__label" style={F}>WhatsApp</span>
            <a className="contact-card__value" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer" style={F}>Chat with us</a>
            <p className="contact-card__meta" style={F}>Send X-rays, photos or questions before your visit.</p>
          </div>

          <div className="contact-card">
            <span className="contact-card__icon"><MapPin size={20} /></span>
            <span className="contact-card__label" style={F}>Visit us</span>
            <p className="contact-card__value contact-card__value--text" style={F}>{CLINIC.address}</p>
            <a className="text-link" href={CLINIC.mapsHref} target="_blank" rel="noreferrer" style={F}>
              Directions <Navigation size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-card">
            <span className="contact-card__icon"><Clock3 size={20} /></span>
            <span className="contact-card__label" style={F}>Opening hours</span>
            <p className="contact-card__value contact-card__value--text" style={F}>Mon–Sat &nbsp;9 am – 9 pm</p>
            <p className="contact-card__meta" style={F}>Closed Sundays. Call ahead to confirm availability.</p>
          </div>
        </div>

        {/* Booking section */}
        <section className="contact-booking" id="book" aria-labelledby="booking-heading">
          <div className="contact-booking__aside">
            <h2 id="booking-heading" style={{ ...F, fontWeight: 400, marginBottom: "0.75rem" }}>
              Pick a date and time that suits you
            </h2>
            <p style={{ ...F, color: "var(--color-text-body)", fontSize: "1rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Fill the form and choose a slot. You&apos;ll get a ready-to-send WhatsApp message. Your appointment is confirmed once the clinic replies.
            </p>

            <ol className="booking-steps">
              <li>
                <span style={F}>1</span>
                <div>
                  <strong style={F}>Choose your treatment</strong>
                  <p style={F}>Tell us what you need, or pick a general check-up.</p>
                </div>
              </li>
              <li>
                <span style={F}>2</span>
                <div>
                  <strong style={F}>Select a date and time</strong>
                  <p style={F}>Morning, afternoon, or evening — Monday to Saturday.</p>
                </div>
              </li>
              <li>
                <span style={F}>3</span>
                <div>
                  <strong style={F}>Send on WhatsApp</strong>
                  <p style={F}>Review the message and tap send. That&apos;s it.</p>
                </div>
              </li>
            </ol>

            <div style={{ marginTop: "1.5rem", padding: "1rem 1.25rem", background: "var(--color-surface-soft)", borderRadius: "var(--radius-sm)", borderLeft: "3px solid var(--color-primary)" }}>
              <p style={{ ...F, fontSize: "0.9rem", color: "var(--color-text-body)", marginBottom: "0.5rem" }}>Prefer to talk directly?</p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a className="text-link" href={CLINIC.phoneHref} style={F}>
                  <Phone size={14} aria-hidden="true" /> {CLINIC.phone}
                </a>
                <a className="text-link" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer" style={F}>
                  <MessageCircle size={14} aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="contact-booking__form content-card">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <span style={{ display: "grid", placeItems: "center", width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "var(--color-primary)", color: "#fff", flexShrink: 0 }}>
                <CalendarCheck size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.1rem", fontSize: "1rem" }}>Appointment request</h3>
                <p style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.85rem", marginBottom: 0 }}>Takes less than a minute</p>
              </div>
            </div>
            <AppointmentForm inline />
          </div>
        </section>

        {/* Map */}
        <section style={{ marginTop: "3.5rem", marginBottom: "1rem" }}>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "0.4rem" }}>Find us in Maninagar</h2>
          <p style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1.25rem" }}>
            Opposite Sardar Patel Hospital, near Jagabhai Park, Rambagh, Ahmedabad 380008.
          </p>
          <ClinicMap />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.25rem" }}>
            <Link className="button button--secondary" href="/services" style={F}>
              Explore treatments <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button button--secondary" href="/nri-patients" style={F}>
              NRI patient care <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
