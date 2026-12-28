import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found. Return to Eternal Smiles Dental Clinic.",
};

const F = { fontFamily: "var(--font-body)" } as const;

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-inner">
        <span className="not-found-code" style={F}>404</span>
        <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em" }}>
          Page not found
        </h1>
        <p style={{ ...F, color: "var(--color-text-body)", maxWidth: "30rem", textAlign: "center", lineHeight: 1.75 }}>
          The page you are looking for doesn&apos;t exist or may have been moved.
          Try one of the links below to find what you need.
        </p>

        <div className="not-found-links">
          <Link href="/" className="button button--primary">
            Back to home
          </Link>
          <Link href="/services" className="button button--secondary" style={F}>
            Treatments <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/contact#book" className="button button--secondary" style={F}>
            <CalendarCheck size={15} aria-hidden="true" /> Book a slot
          </Link>
        </div>

        <div className="not-found-quick">
          <span style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Quick links:</span>
          {[
            { href: "/about", label: "About" },
            { href: "/team", label: "Our team" },
            { href: "/gallery", label: "Gallery" },
            { href: "/testimonials", label: "Testimonials" },
            { href: "/blog", label: "Dental guides" },
            { href: "/nri-patients", label: "NRI care" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="text-link" style={{ ...F, fontSize: "0.9rem" }}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="not-found-contact">
          <p style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.88rem", marginBottom: "0.5rem" }}>
            Need help? Call the clinic directly:
          </p>
          <a href={CLINIC.phoneHref} className="button button--primary button--compact">
            <Phone size={15} aria-hidden="true" /> {CLINIC.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
