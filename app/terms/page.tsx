import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for the Eternal Smiles Dental Clinic website, Maninagar, Ahmedabad.",
};

const F = { fontFamily: "var(--font-body)" } as const;

export default function TermsPage() {
  return (
    <>
      <div className="services-hero">
        <div className="section-shell">
          <h1 style={{ ...F, fontWeight: 400, color: "#fff", letterSpacing: "-0.02em" }}>
            Terms of Use
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", marginTop: "0.75rem", fontSize: "1rem" }}>
            Last updated: December 2026
          </p>
        </div>
      </div>

      <div className="page-shell">
        <div className="legal-body">

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Acceptance of terms</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              By accessing or using this website, you agree to these terms of use. If you do not
              agree, please do not use this website.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Medical disclaimer</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              The information on this website is provided for general informational purposes only.
              It does not constitute medical or dental advice and is not a substitute for a
              professional dental examination. Always consult a qualified dentist before making
              any decisions about your dental health.
            </p>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              Treatment outcomes shown in photographs are individual results and do not guarantee
              similar outcomes for other patients.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Appointment bookings</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              Using the appointment form on this website creates a WhatsApp message for you to
              review and send. An appointment is not confirmed until the clinic responds
              directly to confirm your slot. We reserve the right to reschedule or decline
              appointments.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Intellectual property</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              All content on this website — including text, images, layout, and design — is the
              property of Eternal Smiles Dental Clinic or its licensors. You may not reproduce,
              distribute, or use any content without prior written permission.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>External links</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              This website contains links to external services including Google Maps and WhatsApp.
              We are not responsible for the content or privacy practices of those services.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Limitation of liability</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              Eternal Smiles Dental Clinic is not liable for any direct, indirect, or consequential
              damages arising from your use of this website or reliance on its content.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Changes to these terms</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              We may update these terms at any time. Continued use of the website after changes
              are posted constitutes acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Contact</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              For questions about these terms, contact us at{" "}
              <a href={CLINIC.phoneHref} style={{ color: "var(--color-primary)" }}>{CLINIC.phone}</a>{" "}
              or visit the clinic at {CLINIC.address}.
            </p>
          </section>

          <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--color-border)" }}>
            <Link href="/" className="text-link" style={F}>← Back to home</Link>
          </div>

        </div>
      </div>
    </>
  );
}
