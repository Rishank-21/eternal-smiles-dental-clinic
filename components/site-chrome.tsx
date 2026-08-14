"use client";

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Menu, X } from "lucide-react";
import { CLINIC } from "../lib/constants";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Treatments" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Visit us" },
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-4">
        <Link to="/" className="mr-auto leading-tight">
          <span className="block font-display text-lg font-semibold text-deep">Eternal Smiles</span>
          <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
            DENTAL &amp; IMPLANT CENTER
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-medium" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={CLINIC.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 hover:bg-accent/90"
          >
            <Phone className="h-4 w-4" /> <span className="hidden xs:inline sm:inline">Call now</span>
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground md:hidden focus:outline-none transition-colors duration-200"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5 animate-[spin_0.2s_ease-out]" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <nav className="flex flex-col border-t border-border/70 bg-background/95 backdrop-blur px-5 py-4 text-sm md:hidden animate-in fade-in slide-in-from-top-2 duration-200 ease-out">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setIsOpen(false)}
              className="py-3 border-b border-border/30 text-muted-foreground hover:text-primary transition-colors font-medium last:border-b-0"
              activeProps={{ className: "text-primary font-medium" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">Eternal Smiles</h3>
          <p className="mt-2 text-sm opacity-80">
            એટેર્નલ સ્માઇલ્સ ડેન્ટલ કેર — gentle, precise dentistry in Maninagar, Ahmedabad.
          </p>
        </div>
        <div className="space-y-3 text-sm opacity-90">
          <p className="flex gap-2">
            <MapPin className="h-4 w-4 shrink-0" /> {CLINIC.address}
          </p>
          <p className="flex gap-2">
            <Phone className="h-4 w-4 shrink-0" />
            <a href={CLINIC.phoneHref} className="underline-offset-4 hover:underline">
              {CLINIC.phone}
            </a>
          </p>
          <p className="flex gap-2">
            <Clock className="h-4 w-4 shrink-0" /> Mon–Sat 9 am – 9 pm · Closed Sundays
          </p>
        </div>
        <div className="text-sm opacity-90">
          <p className="font-medium">Rated 5.0 ★ by 152 patients on Google</p>
          <p className="mt-2">LGBTQ+ friendly · Women-owned clinic</p>
          <a
            href={CLINIC.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-full border border-primary-foreground/40 px-4 py-2 transition-colors hover:bg-primary-foreground/10"
          >
            Get directions
          </a>
        </div>
      </div>
      <p className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Eternal Smiles Dental Clinic &amp; Implant Center
      </p>
    </footer>
  );
}