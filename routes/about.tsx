import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/dentist-portrait.jpg";

const portraitImage = typeof portrait === "string" ? portrait : portrait.src;

const title = "About Dr. Aishwarya | Eternal Smiles Dental Clinic, Maninagar";
const description =
  "Meet the team behind Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad — a women-owned, LGBTQ+ friendly practice rated 5.0 by 152 patients.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:items-start">
      <div>
        <h1 className="text-4xl font-semibold sm:text-5xl">
          Care that calms first, treats second
        </h1>
        <p className="mt-6 text-muted-foreground">
          Eternal Smiles Dental Clinic &amp; Implant Center is a women-owned
          practice in Maninagar, Ahmedabad, led by Dr. Aishwarya. Patients
          consistently describe the same experience: everything explained
          clearly before it begins, and treatment that stays pain-free from
          start to finish.
        </p>
        <p className="mt-4 text-muted-foreground">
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
            <div key={v} className="rounded-2xl bg-secondary p-5">
              <dt className="font-display text-2xl font-semibold text-primary">
                {k}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm text-muted-foreground">
          LGBTQ+ friendly · Identifies as women-owned
        </p>
      </div>
      <img
        src={portraitImage}
        alt="Dr. Aishwarya at Eternal Smiles Dental Clinic"
        width={912}
        height={1104}
        loading="lazy"
        className="rounded-3xl object-cover shadow-[var(--shadow-soft)]"
      />
    </div>
  );
}
