import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Eternal Smiles Dental Clinic & Implant Center, Maninagar, Ahmedabad.",
};

const F = { fontFamily: "var(--font-body)" } as const;

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="services-hero">
        <div className="section-shell">
          <h1 style={{ ...F, fontWeight: 400, color: "#fff", letterSpacing: "-0.02em" }}>
            Privacy Policy
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", marginTop: "0.75rem", fontSize: "1rem" }}>
            Last updated: December 2026
          </p>
        </div>
      </div>

      <div className="page-shell">
        <div className="legal-body">

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Who we are</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              This website is operated by <strong>Eternal Smiles Dental Clinic &amp; Implant Center</strong>,
              located at {CLINIC.address}. We are committed to protecting your personal information
              and your right to privacy.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Information we collect</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              When you use our appointment booking form, we collect:
            </p>
            <ul style={{ ...F, color: "var(--color-text-body)", lineHeight: 1.8 }}>
              <li>Your full name</li>
              <li>Your phone number</li>
              <li>Your preferred treatment</li>
              <li>Your preferred appointment date and time</li>
            </ul>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              This information is used solely to prepare a WhatsApp message that you review and
              send yourself. We do not store form submissions on any server.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>How we use your information</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              Information shared through WhatsApp is used to:
            </p>
            <ul style={{ ...F, color: "var(--color-text-body)", lineHeight: 1.8 }}>
              <li>Confirm and schedule dental appointments</li>
              <li>Respond to treatment enquiries</li>
              <li>Coordinate care for NRI patients planning a visit</li>
            </ul>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              We do not sell, trade, or share your personal information with third parties
              for marketing purposes.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Cookies and analytics</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              This website may use anonymous analytics cookies to understand how visitors
              navigate the site. These cookies do not collect personally identifiable information.
              You can disable cookies in your browser settings at any time.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Third-party services</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              This website uses Google Maps to display clinic location. Google&apos;s own privacy
              policy governs data collected through that service. WhatsApp is used for appointment
              communication and is governed by Meta&apos;s privacy policy.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Medical information</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              Any dental or medical information you share with the clinic — whether in person,
              by phone, or via WhatsApp — is treated as confidential and is used only to
              provide dental care. We do not share patient health information with third
              parties without your explicit consent, except where required by law.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Your rights</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              You have the right to request access to, correction of, or deletion of your
              personal information held by the clinic. To exercise these rights, please
              contact us directly.
            </p>
          </section>

          <section>
            <h2 style={{ ...F, fontWeight: 500 }}>Contact us</h2>
            <p style={{ ...F, color: "var(--color-text-body)" }}>
              If you have questions about this privacy policy, please contact us:
            </p>
            <ul style={{ ...F, color: "var(--color-text-body)", lineHeight: 1.8 }}>
              <li>Phone: <a href={CLINIC.phoneHref} style={{ color: "var(--color-primary)" }}>{CLINIC.phone}</a></li>
              <li>Address: {CLINIC.address}</li>
            </ul>
          </section>

          <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--color-border)" }}>
            <Link href="/" className="text-link" style={F}>← Back to home</Link>
          </div>

        </div>
      </div>
    </>
  );
}
