import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { BookingDialog } from "@/components/booking-dialog";

export const metadata = {
  title: "Dental Treatments in Maninagar — Implants, RCT, Crowns | Eternal Smiles",
  description: "Dental implants, root canal treatment, zirconia crowns and bridges, composite fillings and more at Eternal Smiles Dental Clinic, Maninagar, Ahmedabad.",
  formatDetection: { telephone: false },
};

const treatments = [
  { t: "Dental implants", d: "Single tooth to full-arch implant rehabilitation, planned with careful diagnostics and finished with natural-looking crowns." },
  { t: "Root canal treatment", d: "Comfortable, thorough endodontic care that saves the natural tooth and relieves pain." },
  { t: "Crowns & bridges", d: "Zirconia and ceramic caps that match your shade and restore full chewing strength." },
  { t: "Composite fillings", d: "Tooth-coloured restorations that preserve more natural tooth and are usually finished in a single visit." },
  { t: "Teeth cleaning & gum care", d: "Scaling, polishing and gum treatment to keep teeth healthy and breath fresh." },
  { t: "Cosmetic dentistry", d: "Smile design, whitening and veneers for a brighter, balanced smile." },
];

export default function Services() {
  return (
    <div className="animate-fade-in bg-background">
      <section className="bg-secondary/65">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Treatments with purpose</p>
            <h1 className="mt-4 max-w-2xl text-balance text-5xl font-semibold leading-[0.98] text-deep sm:text-6xl">Your smile, thoughtfully looked after.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Complete family and implant dentistry under one roof in Maninagar, Ahmedabad, with the clarity and calm you deserve.</p>
          </div>
          <div className="rounded-[1.5rem] border border-border bg-card p-6 shadow-[var(--shadow-card)]"><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Our promise</p><p className="mt-3 font-display text-2xl font-semibold leading-tight text-deep">No rushed decisions. No unnecessary treatment.</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => (
            <article key={treatment.t} className="group flex min-h-[260px] flex-col justify-between rounded-[1.5rem] border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between"><span className="font-display text-4xl font-semibold text-primary/25">0{index + 1}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-primary transition-transform duration-200 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span></div>
              <div><h2 className="text-2xl font-semibold text-deep transition-colors group-hover:text-primary">{treatment.t}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{treatment.d}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] bg-deep px-7 py-10 text-white sm:px-12 sm:py-12 lg:grid-cols-[1fr_0.7fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Start with a conversation</p><h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Not sure where to begin?</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">Tell us what is bothering you. We will help you understand the next best step, without pressure.</p></div><div className="lg:justify-self-end"><div className="space-y-3 text-sm text-white/75"><p className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white"><Check className="h-3.5 w-3.5" /></span> Clear treatment walkthrough</p><p className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white"><Check className="h-3.5 w-3.5" /></span> Comfort-first appointment</p></div><BookingDialog /></div></div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-4 pt-10 lg:px-8"><a href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-deep">Prefer to visit first? See our location <ArrowRight className="h-4 w-4" /></a></div>
    </div>
  );
}
