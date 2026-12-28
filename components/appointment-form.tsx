"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Pencil,
  Sparkles,
} from "lucide-react";
import { CLINIC } from "@/lib/constants";

const treatments = [
  "Dental implants",
  "Root canal treatment",
  "Crowns and bridges",
  "Tooth-coloured fillings",
  "Teeth cleaning and gum care",
  "Cosmetic dentistry",
  "General check-up",
];

type SlotGroup = {
  name: string;
  hint: string;
  slots: { value: string; label: string }[];
};

const slotGroups: SlotGroup[] = [
  {
    name: "Morning",
    hint: "9 am – 12 pm",
    slots: [
      { value: "9:00 am", label: "9:00 am" },
      { value: "10:00 am", label: "10:00 am" },
      { value: "11:00 am", label: "11:00 am" },
      { value: "12:00 pm", label: "12:00 pm" },
    ],
  },
  {
    name: "Afternoon",
    hint: "12 – 4 pm",
    slots: [
      { value: "1:00 pm", label: "1:00 pm" },
      { value: "2:00 pm", label: "2:00 pm" },
      { value: "3:00 pm", label: "3:00 pm" },
      { value: "4:00 pm", label: "4:00 pm" },
    ],
  },
  {
    name: "Evening",
    hint: "4 – 9 pm",
    slots: [
      { value: "5:00 pm", label: "5:00 pm" },
      { value: "6:00 pm", label: "6:00 pm" },
      { value: "7:00 pm", label: "7:00 pm" },
      { value: "8:00 pm", label: "8:00 pm" },
    ],
  },
];

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(value: string) {
  if (!value) return "";
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function AppointmentForm({ inline = false }: { inline?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [minDate, setMinDate] = useState("");
  const [error, setError] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  useEffect(() => {
    setMinDate(toIsoDate(new Date()));
  }, []);

  const summaryDate = useMemo(() => formatDate(date), [date]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid phone number with at least 10 digits.");
      return;
    }
    if (!service) {
      setError("Please select a treatment.");
      return;
    }
    if (!date) {
      setError("Please pick a preferred date.");
      return;
    }
    const [year, month, day] = date.split("-").map(Number);
    const chosen = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) {
      setError("Please pick today or a later date.");
      return;
    }
    if (chosen.getDay() === 0) {
      setError("The clinic is closed on Sunday. Please pick Monday to Saturday.");
      return;
    }
    if (!timeSlot) {
      setError("Please choose a time slot.");
      return;
    }

    const message = [
      "Hello Eternal Smiles, I would like to book a slot.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Treatment: ${service}`,
      `Preferred date: ${formatDate(date)}`,
      `Preferred slot: ${timeSlot}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setWhatsAppUrl(`${CLINIC.whatsappHref}?text=${encodeURIComponent(message)}`);
  }

  if (whatsAppUrl) {
    return (
      <div className="appointment-confirmation booking-success" aria-live="polite">
        <span className="booking-success__icon" aria-hidden="true">
          <CheckCircle2 size={30} />
        </span>
        <h3>Your slot request is ready</h3>
        <p>
          Review the details in WhatsApp and send the message to the clinic. Your
          slot is confirmed only after the clinic replies.
        </p>
        <dl className="booking-summary">
          <div>
            <dt>Patient</dt>
            <dd>{name}</dd>
          </div>
          <div>
            <dt>Treatment</dt>
            <dd>{service}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{summaryDate}</dd>
          </div>
          <div>
            <dt>Slot</dt>
            <dd>{timeSlot}</dd>
          </div>
        </dl>
        <div className="booking-success__actions">
          <a
            className="button button--primary"
            href={whatsAppUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" size={17} />
            Open WhatsApp to send
          </a>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setWhatsAppUrl("")}
          >
            <Pencil aria-hidden="true" size={15} />
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className={`appointment-form booking-form${inline ? " appointment-form--inline" : ""}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {!inline && (
        <div>
          <h3>Request an appointment</h3>
          <p>Share your preferred time and send the request to the clinic.</p>
        </div>
      )}

      <div className="appointment-form__row">
        <label>
          Full name
          <input
            autoComplete="name"
            name="name"
            required
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            placeholder="Your name"
          />
        </label>
        <label>
          Phone number
          <input
            autoComplete="tel"
            name="phone"
            required
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setError("");
            }}
            placeholder="+91 98765 43210"
          />
        </label>
      </div>

      <label>
        Treatment
        <select
          name="treatment"
          required
          value={service}
          onChange={(event) => {
            setService(event.target.value);
            setError("");
          }}
        >
          <option value="">Select a treatment</option>
          {treatments.map((treatment) => (
            <option value={treatment} key={treatment}>
              {treatment}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="booking-form__label-row">
          <CalendarDays aria-hidden="true" size={15} />
          Preferred date
        </span>
        <input
          name="date"
          required
          type="date"
          min={minDate || undefined}
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setError("");
          }}
        />
      </label>

      <fieldset className="slot-picker">
        <legend>
          <Clock3 aria-hidden="true" size={15} />
          Choose a time slot
        </legend>
        {slotGroups.map((group) => (
          <div className="slot-picker__group" key={group.name}>
            <p className="slot-picker__heading">
              <strong>{group.name}</strong>
              <span>{group.hint}</span>
            </p>
            <div className="slot-picker__chips" role="group" aria-label={`${group.name} slots`}>
              {group.slots.map((slot) => (
                <button
                  type="button"
                  key={slot.value}
                  className={`slot-chip${timeSlot === slot.value ? " slot-chip--active" : ""}`}
                  aria-pressed={timeSlot === slot.value}
                  onClick={() => {
                    setTimeSlot(slot.value);
                    setError("");
                  }}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </fieldset>

      <label>
        Notes <span className="booking-form__optional">(optional)</span>
        <textarea
          name="notes"
          rows={2}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Tell us about tooth pain or past dental visits"
        />
      </label>

      {error && (
        <p className="booking-form__error" role="alert">
          {error}
        </p>
      )}

      <button className="button button--primary appointment-form__submit" type="submit">
        <Sparkles aria-hidden="true" size={16} />
        Prepare WhatsApp request
      </button>
      <p className="appointment-form__note">
        Your details are not sent until you review and send the WhatsApp message.
      </p>
    </form>
  );
}
