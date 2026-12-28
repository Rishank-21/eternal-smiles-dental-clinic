import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Patient Gallery",
  description:
    "View patient-approved dental treatment photographs from Eternal Smiles Dental Clinic in Maninagar, Ahmedabad.",
};

const F = { fontFamily: "var(--font-body)" } as const;

const gallery = [
  {
    src: "/images/before-after-1.jpg",
    label: "Teeth Whitening",
    category: "Before & After",
  },
  {
    src: "/images/before-after-2.jpg",
    label: "Smile Transformation",
    category: "Before & After",
  },
  {
    src: "/images/patient-smile.jpg",
    label: "Happy Patient",
    category: "Patient Experience",
  },
  {
    src: "/images/implant-procedure.jpg",
    label: "Dental Implant",
    category: "Clinical",
  },
  {
    src: "/images/consultation.jpg",
    label: "Digital Smile Design",
    category: "Consultation",
  },
  {
    src: "/images/clinic-interior.jpg",
    label: "Our Clinic",
    category: "Clinic",
  },
];

const beforeAfter = [
  {
    before: "/images/before-after-1.jpg",
    after: "/images/before-after-2.jpg",
    treatment: "Teeth Whitening & Veneers",
    description: "Complete smile transformation with professional whitening and porcelain veneers.",
  },
  {
    before: "/images/before-after-2.jpg",
    after: "/images/before-after-1.jpg",
    treatment: "Smile Makeover",
    description: "Full smile redesign combining composite bonding and whitening treatment.",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Full-bleed teal hero */}
      <div className="services-hero">
        <div className="section-shell">
          <span className="section-label" style={{ color: "rgb(255 255 255 / 0.55)" }}>
            Eternal Smiles Dental Clinic
          </span>
          <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem" }}>
            Patient gallery
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", maxWidth: "38rem", marginBottom: "1.75rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Real results from real patients. Every photograph shown here is from treatments performed at Eternal Smiles with patient consent.
          </p>
          <Link className="button button--primary" href="/contact#book">
            Book a consultation
          </Link>
        </div>
      </div>

      <div className="page-shell">

        {/* Before & After section */}
        <section style={{ marginTop: "2.5rem", marginBottom: "3rem" }}>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "0.4rem" }}>Before &amp; After</h2>
          <p style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1.75rem" }}>
            Clinical photography showing treatment outcomes at Eternal Smiles.
          </p>
          <div className="before-after-grid">
            {beforeAfter.map((item, i) => (
              <div key={i} className="before-after-showcase">
                <div className="before-after-showcase__images">
                  <div className="before-after-showcase__panel">
                    <img src={item.before} alt={`Before — ${item.treatment}`} width={600} height={400} />
                    <span className="before-after-showcase__label">Before</span>
                  </div>
                  <div className="before-after-showcase__panel">
                    <img src={item.after} alt={`After — ${item.treatment}`} width={600} height={400} />
                    <span className="before-after-showcase__label before-after-showcase__label--after">After</span>
                  </div>
                </div>
                <div className="before-after-showcase__caption">
                  <strong style={F}>{item.treatment}</strong>
                  <span style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.88rem" }}>{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Full gallery grid */}
        <section>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "0.4rem" }}>All photographs</h2>
          <p style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1.75rem" }}>
            Clinic, patient, and treatment photography from Eternal Smiles.
          </p>
          <div className="image-grid">
            {gallery.map((item, i) => (
              <div className="image-card" key={i}>
                <img src={item.src} alt={item.label} width={600} height={450} />
                <div className="image-card__label">
                  <span style={{ ...F, fontSize: "0.72rem", opacity: 0.75, display: "block", textTransform: "uppercase", letterSpacing: "0.07em" }}>
                    {item.category}
                  </span>
                  <span style={F}>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
