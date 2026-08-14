import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Clock } from "lucide-react";

export const CLINIC = {
  name: "Eternal Smiles Dental Clinic & Implant Center",
  phone: "+91 99980 35395",
  phoneHref: "tel:+919998035395",
  address:
    "1, Sanidhya, Opp. Sardar Patel Hospital, Near Jagabhai Park, Rambagh, Maninagar, Ahmedabad, Gujarat 380008",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Eternal+Smiles+Dental+Clinic+and+Implant+Center+Maninagar+Ahmedabad",
};

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Treatments" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Visit us" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-4">
        <Link to="/" className="mr-auto leading-tight">
          <span className="block font-display text-lg font-semibold text-deep">Eternal Smiles</span>
          <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
            Dental &amp; Implant Center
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
        <a
          href={CLINIC.phoneHref}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
        >
          <Phone className="h-4 w-4" /> <span className="hidden xs:inline sm:inline">Call now</span>
        </a>
      </div>
      <nav className="flex items-center gap-5 overflow-x-auto border-t border-border/70 px-5 py-2.5 text-sm md:hidden">
        {nav.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            className="whitespace-nowrap text-muted-foreground"
            activeProps={{ className: "text-primary font-medium" }}
            activeOptions={{ exact: n.to === "/" }}
          >
            {n.label}
          </Link>
        ))}
      </nav>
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