"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { AppointmentForm } from "@/components/appointment-form";

export function BookingDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="mt-12 inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 font-semibold text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-primary/95 transition-all duration-200 cursor-pointer border-none outline-none">
          Book an Appointment Now
        </button>
      </DialogTrigger>
      <DialogContent className="w-[92vw] max-w-[450px] rounded-3xl bg-card border border-border shadow-lg p-6 focus:outline-none">
        <AppointmentForm onSuccess={() => setTimeout(() => setIsOpen(false), 5000)} />
      </DialogContent>
    </Dialog>
  );
}
