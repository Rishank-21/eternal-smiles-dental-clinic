import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Dental Care for NRI Patients",
  description:
    "Planning dental treatment during a visit to Ahmedabad? Discuss implants, crowns and restorative care with Eternal Smiles in Maninagar.",
  keywords: [
    "NRI dental treatment Ahmedabad",
    "dental tourism Ahmedabad",
    "dental implants Ahmedabad",
    "full mouth dental treatment Ahmedabad",
    "dentist for NRI patients India",
  ],
};

const travelMessage =
  "Hello Eternal Smiles, I am planning a visit to Ahmedabad and would like to discuss dental treatment options.";

export default function NriPatientsPage() {
  return (
    <div className="page-shell">
      <div className="before-after-card" style={{marginBottom: '2.5rem', aspectRatio: '16/6'}}>
        <img
          src="/images/consultation.jpg"
          alt="Doctor showing digital smile design to NRI patient at Eternal Smiles"
          width={1200}
          height={450}
          style={{width:'100%', height:'100%', objectFit:'cover', display:'block', borderRadius:'1rem'}}
        />
      </div>
      <header className="page-intro">
        <h1>Plan a dental consultation around your visit</h1>
        <p className="page-intro__description">
          If you are travelling to Ahmedabad and considering dental implants,
          crowns or restorative treatment, contact the clinic before your trip.
          A dentist needs to examine you before confirming suitability, timing
          or a treatment plan.
        </p>
        <div className="hero__actions hero__actions--spaced">
          <a
            className="button button--primary"
            href={`${CLINIC.whatsappHref}?text=${encodeURIComponent(travelMessage)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" size={17} />
            Ask about a visit
          </a>
          <a className="button button--secondary" href={CLINIC.phoneHref}>
            <Phone aria-hidden="true" size={17} />
            Call the clinic
          </a>
        </div>
      </header>

      <section className="section-block">
        <div className="section-heading">
          <h2>Discuss your goals with the dentist</h2>
          <p className="section-heading__description">
            These treatments may involve multiple appointments and follow-up.
            The dentist can explain what is suitable after reviewing your
            records and completing an in-person examination.
          </p>
        </div>
        <div className="treatment-grid">
          <article className="treatment-card">
            <p className="treatment-card__index">01</p>
            <h3>Dental implants</h3>
            <p>
              Ask about replacing one or more missing teeth, planning steps and
              the healing and restoration stages.
            </p>
            <Link className="text-link" href="/services#dental-implants">
              Implant treatment details <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </article>
          <article className="treatment-card">
            <p className="treatment-card__index">02</p>
            <h3>Crowns and bridges</h3>
            <p>
              Discuss restorations for a weakened tooth or a gap, including the
              condition of supporting teeth and material choices.
            </p>
            <Link className="text-link" href="/services#crowns-and-bridges">
              Crown and bridge details <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </article>
          <article className="treatment-card">
            <p className="treatment-card__index">03</p>
            <h3>Full-mouth rehabilitation</h3>
            <p>
              For several dental concerns, ask about a complete assessment and
              staged plan. Options depend on your oral and general health.
            </p>
            <Link className="text-link" href="/contact">
              Ask about an assessment <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </article>
        </div>
      </section>

      <section className="section-block section-block--soft">
        <div className="section-shell">
          <div className="section-heading">
            <h2>Three steps for a more informed first visit</h2>
            <p className="section-heading__description">
              Start the conversation before you travel, then confirm the
              treatment plan with an in-person dental assessment.
            </p>
          </div>
          <div className="step-list">
            <article className="step-card">
              <h2>Share your questions</h2>
              <p>
                Tell the clinic your travel dates, main concerns and which
                records or recent dental images you already have.
              </p>
            </article>
            <article className="step-card">
              <h2>Attend an examination</h2>
              <p>
                Your dentist will assess your mouth and discuss findings,
                treatment choices, risks and likely follow-up.
              </p>
            </article>
            <article className="step-card">
              <h2>Plan with time for follow-up</h2>
              <p>
                Ask how many visits may be needed and whether healing or later
                reviews could extend beyond your stay.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="content-card">
          <h2>Before you book travel for treatment</h2>
          <p>
            Dental treatment plans and healing times vary. Do not rely on a
            remote message or photograph alone to confirm a procedure or
            outcome. Ask the clinic what can be assessed during your visit and
            how follow-up can be arranged.
          </p>
          <p>
            Eternal Smiles is in Maninagar, Ahmedabad, near Sardar Patel
            Hospital and Jagabhai Park.
          </p>
          <Link className="text-link" href="/contact">
            Find the clinic and contact details <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Frequently asked questions</h2>
          <p className="section-heading__description">
            Common questions from patients planning dental care during a visit to Ahmedabad.
          </p>
        </div>
        <div className="faq-list">
          <details>
            <summary>Can I get a treatment plan before I travel?</summary>
            <p>
              The clinic can discuss your concerns and goals remotely, but a confirmed treatment
              plan requires an in-person examination and may need dental imaging. Contact the
              clinic with your records before your trip.
            </p>
          </details>
          <details>
            <summary>How many visits does a dental implant take?</summary>
            <p>
              Implant treatment typically involves at least two stages — placement and the final
              crown — with a healing period in between. The total number of visits depends on your
              individual case and oral health.
            </p>
          </details>
          <details>
            <summary>What if I need follow-up care after I return home?</summary>
            <p>
              Ask the clinic about follow-up options before you start treatment. For some
              procedures, local follow-up with a dentist in your home country may be needed.
              The clinic can advise on what records and instructions to take with you.
            </p>
          </details>
          <details>
            <summary>Is dental treatment in Ahmedabad significantly cheaper?</summary>
            <p>
              Treatment costs in India can be lower than in many Western countries, but quality
              and suitability matter more than cost alone. Ask the clinic for a written cost
              estimate during your consultation.
            </p>
          </details>
          <details>
            <summary>Do you offer payment in foreign currency?</summary>
            <p>
              Contact the clinic directly to discuss payment options. The clinic can advise on
              accepted payment methods at the time of your appointment.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
