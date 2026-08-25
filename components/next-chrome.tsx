"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Clock3, MapPin, Menu, Phone, Sparkles, X } from "lucide-react";
import { CLINIC } from "@/lib/constants";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Treatments" },
  { href: "/about", label: "Our approach" },
  { href: "/contact", label: "Visit us" },
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-3.5 lg:px-8">
        <Link href="/" className="group mr-auto flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--shadow-card)] transition-transform duration-200 group-hover:-rotate-3">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[1.15rem] font-semibold tracking-tight text-deep">Eternal Smiles</span>
            <span className="block text-[0.58rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">Dental &amp; implant center</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border/80 bg-card/70 p-1.5 text-sm md:flex" aria-label="Primary navigation">
          {nav.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 transition-colors duration-200 ${isActive ? "bg-secondary font-semibold text-deep" : "text-muted-foreground hover:bg-muted hover:text-deep"}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CLINIC.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/85 active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Call the clinic</span>
          </a>
          <button
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-deep transition-colors hover:bg-secondary md:hidden"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="border-t border-border/80 bg-card px-5 py-3 shadow-[var(--shadow-soft)] md:hidden" aria-label="Mobile navigation">
          {nav.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between border-b border-border/70 py-3.5 text-sm last:border-b-0 ${isActive ? "font-semibold text-primary" : "font-medium text-muted-foreground"}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.25fr_1fr_0.9fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold">Eternal Smiles</h3>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.22em] text-white/55">Dental &amp; implant center</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            Calm, precise dentistry for healthier smiles and more confident visits in Maninagar, Ahmedabad.
          </p>
        </div>
        <div className="space-y-4 text-sm text-white/75">
          <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {CLINIC.address}</p>
          <p className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> <a href={CLINIC.phoneHref} className="transition-colors hover:text-white">{CLINIC.phone}</a></p>
          <p className="flex gap-3"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Mon–Sat, 9 am – 9 pm</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">A considered experience, start to finish.</p>
          <p className="mt-2 text-white/65">LGBTQ+ friendly · Women-owned clinic</p>
          <a
            href={CLINIC.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 font-semibold text-white transition-colors hover:border-primary hover:bg-primary/15"
          >
            Get directions <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
      <p className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45">
        © {new Date().getFullYear()} Eternal Smiles Dental Clinic &amp; Implant Center
      </p>
    </footer>
  );
}
