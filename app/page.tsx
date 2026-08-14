"use client";

import { useState } from "react";
import Image from "next/image";
import heroImg from "@/assets/clinic-hero.jpg";
import portraitImg from "@/assets/dentist-portrait.jpg";
import { Star, Phone, MapPin, Heart, CheckCircle2, ShieldCheck } from "lucide-react";
import { CLINIC } from "@/lib/constants";

const GoogleIcon = () => (
  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

const highlights = [
  { title: "5.0★ Google Rated", text: "Over 152 verified patient reviews with perfect satisfaction" },
  {
    title: "Advanced Implants & Crowns",
    text: "Seamless single tooth replacement to comprehensive cosmetic smile design",
  },
  {
    title: "Gentle & Painless Care",
    text: "State-of-the-art anxiety-free local anesthesia for stress-free treatments",
  },
];

const services = [
  {
    title: "Dental Implants",
    description: "Biocompatible titanium placements and long-lasting cosmetic restorations.",
  },
  {
    title: "Painless Root Canals",
    description: "Comfort-focused single-sitting therapy to save and restore damaged teeth.",
  },
  {
    title: "Zirconia Crowns",
    description: "Metal-free, premium restorations matching natural transparency and strength.",
  },
  {
    title: "Composite Restoration",
    description: "State-of-the-art shade-matched bonding and fillings in just one appointment.",
  },
];

const features = [
  {
    title: "Anxiety-Free Approach",
    desc: "We focus on a serene, pressure-free patient experience using advanced localized comfort administration.",
    icon: Heart
  },
  {
    title: "Biocompatible Restorations",
    desc: "Utilizing premium, metal-free zirconia and composite resins that match the natural refractive properties of your enamel.",
    icon: CheckCircle2
  },
  {
    title: "Inclusive Dental Care",
    desc: "A welcoming, state-of-the-art practice dedicated to serving patients of all backgrounds with dignity and kindness.",
    icon: ShieldCheck
  }
];

const gallery = [
  {
    title: "Composite Incisor Bonding",
    desc: "Reconstructed a chipped central incisor with multi-layered composite bonding in a single visit.",
    before: "Chipped and decayed enamel",
    after: "Seamless, shade-matched restoration"
  },
  {
    title: "Dental Implant & Crown",
    desc: "Full single-tooth titanium implant combined with a custom translucent zirconia crown.",
    before: "Missing lower premolar tooth",
    after: "Fully functional custom crown"
  },
  {
    title: "Professional Smile Brightening",
    desc: "In-office gentle stain removal, tartar scaling, and shade-correcting whitening.",
    before: "Moderate extrinsic discoloration",
    after: "Bright, healthy natural tone"
  }
];

const reviews = [
  {
    name: "Rajesh Patel",
    role: "Local Guide",
    rating: 5,
    date: "2 weeks ago",
    text: "Dr. Aishwarya is outstanding! I was extremely nervous about getting a root canal, but she explained the process clearly and made it completely painless. The clinic is clean and uses advanced equipment.",
    avatar: "RP",
  },
  {
    name: "Pooja Shah",
    role: "Patient Review",
    rating: 5,
    date: "1 month ago",
    text: "Highly recommend for dental implants. The zirconia crown looks so natural, and I can chew perfectly. Dr. Aishwarya has a very gentle touch and takes her time to ensure comfort.",
    avatar: "PS",
  },
  {
    name: "Amit Mehta",
    role: "Local Guide",
    rating: 5,
    date: "3 months ago",
    text: "Got composite fillings done here. Very professional environment, transparent pricing, and stellar follow-up care. The best dental clinic in Maninagar, Ahmedabad.",
    avatar: "AM",
  },
  {
    name: "Deepa Yagnik",
    role: "Patient Review",
    rating: 5,
    date: "4 months ago",
    text: "Dr. Aishwarya's clinic is neat, well-maintained, and very welcoming. She is patient-first, extremely skilled, and does not recommend unnecessary treatments. Very satisfied with my scaling and whitening!",
    avatar: "DY",
  }
];

const faqs = [
  {
    q: "Is a root canal treatment (RCT) painful?",
    a: "Not at all. With modern local anesthetics and high-precision instruments, the procedure is extremely comfortable. Most patients feel no pain whatsoever and report that it immediately relieves pre-existing dental pain."
  },
  {
    q: "How long does the dental implant procedure take?",
    a: "The implant placement is typically completed in a single comfortable visit. Following a healing period of 3 to 6 months (allowing the implant to integrate with the bone), the permanent, custom zirconia crown is secured. The result is a lifelike replacement that lasts a lifetime."
  },
  {
    q: "What are tooth-coloured fillings made of, and are they safe?",
    a: "We use premium, BPA-free dental composite resins. They consist of a blend of medical-grade plastic and silica glass. They are completely safe, highly durable, bond chemically to your tooth structure, and are custom-shaded to be virtually invisible."
  },
  {
    q: "What are your operating hours and location?",
    a: "We are open Monday through Saturday from 9:00 AM to 9:00 PM. Our clinic is conveniently located opposite Sardar Patel Hospital near Jagabhai Park in Rambagh, Maninagar."
  }
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-primary font-semibold">
                <Star className="h-3.5 w-3.5 fill-current text-primary" /> 5.0 · 152 Verified Google Reviews
              </p>
              <h1 className="text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl tracking-tight text-deep">
                Every smile deserves
                <span className="block text-primary">to look and feel natural.</span>
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground leading-relaxed font-sans">
                Experience high-precision, painless dental care tailored to your comfort. Led by Dr. Aishwarya, we specialize in modern implants, gentle root canals, and invisible composite restorations in Maninagar, Ahmedabad.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-white shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 hover:bg-primary/95 duration-200"
                >
                  <Phone className="h-4 w-4" /> Book on {CLINIC.phone}
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3.5 font-semibold text-foreground transition-colors hover:bg-muted duration-200"
                >
                  See treatments
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground pt-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Mon-Sat 9 AM - 9 PM · Rambagh, Maninagar</span>
              </div>
            </div>
            
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border/80 shadow-md transition-transform duration-300 hover:scale-[1.005]">
              <Image
                src={heroImg}
                alt="Modern dental treatment room at Eternal Smiles Clinic"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="relative z-10 mx-auto -mt-6 grid max-w-6xl gap-4 px-5 lg:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <h2 className="text-xl font-semibold text-deep">
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Why Choose Us Section */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Why patients choose us
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-deep sm:text-4xl">
              Redefining dental visits with warmth and state-of-the-art precision.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              We integrate cutting-edge dental technology with a compassionate, gentle touch. Our clinic is specifically designed to soothe anxiety, ensuring a relaxed and stress-free experience for every patient.
            </p>
            <ul className="mt-6 space-y-4 text-foreground/90 font-sans">
              {[
                "Complete transparency with step-by-step treatment walkthroughs",
                "Premium, biocompatible materials for seamless, lifelike results",
                "Meticulous attention to detail and dedicated post-care support"
              ].map((text, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-secondary/15 p-2 shadow-sm group">
            <Image
              src={portraitImg}
              alt="Dr. Aishwarya at the clinic"
              className="h-full w-full rounded-[1.15rem] object-cover transition-transform duration-300 group-hover:scale-[1.005]"
            />
          </div>
        </div>
      </section>

      {/* Dr. Aishwarya's Promise (Features Grid) */}
      <section className="bg-secondary/30 py-20 border-t border-b border-border/85">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Dr. Aishwarya's Promise
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-deep sm:text-4xl">
              Our clinical core: integrity, comfort, and excellence.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              Every procedure is executed with high magnification, premium sterilization protocols, and a focus on long-term dental health. No surprises, no stress—just clinical excellence.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-card rounded-2xl border border-border/70 p-8 shadow-sm hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all duration-200">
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

      {/* Popular Treatments Section */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Popular treatments
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-deep sm:text-4xl">
              Comprehensive dental solutions designed for your lifestyle.
            </h2>
          </div>
          <a
            href="/services"
            className="text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            View all services &rarr;
          </a>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <a
              key={service.title}
              href="/services"
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <h3 className="text-lg font-semibold text-deep group-hover:text-primary transition-colors duration-200">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary uppercase tracking-[0.1em]">
                Learn more &rarr;
              </span>
            </a>
          ))}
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
              Proven outcomes: structural integrity and aesthetic harmony.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              Browse our real patient cases showcasing how composite bonding, dental implants, and custom zirconia crowns can revitalize both function and confidence.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, idx) => (
              <div key={idx} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-[var(--shadow-soft)] transition-all duration-200">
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
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {g.after}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="bg-secondary/10 py-20 border-t border-b border-border">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary flex items-center gap-2">
                <GoogleIcon /> Patient Testimonials
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-deep sm:text-4xl">
                What our patients say on Google Maps
              </h2>
            </div>
            <div className="flex items-center gap-3 bg-card px-5 py-3 rounded-2xl border border-border shadow-sm shrink-0">
              <span className="text-2xl font-bold text-deep">5.0</span>
              <div className="flex flex-col">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">Based on 152 reviews</span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r, idx) => (
              <div key={idx} className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                      {r.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-deep">{r.name}</h4>
                      <p className="text-[0.65rem] text-muted-foreground">
                        {r.role} • {r.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex text-amber-500 mt-3.5">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground font-sans italic">
                    "{r.text}"
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-[0.65rem] text-muted-foreground">
                  <span className="flex items-center gap-1 font-medium">
                    <span className="w-1 h-1 rounded-full bg-emerald-500" /> Verified Patient
                  </span>
                  <span className="text-primary hover:underline">Google Maps</span>
                </div>
              </div>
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

      {/* CTABanner Section */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-3xl bg-deep px-8 py-12 text-primary-foreground shadow-[var(--shadow-soft)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl text-white">Ready to book your visit?</h2>
            <p className="mt-4 text-primary-foreground/90 text-lg leading-relaxed">
              Call us for a consultation or stop by the clinic in Maninagar for a
              smile assessment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground hover:scale-[1.02] hover:bg-accent/90 transition-transform"
              >
                Call {CLINIC.phone}
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Visit us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
