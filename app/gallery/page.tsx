import type { Metadata } from "next";
import { SectionHeading } from "@/components/clinic-sections";

export const metadata: Metadata = {
  title: "Patient Gallery",
  description:
    "View patient-approved dental treatment photographs from Eternal Smiles Dental Clinic in Maninagar, Ahmedabad.",
};

export default function GalleryPage() {
  return (
    <div className="page-shell">
      <header className="page-intro">
        <h1>Before-and-after treatment photographs</h1>
        <p className="page-intro__description">
          Patient images help show individual treatment journeys. Each case
          should be shared with the patient&apos;s permission and enough context
          to understand what treatment was performed.
        </p>
      </header>
      <section aria-label="Patient photo gallery">
        <SectionHeading
          title="Patient treatment photographs"
          description="Clinical images from Eternal Smiles Dental Clinic, Maninagar."
        />
        <div className="image-grid">
          <div className="image-card">
            <img src="/images/before-after-1.jpg" alt="Teeth whitening before and after result" width={600} height={450} />
            <span className="image-card__label">Teeth Whitening</span>
          </div>
          <div className="image-card">
            <img src="/images/before-after-2.jpg" alt="Smile transformation before and after" width={600} height={450} />
            <span className="image-card__label">Smile Transformation</span>
          </div>
          <div className="image-card">
            <img src="/images/patient-smile.jpg" alt="Happy patient at Eternal Smiles dental clinic" width={600} height={450} />
            <span className="image-card__label">Happy Patient</span>
          </div>
          <div className="image-card">
            <img src="/images/implant-procedure.jpg" alt="Dental implant procedure at Eternal Smiles" width={600} height={450} />
            <span className="image-card__label">Dental Implant Procedure</span>
          </div>
          <div className="image-card">
            <img src="/images/consultation.jpg" alt="Digital smile design consultation" width={600} height={450} />
            <span className="image-card__label">Digital Smile Design Consultation</span>
          </div>
        </div>
      </section>
    </div>
  );
}
