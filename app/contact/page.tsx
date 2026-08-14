import { CLINIC } from "@/lib/constants";
import { AppointmentForm } from "@/components/appointment-form";

export const metadata = {
  title: "Visit Eternal Smiles Dental Clinic — Maninagar, Ahmedabad",
  description:
    "Address, timings and phone number for Eternal Smiles Dental Clinic & Implant Center, Rambagh, Maninagar, Ahmedabad. Call +91 99980 35395.",
  formatDetection: {
    telephone: false,
  },
};

const hours = [
  ["Monday – Friday", "9:00 am – 9:00 pm"],
  ["Saturday", "9:00 am – 9:00 pm"],
  ["Sunday", "Closed"],
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-20 animate-fade-in">
      <h1 className="text-4xl font-semibold sm:text-5xl text-deep">Get in touch</h1>
      <p className="mt-3 text-muted-foreground max-w-xl">
        Visit us in Maninagar, Ahmedabad, or submit an appointment request below to secure your consultation slot.
      </p>
      
      <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Info Column */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-border/80 bg-card p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-deep">Our Address</h2>
            <p className="mt-3 text-[0.95rem] text-muted-foreground leading-relaxed">{CLINIC.address}</p>
            
            {/* Embedded Google Map */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-sm aspect-video w-full">
              <iframe
                src="https://maps.google.com/maps?q=Eternal%20Smiles%20Dental%20Clinic%20and%20Implant%20Center%20Maninagar%20Ahmedabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Eternal Smiles Dental Clinic Google Map Location"
              />
            </div>

            <a
              href={CLINIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 hover:bg-primary/95 duration-200"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="rounded-2xl border border-border/80 bg-secondary/10 p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-deep">Opening Hours</h2>
            <dl className="mt-6 space-y-4 text-sm font-sans">
              {hours.map(([d, h]) => (
                <div key={d} className="flex justify-between py-1 border-b border-border/40 last:border-0 pb-2 last:pb-0">
                  <dt className="text-muted-foreground">{d}</dt>
                  <dd className="font-semibold text-deep">{h}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Appointment Form Column */}
        <div className="rounded-2xl border border-border/80 bg-card p-6 md:p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-deep">Request an Appointment</h2>
          <p className="mt-2 text-xs text-muted-foreground mb-6">
            Fill in the details below. Our clinical staff will call you back to confirm your scheduling options.
          </p>
          <AppointmentForm inline={true} />
        </div>
      </div>
    </div>
  );
}
