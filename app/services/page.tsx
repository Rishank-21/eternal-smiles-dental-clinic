import { CLINIC } from "@/lib/constants";
import { BookingDialog } from "@/components/booking-dialog";

export const metadata = {
  title: "Dental Treatments in Maninagar — Implants, RCT, Crowns | Eternal Smiles",
  description:
    "Dental implants, root canal treatment, zirconia crowns and bridges, composite fillings and more at Eternal Smiles Dental Clinic, Maninagar, Ahmedabad.",
  formatDetection: {
    telephone: false,
  },
};

const treatments = [
  {
    t: "Dental implants",
    d: "Single tooth to full-arch implant rehabilitation, planned with careful diagnostics and finished with natural-looking crowns.",
  },
  {
    t: "Root canal treatment",
    d: "Comfortable, thorough endodontic care that saves the natural tooth and relieves pain.",
  },
  {
    t: "Crowns & bridges",
    d: "Zirconia and ceramic caps that match your shade and restore full chewing strength.",
  },
  {
    t: "Composite fillings",
    d: "Tooth-coloured restorations that preserve more natural tooth and are usually finished in a single visit.",
  },
  {
    t: "Teeth cleaning & gum care",
    d: "Scaling, polishing and gum treatment to keep teeth healthy and breath fresh.",
  },
  {
    t: "Cosmetic dentistry",
    d: "Smile design, whitening and veneers for a brighter, balanced smile.",
  },
];

export default function Services() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 animate-fade-in">
      <h1 className="max-w-2xl text-4xl font-semibold sm:text-5xl text-deep">Treatments we provide</h1>
      <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
        Complete family and implant dentistry under one roof in Maninagar, Ahmedabad.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {treatments.map((s) => (
          <article
            key={s.t}
            className="rounded-2xl border border-border bg-card p-7 shadow-sm hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <h2 className="text-xl font-semibold text-deep">{s.t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
          </article>
        ))}
      </div>
      <div className="mt-4">
        <BookingDialog />
      </div>
    </div>
  );
}
