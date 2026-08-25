import { ArrowUpRight, Clock3, Phone } from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { CLINIC } from "@/lib/constants";

export const metadata = {
  title: "Visit Eternal Smiles Dental Clinic — Maninagar, Ahmedabad",
  description: "Address, timings and phone number for Eternal Smiles Dental Clinic & Implant Center, Rambagh, Maninagar, Ahmedabad. Call +91 99980 35395.",
  formatDetection: { telephone: false },
};

const hours = [["Monday – Friday", "9:00 am – 9:00 pm"], ["Saturday", "9:00 am – 9:00 pm"], ["Sunday", "Closed"]];

export default function Contact() {
  return (
    <div className="animate-fade-in bg-background">
      <section className="bg-secondary/65"><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24"><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Your next step</p><h1 className="mt-4 max-w-2xl text-balance text-5xl font-semibold leading-[0.98] text-deep sm:text-6xl">Let’s make your visit feel easy.</h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Find us in Maninagar, Ahmedabad, or send an appointment request below. Our team will call to confirm a time that works for you.</p></div></section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 lg:grid-cols-[0.86fr_1.14fr] lg:px-8 lg:py-28">
        <div className="space-y-6">
          <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Find us</p><h2 className="mt-3 text-2xl font-semibold text-deep">A convenient place to begin.</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{CLINIC.address}</p><div className="mt-6 aspect-video overflow-hidden rounded-[1.25rem] border border-border bg-secondary"><iframe src="https://maps.google.com/maps?q=Eternal%20Smiles%20Dental%20Clinic%20and%20Implant%20Center%20Maninagar%20Ahmedabad&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Eternal Smiles Dental Clinic Google Map Location" /></div><a href={CLINIC.mapsHref} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5">Open in Google Maps <ArrowUpRight className="h-4 w-4" /></a></div>
          <div className="rounded-[1.75rem] border border-border bg-deep p-6 text-white shadow-[var(--shadow-card)] md:p-8"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary"><Clock3 className="h-5 w-5" /></span><h2 className="text-2xl font-semibold">Opening hours</h2></div><dl className="mt-7 space-y-4 text-sm">{hours.map(([day, time]) => <div key={day} className="flex justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0"><dt className="text-white/55">{day}</dt><dd className="font-semibold text-white">{time}</dd></div>)}</dl><a href={CLINIC.phoneHref} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-white"><Phone className="h-4 w-4" /> {CLINIC.phone}</a></div>
        </div>

        <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-9"><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Appointment request</p><h2 className="mt-3 text-3xl font-semibold text-deep">Tell us how we can help.</h2><p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">Share a few details and our clinical staff will call you back to confirm your scheduling options.</p><div className="mt-8"><AppointmentForm inline /></div></div>
      </section>
    </div>
  );
}
