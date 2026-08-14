import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Phone, MapPin, ArrowRight, CheckCircle2, ShieldCheck, Heart } from "lucide-react";
import heroImg from "@/assets/clinic-hero.jpg";
import { CLINIC } from "@/lib/constants";

const heroImage = typeof heroImg === "string" ? heroImg : heroImg.src;

const title =
  "Eternal Smiles Dental Clinic & Implant Center | Maninagar, Ahmedabad";
const description =
  "5.0★ rated dental clinic in Maninagar, Ahmedabad. Dental implants, root canals, zirconia crowns and tooth-coloured fillings. Call +91 99980 35395.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const highlights = [
  { k: "5.0★", v: "152 Google reviews" },
  { k: "Implants", v: "Surgical & prosthetic care" },
  { k: "Single visit", v: "Most fillings finished same day" },
];

const popular = [
  { t: "Dental implants", d: "Single tooth to full-arch, planned end to end." },
  { t: "Root canal", d: "Comfortable treatment that saves the tooth." },
  { t: "Zirconia crowns", d: "Shade-matched caps and bridges." },
  { t: "Composite fillings", d: "Tooth-coloured, usually in one visit." },
];

const reviews = [
  {
    name: "Valay Buch",
    text: "Excellent experience from start to finish. The team at Eternal Smiles Dental Clinic is highly professional and caring. The clinic is clean, well-equipped, and the staff makes you feel completely at ease even if you're someone who gets nervous.",
  },
  {
    name: "Dr. Pathik Dholakia",
    text: "Being a doctor myself I was looking for someone with highest standards of skills and knowledge for my own dental treatment. Dr. Aishwarya is blessed to have both, great clinical skills and in depth knowledge of the subject!",
  },
  {
    name: "Deepak Kumar Gangwar",
    text: "My mother got treated at ETERNAL SMILES DENTAL CLINIC AND IMPLANT CENTER, Maninagar. She was really anxious at first, but Dr. Aishwarya relieved all our fears, explained everything in detail and then proceeded with the treatment.",
  },
];

const features = [
  {
    title: "Painless Approach",
    desc: "We focus on calm, anxiety-free procedures using advanced comfortable administration techniques.",
    icon: Heart
  },
  {
    title: "Natural Restoration",
    desc: "Using premium shade-matched composites and zirconia crowns to recreate your tooth's organic beauty.",
    icon: CheckCircle2
  },
  {
    title: "Inclusive Care",
    desc: "A welcoming, women-owned, and LGBTQ+ friendly practice catering to all patients with dignity.",
    icon: ShieldCheck
  }
];

const gallery = [
  {
    title: "Composite Restoration",
    desc: "Fixed a chipped incisor with composite bonding in 1 visit.",
    before: "Chipped & decayed front tooth",
    after: "Seamless tooth-coloured filling"
  },
  {
    title: "Implant Restoration",
    desc: "Full single-tooth titanium implant and custom zirconia crown.",
    before: "Missing lower premolar tooth",
    after: "Natural functional crown"
  },
  {
    title: "Professional Whitening",
    desc: "In-office scaling and color brightening treatment.",
    before: "Moderate staining and yellowing",
    after: "Bright shade-corrected smile"
  }
];

const faqs = [
  {
    q: "Is root canal treatment (RCT) painful?",
    a: "Not at all. We use precise local numbing, and most patients report feeling nothing more than slight pressure. It is designed to relieve pain, not cause it."
  },
  {
    q: "How long does a dental implant process take?",
    a: "The implant placement itself takes one visit. After 3 to 6 months of healing, the custom permanent zirconia crown is secured. The result is a long-lasting tooth replacement."
  },
  {
    q: "What are tooth-coloured fillings made of?",
    a: "We use dental composite resins. They are durable mixtures of plastic and glass that chemically bond to your tooth and can be matched exactly to your natural tooth shade."
  },
  {
    q: "What are the clinic timings?",
    a: "We are open Monday through Saturday from 9:00 AM to 9:00 PM. We are closed on Sundays."
  }
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Treatment room at Eternal Smiles Dental Clinic in Maninagar"
          width={1600}
          height={1104}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
          aria-hidden
        />
        <div className="mx-auto max-w-6xl px-5 pb-24 pt-20 text-primary-foreground sm:pb-32 sm:pt-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.18em] backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" /> 5.0 · 152
            GOOGLE REVIEWS
          </p>
          <h1 className="mt-6 max-w-2xl text-[2.15rem] font-semibold leading-[1.08] sm:text-5xl lg:text-6xl text-white">
            Every smile deserves
            <span className="block text-accent">to look natural.</span>
          </h1>
          <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed opacity-95 sm:text-lg">
            Implants, painless root canals and tooth-coloured restorations in
            Maninagar, Ahmedabad — led by Dr. Aishwarya.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 hover:bg-accent/90"
            >
              <Phone className="h-4 w-4" /> Book on {CLINIC.phone}
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              See treatments
            </Link>
          </div>
          <p className="mt-7 text-xs uppercase tracking-[0.16em] opacity-80">
            MON-SAT 9 AM - 9 PM · RAMBAGH, MANINAGAR
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-5 sm:-mt-14">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)] sm:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.k}
              className="border-b border-border p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <p className="font-display text-2xl font-semibold text-primary">
                {h.k}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{h.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Treatments */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className="text-3xl font-semibold sm:text-4xl text-deep">
          Popular treatments
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <Link
              key={p.t}
              to="/services"
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <p className="font-display text-lg font-semibold text-deep">
                {p.t}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Learn more{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Dr. Aishwarya's Promise (Features Grid) */}
      <section className="bg-secondary/30 py-20 border-t border-b border-border/80 mt-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Dr. Aishwarya's Promise
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-deep sm:text-4xl">
              Patient-first dentistry, built around your comfort.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              We focus on gentle care, clear pricing, and clinical perfection so that dental visits are completely worry-free.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-card rounded-2xl border border-border/70 p-8 shadow-sm hover:shadow-[var(--shadow-soft)] transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-xl bg-secondary/15 flex items-center justify-center text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-deep">{f.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Composite Fillings Section */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl text-deep">
              Composite fillings that blend right in
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A chipped, broken or decayed tooth doesn&apos;t have to affect
              your smile. We use high-quality composite materials for durable,
              comfortable and natural-looking restorations.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Tooth-coloured & natural finish",
                "Strong and long-lasting",
                "Preserves more of your natural tooth",
                "Comfortable, pain-free treatment",
                "Completed in a single visit, in most cases",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-secondary/15 p-8">
            <h3 className="text-xl font-semibold text-deep">Visiting us</h3>
            <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" /> {CLINIC.address}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Mon–Sat 9 am – 9 pm · Closed Sundays
            </p>
            <a
              href={CLINIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>

      {/* Smile Gallery */}
      <section className="bg-secondary/20 py-20 border-t border-b border-border">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Smile Gallery
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-deep sm:text-4xl">
              Real transformations, natural results.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              Take a look at how we combine art and dental science to restore teeth function and aesthetics.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, idx) => (
              <div key={idx} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-[var(--shadow-soft)] transition-shadow duration-300">
                <div className="p-6 bg-secondary/40 border-b border-border">
                  <h3 className="text-lg font-semibold text-deep">{g.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
                </div>
                <div className="p-6 space-y-4 font-sans text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-border/40">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">Before</span>
                    <span className="font-medium text-deep line-through decoration-primary/40 decoration-2">{g.before}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">After</span>
                    <span className="font-semibold text-primary flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" /> {g.after}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/30 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-semibold sm:text-4xl text-deep">
            What patients say
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure
                key={r.name}
                className="rounded-2xl bg-card border border-border/70 p-7 shadow-sm"
              >
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {r.text}
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-deep">
                  {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-t border-border bg-card/50">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="text-3xl font-semibold sm:text-4xl text-deep text-center">
            Frequently asked questions
          </h2>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-card rounded-2xl border border-border overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center font-display font-medium text-[1.05rem] text-deep hover:text-primary transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="text-lg font-light text-primary">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground border-t border-border/30 pt-4 animate-fade-in font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
