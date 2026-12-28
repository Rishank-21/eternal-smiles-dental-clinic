import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { reviews, treatments } from "@/lib/content";

export function getTreatmentIcon(slug: string): string {
  const icons: Record<string, string> = {
    "dental-implants": "🦷",
    "root-canal-treatment": "🔬",
    "crowns-and-bridges": "👑",
    "tooth-coloured-fillings": "✨",
    "teeth-cleaning-and-gum-care": "🪥",
    "cosmetic-dentistry": "💎",
  };
  return icons[slug] ?? "🦷";
}

export function SectionHeading({
  title,
  description,
  label,
  plain,
}: {
  title: string;
  description?: string;
  label?: string;
  plain?: boolean;
}) {
  return (
    <div className="section-heading">
      {label && <span className="section-label">{label}</span>}
      <h2 style={plain ? { fontFamily: "var(--font-body)", fontWeight: 400, letterSpacing: "-0.01em", color: "var(--color-text-body)" } : undefined}>
        {title}
      </h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}

export function TreatmentGrid({ limit }: { limit?: number }) {
  const visibleTreatments = limit ? treatments.slice(0, limit) : treatments;

  return (
    <div className="treatment-grid">
      {visibleTreatments.map((treatment) => (
        <article className="treatment-card" key={treatment.slug}>
          <span className="treatment-card__icon" aria-hidden="true">
            {getTreatmentIcon(treatment.slug)}
          </span>
          <h3>{treatment.title}</h3>
          <p>{treatment.short}</p>
          <Link href={`/services#${treatment.slug}`} className="text-link">
            Treatment details <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ReviewGrid({ limit = reviews.length }: { limit?: number }) {
  return (
    <div className="review-grid">
      {reviews.slice(0, limit).map((review) => (
        <figure className="review-card" key={review.name}>
          <span className="quote-mark" aria-hidden="true">{"\u201C"}</span>
          <div className="review-card__stars" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} aria-hidden="true" size={15} fill="currentColor" />
            ))}
          </div>
          <blockquote>{review.text}</blockquote>
          <figcaption>{review.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ClinicMap() {
  return (
    <div className="map-panel">
      <div className="map-panel__details">
        <MapPin aria-hidden="true" size={20} />
        <div>
          <h3>Visit us in Maninagar</h3>
          <p>{CLINIC.address}</p>
          <p>{CLINIC.hours}</p>
          <a className="text-link" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
            Open directions <ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
      <iframe
        title="Map showing Eternal Smiles Dental Clinic in Maninagar, Ahmedabad"
        src={CLINIC.mapEmbedHref}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
