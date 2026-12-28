import type { Metadata } from "next";
import { ReviewGrid, SectionHeading } from "@/components/clinic-sections";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Patient Feedback",
  description:
    "Read patient feedback about Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad.",
};

export default function TestimonialsPage() {
  return (
    <div className="page-shell">
      <header className="page-intro">
        <h1>What patients have shared</h1>
        <p className="page-intro__description">
          These patient comments are the feedback currently included in the
          clinic website. Visit the clinic&apos;s Google Maps profile for current
          reviews and details.
        </p>
      </header>
      <SectionHeading
        title="Care is personal; experiences can differ"
        description="A review is one person's experience and does not predict an individual treatment outcome."
      />
      <ReviewGrid />
      <p className="space-top space-top--large">
        <a className="button button--primary" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
          Open Google Maps reviews
        </a>
      </p>
    </div>
  );
}
