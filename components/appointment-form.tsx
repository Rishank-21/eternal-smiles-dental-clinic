"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

export function AppointmentForm({ inline = false, onSuccess }: { inline?: boolean; onSuccess?: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !service || !date || !timeSlot) {
      setError("Please complete each field so we can prepare your request.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      onSuccess?.();
    }, 800);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-primary/20 bg-secondary/55 p-8 text-center animate-fade-in">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-card)]"><CheckCircle2 className="h-7 w-7" /></div>
        <h3 className="mt-5 text-2xl font-semibold text-deep">Request received.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">Thank you, <strong className="text-deep">{name}</strong>. We have your request for <strong className="text-deep">{service}</strong> on <strong className="text-deep">{date}</strong>.</p>
        <p className="mt-5 rounded-full border border-primary/20 bg-card px-4 py-2 text-xs font-semibold text-primary">We will call {phone} shortly.</p>
        <button type="button" onClick={() => { setSubmitted(false); setName(""); setPhone(""); setService(""); setDate(""); setTimeSlot(""); }} className="mt-6 text-xs font-bold text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline">Book another appointment</button>
      </div>
    );
  }

  const fieldClass = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/55 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";
  const labelClass = "text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted-foreground";

  return (
    <form onSubmit={handleSubmit} className={`space-y-5 ${inline ? "" : "rounded-[1.5rem] border border-border bg-card p-5 shadow-[var(--shadow-card)]"}`}>
      {!inline && <div className="mb-6"><div className="flex items-center gap-2 text-primary"><Sparkles className="h-4 w-4" /><span className="text-xs font-bold uppercase tracking-[0.18em]">Start with a conversation</span></div><h3 className="mt-3 text-2xl font-semibold text-deep">Book your appointment</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Choose a preferred time and we will call to confirm.</p></div>}
      <div><label htmlFor="name" className={labelClass}>Full name</label><input type="text" id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rajesh Patel" className={fieldClass} /></div>
      <div><label htmlFor="phone" className={labelClass}>Phone number</label><input type="tel" id="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. +91 99980 35395" className={fieldClass} /></div>
      <div><label htmlFor="service" className={labelClass}>Treatment needed</label><select id="service" required value={service} onChange={(e) => setService(e.target.value)} className={fieldClass}><option value="">Select a treatment</option><option value="Dental Implants">Dental Implants</option><option value="Painless Root Canal">Painless Root Canal</option><option value="Zirconia Crowns">Zirconia Crowns</option><option value="Composite Filling">Composite Filling</option><option value="Teeth Cleaning">Teeth Cleaning &amp; Gum Care</option><option value="Cosmetic Dentistry">Cosmetic Dentistry</option></select></div>
      <div className="grid grid-cols-2 gap-4"><div><label htmlFor="date" className={labelClass}>Preferred date</label><input type="date" id="date" required value={date} onChange={(e) => setDate(e.target.value)} className={fieldClass} /></div><div><label htmlFor="timeSlot" className={labelClass}>Preferred time</label><select id="timeSlot" required value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className={fieldClass}><option value="">Choose slot</option><option value="Morning (9 AM - 12 PM)">Morning</option><option value="Afternoon (12 PM - 4 PM)">Afternoon</option><option value="Evening (4 PM - 9 PM)">Evening</option></select></div></div>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">{error}</p>}
      <button type="submit" disabled={loading} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60">{loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending request...</> : "Request a confirmation call"}</button>
    </form>
  );
}
