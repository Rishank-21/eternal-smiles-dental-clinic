import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, Phone } from "lucide-react";
import clinicImage from "@/assets/clinic-hero.jpg";
import dentistImage from "@/assets/dentist-portrait.jpg";
import { ClinicMap, ReviewGrid, SectionHeading, TreatmentGrid } from "@/components/clinic-sections";
import { CLINIC } from "@/lib/constants";
import { articles } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="section-shell hero__grid">
          <div className="hero__content">
            <h1>
              Dentistry that puts <span>your comfort first.</span>
            </h1>
            <p className="hero__description">
              At Eternal Smiles, we explain your options clearly and plan dental
              care around your needs, from a routine check-up to implant
              treatment.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href={CLINIC.phoneHref}>
                <Phone aria-hidden="true" size={17} />
                Call {CLINIC.phone}
              </a>
              <Link className="button button--secondary" href="/services">
                Explore treatments
              </Link>
            </div>
            <p className="hero__location">
              <MapPin aria-hidden="true" size={18} />
              <span>Rambagh, Maninagar · Ahmedabad, Gujarat</span>
            </p>
          </div>
          <div className="hero__media">
            <Image
              src={clinicImage}
              alt="Treatment room at Eternal Smiles Dental Clinic in Maninagar"
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="section-shell trust-strip" aria-label="Clinic information">
        <div className="trust-item">
          <MapPin aria-hidden="true" size={19} />
          <span><strong>Maninagar, Ahmedabad</strong>Near Jagabhai Park</span>
        </div>
        <div className="trust-item">
          <Clock3 aria-hidden="true" size={19} />
          <span><strong>Monday to Saturday</strong>9 am–9 pm · Sunday closed</span>
        </div>
        <div className="trust-item">
          <Phone aria-hidden="true" size={19} />
          <span><strong>Speak with the clinic</strong>{CLINIC.phone}</span>
        </div>
      </section>

      <section className="section-shell stats-bar" aria-label="Clinic highlights">
        <div className="stats-bar__item">
          <strong>5★</strong>
          <span>Google Rating</span>
        </div>
        <div className="stats-bar__item">
          <strong>150+</strong>
          <span>Patient Reviews</span>
        </div>
        <div className="stats-bar__item">
          <strong>10+</strong>
          <span>Years Experience</span>
        </div>
        <div className="stats-bar__item">
          <strong>10,000+</strong>
          <span>Happy Patients</span>
        </div>
      </section>

      <section className="section-shell section-block">
        <SectionHeading
          title="Care for everyday needs and more complex concerns"
          description="Explore treatment information, then speak with the dentist about what may suit your teeth and health."
        />
        <TreatmentGrid limit={3} />
        <p className="section-heading__description space-top">
          <Link className="text-link" href="/services">
            View all treatments <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </p>
      </section>

      <section className="section-block section-block--soft">
        <div className="section-shell split-layout">
          <div className="split-copy">
            <h2>Understand your options before deciding on treatment.</h2>
            <p>
              Led by Dr. Aishwarya, Eternal Smiles is a women-owned dental
              practice in Maninagar. The team aims to make each visit welcoming,
              explain the next steps and give you room to ask questions.
            </p>
            <Link className="text-link" href="/about">
              About the clinic <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="portrait-frame">
            <Image
              src={dentistImage}
              alt="Dr. Aishwarya at Eternal Smiles Dental Clinic"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="section-shell section-block">
        <SectionHeading
          title="Why patients choose Eternal Smiles"
          description="Compassionate care, modern technology, and complete transparency."
        />
        <div className="feature-grid">
          <div className="feature-card">
            <span className="feature-card__icon">🦷</span>
            <h3>Advanced Technology</h3>
            <p>Digital X-rays, smile design software, and modern implant systems for precise, comfortable treatment.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">💚</span>
            <h3>Gentle &amp; Caring</h3>
            <p>Dr. Aishwarya&apos;s team ensures every visit is as comfortable as possible, especially for anxious patients.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">✈️</span>
            <h3>NRI Friendly</h3>
            <p>Pre-travel consultation, treatment coordination, and follow-up care designed for patients visiting from abroad.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">💰</span>
            <h3>Transparent Pricing</h3>
            <p>No hidden costs. We explain all options and costs before beginning any treatment.</p>
          </div>
        </div>
      </section>

      <section className="section-shell section-block">
        <SectionHeading
          title="Real patient results"
          description="Before and after treatment at Eternal Smiles Dental Clinic."
        />
        <div className="before-after-grid">
          <div className="before-after-card">
            <img
              src="/images/before-after-1.jpg"
              alt="Before and after teeth whitening at Eternal Smiles Ahmedabad"
              width={600}
              height={400}
            />
          </div>
          <div className="before-after-card">
            <img
              src="/images/before-after-2.jpg"
              alt="Before and after smile transformation at Eternal Smiles"
              width={600}
              height={400}
            />
          </div>
        </div>
        <p className="space-top">
          <Link className="text-link" href="/gallery">
            View full patient gallery <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </p>
      </section>

      <section className="section-block section-block--soft">
        <div className="section-shell">
          <div className="section-heading">
            <h2>Experiences shared by patients</h2>
            <p className="section-heading__description">
              ⭐⭐⭐⭐⭐ Rated 5 stars by patients across Maninagar and Ahmedabad.
              Read their feedback below or visit the clinic&apos;s Google profile.
            </p>
          </div>
          <ReviewGrid limit={2} />
          <p className="space-top">
            <a className="text-link" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
              View the Google Maps profile <ArrowRight aria-hidden="true" size={16} />
            </a>
            {" · "}
            <Link className="text-link" href="/testimonials">
              More patient feedback
            </Link>
          </p>
        </div>
      </section>

      <section className="section-shell section-block">
        <div className="nri-panel">
          <div>
            <h2>Planning dental care during a visit to Ahmedabad?</h2>
            <p>
              Share your travel dates and treatment questions with the clinic.
              The dentist can discuss an assessment and explain what may be
              possible after reviewing your dental history.
            </p>
            <Link className="button button--primary" href="/nri-patients">
              Explore NRI patient care
            </Link>
          </div>
          <ul className="nri-panel__points">
            <li>Discuss your goals before you travel</li>
            <li>Arrange an in-person examination</li>
            <li>Review treatment steps and follow-up needs</li>
          </ul>
        </div>
      </section>

      <section className="section-block section-block--soft">
        <div className="section-shell">
          <SectionHeading
            title="Get familiar with common treatments"
            description="Straightforward guides to dental procedures and questions to raise at your appointment."
          />
          <div className="article-grid">
            {articles.slice(0, 3).map((article) => (
              <Link className="article-card" href={`/blog/${article.slug}`} key={article.slug}>
                <span className="article-card__category">{article.category}</span>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <span className="text-link">
                  Read the guide <ArrowRight aria-hidden="true" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="cta-banner"
        style={{backgroundImage: "url('/images/consultation.jpg')"}}
        aria-label="Book a consultation"
      >
        <div className="cta-banner__overlay">
          <h2>Ready for a smile you love?</h2>
          <p>Book a consultation with Dr. Aishwarya today. We&apos;re open Monday to Saturday, 9 am to 9 pm.</p>
          <div className="hero__actions hero__actions--spaced">
            <a className="button button--primary" href="tel:+919998035395">
              <Phone aria-hidden="true" size={17} /> Call Now
            </a>
            <a
              className="button button--secondary"
              href="https://wa.me/919998035395"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <section className="section-shell section-block">
        <SectionHeading
          title="Visit Eternal Smiles in Maninagar"
          description="Near Sardar Patel Hospital and Jagabhai Park, Rambagh, Ahmedabad."
        />
        <ClinicMap />
      </section>

      <section className="section-shell section-block">
        <div className="nri-panel">
          <div>
            <h2>Talk with the clinic about your next step.</h2>
            <p>
              Call to ask about appointments, treatment options or directions
              to the Maninagar clinic.
            </p>
          </div>
          <a className="button button--primary" href={CLINIC.phoneHref}>
            <Phone aria-hidden="true" size={17} />
            Call {CLINIC.phone}
          </a>
        </div>
      </section>
    </>
  );
}
