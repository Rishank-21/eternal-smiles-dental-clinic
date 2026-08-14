import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock } from "lucide-react";
import { CLINIC } from "@/lib/constants";

const title = "Visit Eternal Smiles Dental Clinic — Maninagar, Ahmedabad";
const description =
  "Address, timings and phone number for Eternal Smiles Dental Clinic & Implant Center, Rambagh, Maninagar, Ahmedabad. Call +91 99980 35395.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const hours = [
  ["Monday – Friday", "9:00 am – 9:00 pm"],
  ["Saturday", "9:00 am – 9:00 pm"],
  ["Sunday", "Closed"],
];

function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-4xl font-semibold sm:text-5xl text-deep">Visit the clinic</h1>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border/70 bg-card p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-deep">Address</h2>
            <p className="mt-3 text-[0.95rem] text-muted-foreground leading-relaxed">
              {CLINIC.address}
            </p>
            <a
              href={CLINIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="rounded-2xl border border-border/70 bg-card p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-deep">Appointments</h2>
            <a
              href={CLINIC.phoneHref}
              className="mt-3 block font-display text-2xl font-semibold text-deep hover:text-primary transition-colors"
            >
              {CLINIC.phone}
            </a>
          </div>
        </div>
        <div className="rounded-2xl bg-secondary p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-deep">Opening hours</h2>
          <dl className="mt-6 space-y-4 text-sm">
            {hours.map(([d, h]) => (
              <div key={d} className="flex justify-between py-1">
                <dt className="text-muted-foreground">{d}</dt>
                <dd className="font-semibold text-deep">{h}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}