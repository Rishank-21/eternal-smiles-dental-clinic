"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import heroImg from "@/assets/clinic-hero.jpg";
import portraitImg from "@/assets/dentist-portrait.jpg";
import { CLINIC } from "@/lib/constants";

const highlights = [
  { value: "5.0", label: "Google rating", detail: "152 verified reviews" },
  { value: "1:1", label: "Personal attention", detail: "A calm, unrushed visit" },
  { value: "9–9", label: "Open Mon–Sat", detail: "Appointments that fit" },
];

const services = [
  { number: "01", title: "Dental implants", description: "Natural-looking, long-term tooth replacement planned around your comfort and confidence." },
  { number: "02", title: "Painless root canals", description: "Comfort-focused treatment that saves the natural tooth and gets you back to normal quickly." },
  { number: "03", title: "Zirconia crowns", description: "Premium, metal-free restorations with the strength and translucency of a natural smile." },
  { number: "04", title: "Composite restoration", description: "Shade-matched bonding and fillings that preserve your tooth and blend beautifully." },
];

const features = [
  { title: "A calmer way to care", desc: "We explain every step before it begins and keep the room feeling unrushed.", icon: Heart },
  { title: "Precision you can feel", desc: "Modern diagnostics and premium materials support accurate, lasting results.", icon: CheckCircle2 },
  { title: "Kindness for everyone", desc: "A welcoming practice where every patient is treated with dignity and patience.", icon: ShieldCheck },
];

const gallery = [
  { title: "Composite incisor bonding", desc: "A chipped central incisor rebuilt with layered composite in one visit.", before: "Chipped enamel", after: "Seamless restoration" },
  { title: "Implant & zirconia crown", desc: "A missing lower premolar restored with a custom translucent crown.", before: "Missing tooth", after: "Natural function restored" },
  { title: "Professional brightening", desc: "Gentle stain removal, scaling, and whitening for a healthier natural tone.", before: "Visible staining", after: "Fresh, brighter smile" },
];

const reviews = [
  { name: "Rajesh Patel", role: "Local Guide", date: "2 weeks ago", text: "Dr. Aishwarya is outstanding! I was nervous about my root canal, but she explained everything clearly and made it completely painless.", avatar: "RP" },
  { name: "Pooja Shah", role: "Patient Review", date: "1 month ago", text: "Highly recommend for dental implants. The zirconia crown looks so natural, and Dr. Aishwarya has a very gentle touch.", avatar: "PS" },
  { name: "Amit Mehta", role: "Local Guide", date: "3 months ago", text: "Very professional environment, transparent pricing, and stellar follow-up care. The best dental clinic in Maninagar.", avatar: "AM" },
  { name: "Deepa Yagnik", role: "Patient Review", date: "4 months ago", text: "The clinic is neat, welcoming, and patient-first. I am very satisfied with my scaling and whitening.", avatar: "DY" },
];

const faqs = [
  { q: "Is a root canal treatment painful?", a: "Not at all. With modern local anesthetics and high-precision instruments, the procedure is extremely comfortable and often relieves the pain you felt before treatment." },
  { q: "How long does a dental implant take?", a: "Implant placement is typically completed in one comfortable visit. After a healing period of 3 to 6 months, the permanent custom zirconia crown is secured." },
  { q: "Are tooth-coloured fillings safe?", a: "We use premium, BPA-free composite resins made from medical-grade plastic and silica glass. They bond to the tooth and are custom-shaded to be virtually invisible." },
  { q: "Where are you located and when are you open?", a: "We are opposite Sardar Patel Hospital near Jagabhai Park in Rambagh, Maninagar. The clinic is open Monday through Saturday, 9:00 AM to 9:00 PM." },
];

function GoogleMark() {
  return <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-xs font-bold shadow-sm">G</span>;
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section className="relative bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div className="relative z-10 animate-rise-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary px-3.5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary">
              <Star className="h-3.5 w-3.5 fill-current" /> 5.0 on Google · 152 reviews
            </p>
            <h1 className="mt-7 max-w-xl text-balance text-5xl font-semibold leading-[0.98] text-deep sm:text-6xl lg:text-[4.7rem]">
              Dentistry that feels <span className="text-primary">different.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Thoughtful, high-precision dental care designed around how you want to feel: informed, comfortable, and confident.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={CLINIC.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 active:scale-[0.98]">
                <Phone className="h-4 w-4" /> Book a calm visit
              </a>
              <a href="/services" className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 font-semibold text-deep transition-colors duration-200 hover:bg-secondary">
                Explore treatments <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> Maninagar, Ahmedabad · Mon–Sat 9 AM–9 PM
            </div>
          </div>

          <div className="relative animate-rise-in [animation-delay:120ms]">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/70 blur-3xl" />
            <div className="relative aspect-[1.08/1] overflow-hidden rounded-[2rem] border border-white/60 bg-secondary shadow-[var(--shadow-soft)] sm:rounded-[2.5rem]">
              <Image src={heroImg} alt="Modern dental treatment room at Eternal Smiles Clinic" fill priority className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-white/70">Your comfort comes first</p>
                  <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">A softer space for better care.</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 backdrop-blur-sm"><ArrowUpRight className="h-5 w-5" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-2 max-w-7xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[var(--shadow-card)] sm:grid-cols-3">
          {highlights.map((highlight, index) => (
            <div key={highlight.label} className={`flex items-center gap-4 px-5 py-5 sm:px-7 sm:py-6 ${index > 0 ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}>
              <span className="font-display text-3xl font-semibold text-primary">{highlight.value}</span>
              <div>
                <p className="text-sm font-bold text-deep">{highlight.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{highlight.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-32">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">A better kind of appointment</p>
          <h2 className="mt-4 max-w-lg text-balance text-4xl font-semibold leading-tight text-deep sm:text-5xl">Care that calms first, treats second.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">We combine thoughtful communication with modern dentistry, so you always know what is happening and why. No pressure, no surprises—just a considered plan for your smile.</p>
          <div className="mt-8 space-y-4">
            {["Every treatment explained in plain language", "Premium materials selected for lasting comfort", "Follow-up support that does not stop at the chair"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-semibold text-deep"><span className="grid h-6 w-6 place-items-center rounded-full bg-secondary text-primary"><Check className="h-3.5 w-3.5" /></span>{item}</div>
            ))}
          </div>
          <a href="/about" className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-deep">Meet Dr. Aishwarya <ArrowRight className="h-4 w-4" /></a>
        </div>
        <div className="relative mx-auto w-full max-w-lg lg:justify-self-end">
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-accent/80 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.25rem] bg-secondary p-2 shadow-[var(--shadow-card)]">
            <Image src={portraitImg} alt="Dr. Aishwarya at the clinic" className="aspect-[0.9/1] w-full rounded-[1.8rem] object-cover" />
            <div className="absolute bottom-7 left-7 rounded-2xl border border-white/50 bg-white/88 px-5 py-4 shadow-lg backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Led with intention</p>
              <p className="mt-1 font-display text-lg font-semibold text-deep">Expertise with empathy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/65 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">The Eternal Smiles standard</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight text-deep sm:text-5xl">The details matter. Especially when it is your smile.</h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return <article key={feature.title} className="rounded-[1.5rem] border border-border/80 bg-card p-7 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between"><span className="font-display text-4xl font-semibold text-primary/30">0{index + 1}</span><span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-primary"><Icon className="h-5 w-5" /></span></div>
                <h3 className="mt-8 text-2xl font-semibold text-deep">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Treatments with purpose</p><h2 className="mt-4 text-balance text-4xl font-semibold leading-tight text-deep sm:text-5xl">Modern solutions, tailored to your life.</h2></div>
          <a href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-deep">View all treatments <ArrowUpRight className="h-4 w-4" /></a>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map((service) => <a href="/services" key={service.title} className="group flex min-h-[220px] flex-col justify-between rounded-[1.5rem] border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-soft)]"><div className="flex items-start justify-between"><span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{service.number}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-primary transition-transform duration-200 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span></div><div><h3 className="text-2xl font-semibold text-deep transition-colors group-hover:text-primary">{service.title}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{service.description}</p></div></a>)}
        </div>
      </section>

      <section className="bg-deep py-24 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Smile gallery</p><h2 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">Small changes. Meaningful outcomes.</h2><p className="mt-5 text-base leading-relaxed text-white/65">Every case is planned for structural integrity, comfort, and an aesthetic that still feels like you.</p></div><span className="hidden font-display text-7xl font-semibold text-white/10 lg:block">03</span></div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {gallery.map((item) => <article key={item.title} className="rounded-[1.5rem] border border-white/12 bg-white/[0.06] p-6 transition-colors duration-200 hover:bg-white/[0.1]"><div className="flex items-center justify-between border-b border-white/10 pb-5"><span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Case study</span><Sparkles className="h-4 w-4 text-accent" /></div><h3 className="mt-6 text-2xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/60">{item.desc}</p><div className="mt-7 space-y-3 text-xs"><div className="flex items-center justify-between gap-4 text-white/45"><span>Before</span><span className="text-right line-through decoration-primary/70">{item.before}</span></div><div className="flex items-center justify-between gap-4"><span className="text-white/45">After</span><span className="flex items-center gap-2 text-right font-semibold text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{item.after}</span></div></div></article>)}
          </div>
        </div>
      </section>

      <section className="bg-secondary/55 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-primary"><GoogleMark /> Patient voices</p><h2 className="mt-5 text-4xl font-semibold text-deep sm:text-5xl">The feeling after matters, too.</h2></div><div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-card)]"><span className="font-display text-3xl font-semibold text-deep">5.0</span><div><div className="flex text-amber-500">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div><span className="text-xs text-muted-foreground">152 Google reviews</span></div></div></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{reviews.map((review) => <article key={review.name} className="flex min-h-[250px] flex-col justify-between rounded-[1.5rem] border border-border bg-card p-6 shadow-[var(--shadow-card)]"><div><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-xs font-bold text-primary">{review.avatar}</span><div><h3 className="text-sm font-bold text-deep">{review.name}</h3><p className="text-[0.65rem] text-muted-foreground">{review.role} · {review.date}</p></div></div><div className="mt-5 flex text-amber-500">{[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div><p className="mt-4 text-sm leading-relaxed text-muted-foreground">“{review.text}”</p></div><div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-[0.68rem] font-semibold text-primary"><CheckCircle2 className="h-3.5 w-3.5" /> Verified patient</div></article>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 lg:py-32">
        <div className="text-center"><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Good to know</p><h2 className="mt-4 text-4xl font-semibold text-deep sm:text-5xl">Questions, answered simply.</h2></div>
        <div className="mt-12 space-y-3">{faqs.map((faq, index) => { const isOpen = openFaq === index; return <div key={faq.q} className="overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-[var(--shadow-card)]"><button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left text-base font-semibold text-deep transition-colors hover:text-primary sm:px-7"><span>{faq.q}</span><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xl font-normal transition-colors ${isOpen ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}>{isOpen ? "−" : "+"}</span></button>{isOpen && <div className="border-t border-border px-6 pb-6 pt-5 text-sm leading-relaxed text-muted-foreground sm:px-7">{faq.a}</div>}</div>; })}</div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-7 py-12 text-primary-foreground shadow-[var(--shadow-soft)] sm:px-12 sm:py-14"><div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" /><div className="relative max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.24em] text-white/70">A softer next step</p><h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Ready for a better dental visit?</h2><p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">Call the clinic for a consultation or stop by in Maninagar for a considered smile assessment.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={CLINIC.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 active:scale-[0.98]">Call {CLINIC.phone} <ArrowUpRight className="h-4 w-4" /></a><a href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">Plan your visit</a></div></div></div>
      </section>
    </main>
  );
}
