"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { AppointmentForm } from "@/components/appointment-form";

export function BookingDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button type="button" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/85 active:scale-[0.98]">Book an appointment <ArrowUpRight className="h-4 w-4" /></button>
      </DialogTrigger>
      <DialogContent className="w-[92vw] max-w-[470px] rounded-[1.75rem] border border-border bg-card p-5 shadow-[var(--shadow-soft)] focus:outline-none sm:p-7">
        <AppointmentForm onSuccess={() => setTimeout(() => setIsOpen(false), 5000)} />
      </DialogContent>
    </Dialog>
  );
}
