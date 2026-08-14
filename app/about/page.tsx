import Image from "next/image";
import portraitImg from "@/assets/dentist-portrait.jpg";

export const metadata = {
  title: "About Dr. Aishwarya | Eternal Smiles Dental Clinic, Maninagar",
  description:
    "Meet the team behind Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad — a women-owned, LGBTQ+ friendly practice rated 5.0 by 152 patients.",
};

export default function About() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:items-start">
      <div>
        <h1 className="text-4xl font-semibold sm:text-5xl text-deep">
          Care that calms first, treats second
        </h1>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          Eternal Smiles Dental Clinic &amp; Implant Center is a women-owned
          practice in Maninagar, Ahmedabad, led by Dr. Aishwarya. Patients
          consistently describe the same experience: everything explained
          clearly before it begins, and treatment that stays pain-free from
          start to finish.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The clinic is clean, well-equipped and built around anxious patients
          as much as routine ones — from a first check-up to full implant
          rehabilitation.
        </p>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            ["5.0★", "Average Google rating"],
            ["152", "Patient reviews"],
            ["Maninagar", "Ahmedabad, Gujarat"],
          ].map(([k, v]) => (
            <div key={v} className="rounded-2xl bg-secondary p-5 border border-border/50">
              <dt className="font-display text-2xl font-semibold text-primary">
                {k}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm text-muted-foreground italic">
          LGBTQ+ friendly · Identifies as women-owned
        </p>
      </div>
      <div className="rounded-3xl overflow-hidden border border-border bg-secondary p-2 shadow-[var(--shadow-soft)]">
        <Image
          src={portraitImg}
          alt="Dr. Aishwarya at Eternal Smiles Dental Clinic"
          className="rounded-2xl object-cover w-full h-auto"
          priority
        />
      </div>
    </div>
  );
}
