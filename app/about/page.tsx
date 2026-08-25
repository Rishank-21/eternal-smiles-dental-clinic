import Image from "next/image";
import { ArrowRight, Check, Heart, Sparkles } from "lucide-react";
import portraitImg from "@/assets/dentist-portrait.jpg";

export const metadata = {
  title: "About Dr. Aishwarya | Eternal Smiles Dental Clinic, Maninagar",
  description: "Meet the team behind Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad — a women-owned, LGBTQ+ friendly practice rated 5.0 by 152 patients.",
};

export default function About() {
  return (
    <div className="animate-fade-in bg-background">
      <section className="bg-secondary/65">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_0.76fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Our approach</p>
            <h1 className="mt-4 max-w-2xl text-balance text-5xl font-semibold leading-[0.98] text-deep sm:text-6xl">Care that calms first, treats second.</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">Eternal Smiles is a women-owned practice in Maninagar, Ahmedabad, led by Dr. Aishwarya. Every detail is considered to help you feel informed, comfortable, and looked after.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.14em] text-primary"><span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-2"><Heart className="h-3.5 w-3.5" /> LGBTQ+ friendly</span><span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-2"><Sparkles className="h-3.5 w-3.5" /> Women-owned</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-md"><div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-accent/85 blur-2xl" /><div className="relative overflow-hidden rounded-[2rem] bg-secondary p-2 shadow-[var(--shadow-card)]"><Image src={portraitImg} alt="Dr. Aishwarya at Eternal Smiles Dental Clinic" className="aspect-[0.88/1] w-full rounded-[1.6rem] object-cover" priority /></div></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1fr] lg:items-start"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Why it feels different</p><p className="mt-5 font-display text-3xl font-semibold leading-tight text-deep">“The best clinical experience is one where you feel heard.”</p></div><div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground"><p>Patients consistently describe the same experience: everything explained clearly before it begins, and treatment that stays pain-free from start to finish.</p><p>The clinic is clean, well-equipped, and built around anxious patients as much as routine ones—from a first check-up to full implant rehabilitation. We take time to understand what you need, then recommend only what helps.</p><div className="grid gap-3 pt-3 sm:grid-cols-3">{[["5.0★", "Average Google rating"], ["152", "Patient reviews"], ["1:1", "Personal attention"]].map(([value, label]) => <div key={label} className="rounded-[1.25rem] border border-border bg-card p-5 shadow-[var(--shadow-card)]"><div className="font-display text-3xl font-semibold text-primary">{value}</div><div className="mt-1 text-xs text-muted-foreground">{label}</div></div>)}</div></div></div>
      </section>

      <section className="bg-deep py-20 text-white lg:py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">A practice built on trust</p><h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Good dentistry should feel human.</h2></div><div className="space-y-4 text-sm leading-relaxed text-white/68">{["We make space for questions, nerves, and second thoughts.", "We use premium, biocompatible materials selected for lasting comfort.", "We support you after treatment, not just during it."].map((item) => <p key={item} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-white"><Check className="h-3 w-3" /></span>{item}</p>)}</div></div></section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24"><div className="flex flex-col gap-5 rounded-[2rem] bg-secondary px-7 py-10 sm:px-12 sm:py-12 md:flex-row md:items-center md:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Come as you are</p><h2 className="mt-3 text-3xl font-semibold text-deep sm:text-4xl">Ready to meet your dental team?</h2></div><a href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Plan your visit <ArrowRight className="h-4 w-4" /></a></div></section>
    </div>
  );
}
