"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

export function AppointmentForm({ inline = false, onSuccess }: { inline?: boolean; onSuccess?: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !service || !date || !timeSlot) {
      alert("Please fill in all fields.");
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (onSuccess) onSuccess();
    }, 800);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-card rounded-2xl border border-border/85 shadow-sm animate-in fade-in zoom-in-95 duration-200">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-5">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-semibold text-deep">Request Submitted</h3>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground max-w-sm">
          Thank you, <strong className="text-deep font-semibold">{name}</strong>. We've received your request for <strong className="text-deep font-semibold">{service}</strong> on <strong className="text-deep font-semibold">{date}</strong> during the <strong className="text-deep font-semibold">{timeSlot.split(" ")[0]}</strong> slot.
        </p>
        <p className="mt-4 text-xs font-semibold text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/15">
          We will call you at {phone} shortly.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setService("");
            setDate("");
            setTimeSlot("");
          }}
          className="mt-6 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${inline ? "" : "p-2"}`}>
      {!inline && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-deep flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> Book your appointment
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Choose your preferred time slot, and our receptionist will call you to finalize.
          </p>
        </div>
      )}
      <div>
        <label htmlFor="name" className="block text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground mb-1">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Rajesh Patel"
          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground mb-1">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. +91 99980 35395"
          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
        />
      </div>
      <div>
        <label htmlFor="service" className="block text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground mb-1">
          Treatment Needed
        </label>
        <select
          id="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
        >
          <option value="">Select a treatment</option>
          <option value="Dental Implants">Dental Implants</option>
          <option value="Painless Root Canal">Painless Root Canal</option>
          <option value="Zirconia Crowns">Zirconia Crowns</option>
          <option value="Composite Filling">Composite Filling</option>
          <option value="Teeth Cleaning">Teeth Cleaning & Gum Care</option>
          <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Preferred Date
          </label>
          <input
            type="date"
            id="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
          />
        </div>
        <div>
          <label htmlFor="timeSlot" className="block text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Preferred Time
          </label>
          <select
            id="timeSlot"
            required
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200"
          >
            <option value="">Choose slot</option>
            <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
            <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
            <option value="Evening (4 PM - 9 PM)">Evening (4 PM - 9 PM)</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-4 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 font-semibold text-white shadow-[var(--shadow-soft)] hover:bg-primary/95 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting Request..." : "Request Confirmation Call"}
      </button>
    </form>
  );
}
