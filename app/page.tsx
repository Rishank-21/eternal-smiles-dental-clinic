import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, MapPin, MessageCircle, Phone } from "lucide-react";
import clinicImage from "@/assets/clinic-hero.jpg";
import dentistImage from "@/assets/dentist-portrait.jpg";
import { ClinicMap, ReviewGrid, SectionHeading, TreatmentGrid } from "@/components/clinic-sections";
import { Reveal } from "@/components/reveal";
import { CLINIC } from "@/lib/constants";
import { articles } from "@/lib/content";

const F = { fontFamily: "var(--font-body)" } as const;

const articleImages: Record<string, string> = {
  "dental-implants-guide-ahmedabad": "/images/implant-procedure.jpg",
  "root-canal-treatment-guide": "/images/consultation.jpg",
  "dental-crowns-and-bridges": "/images/before-after-2.jpg",
};

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="home-hero">
        <div className="home-hero__image">
          <Image
            src={clinicImage}
            alt="Luxury reception at Eternal Smiles Dental Clinic, Maninagar"
            priority
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div className="home-hero__overlay" />
        </div>
        <div className="section-shell home-hero__content">
          <div className="home-hero__text">
            <h1 style={{ ...F, fontWeight: 300, letterSpacing: "-0.025em", color: "#fff" }}>
              Your smile.<br />Our expertise.
            </h1>
            <p className="home-hero__desc" style={F}>
              Premium dental care in Maninagar, Ahmedabad — from routine check-ups to full smile transformations, with the same gentle, expert touch every visit.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--primary" href="/contact#book">
                <CalendarCheck aria-hidden="true" size={17} />
                Book a slot
              </Link>
              <a className="button button--ghost" href={CLINIC.phoneHref}>
                <Phone aria-hidden="true" size={16} />
                {CLINIC.phone}
              </a>
            </div>
            <p className="home-hero__location" style={F}>
              <MapPin size={15} aria-hidden="true" />
              Rambagh, Maninagar · Ahmedabad, Gujarat
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="stats-bar stats-bar--dark" aria-label="Clinic highlights">
        <div className="stats-bar__item">
          <strong style={F}>5.0★</strong>
          <span style={F}>Google Rating</span>
        </div>
        <div className="stats-bar__item">
          <strong style={F}>150+</strong>
          <span style={F}>Patient Reviews</span>
        </div>
        <div className="stats-bar__item">
          <strong style={F}>10+</strong>
          <span style={F}>Years Experience</span>
        </div>
        <div className="stats-bar__item">
          <strong style={F}>10,000+</strong>
          <span style={F}>Happy Patients</span>
        </div>
      </section>

      {/* ── TREATMENTS ───────────────────────────────────── */}
      <section className="section-shell section-block">
        <Reveal>
          <div className="home-section-head">
            <h2 style={{ ...F, fontWeight: 400 }}>Care for every dental need</h2>
            <Link className="text-link" href="/services" style={F}>
              View all treatments <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <TreatmentGrid limit={3} />
        </Reveal>
      </section>

      {/* ── DOCTOR ───────────────────────────────────────── */}
      <section className="section-block home-doctor">
        <div className="section-shell home-doctor__inner">
          <Reveal className="home-doctor__image">
            <Image
              src={dentistImage}
              alt="Dr. Aishwarya at Eternal Smiles Dental Clinic, Maninagar"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              style={{ objectFit: "cover" }}
            />
          </Reveal>
          <Reveal className="home-doctor__copy" delay={80}>
            <span className="section-label">Meet the dentist</span>
            <h2 style={{ ...F, fontWeight: 400 }}>Understand your options before deciding on treatment.</h2>
            <p style={{ ...F, fontSize: "0.85rem", fontWeight: 600, color: "var(--color-primary)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Dr. Aishwarya · BDS · 10+ Years · 10,000+ Patients
            </p>
            <p style={{ ...F, color: "var(--color-text-body)", lineHeight: 1.75 }}>
              Every visit at Eternal Smiles begins with a thorough examination and an honest conversation. We explain findings clearly, discuss all options, and let you decide at your own pace — no pressure, no rushed decisions.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
              <Link className="button button--primary" href="/contact#book">
                <CalendarCheck size={16} aria-hidden="true" /> Book a consultation
              </Link>
              <Link className="button button--secondary" href="/about" style={F}>
                About the clinic <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────── */}
      <section className="section-shell section-block">
        <Reveal>
          <div className="home-section-head">
            <h2 style={{ ...F, fontWeight: 400 }}>Why patients choose Eternal Smiles</h2>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <div className="feature-grid">
            {[
              { icon: "🦷", title: "Advanced Technology", body: "Digital X-rays, smile design software, and modern implant systems for precise, comfortable treatment." },
              { icon: "🤝", title: "Gentle & Caring", body: "Dr. Aishwarya's team ensures every visit is comfortable — especially for anxious patients." },
              { icon: "✈️", title: "NRI Friendly", body: "Pre-travel consultation, coordinated treatment plans, and follow-up care for patients visiting from abroad." },
              { icon: "💰", title: "Transparent Pricing", body: "No hidden costs. We explain all options and fees before beginning any treatment." },
            ].map((card) => (
              <div className="feature-card" key={card.title}>
                <span className="feature-card__icon" aria-hidden="true">{card.icon}</span>
                <h3 style={{ ...F, fontWeight: 600 }}>{card.title}</h3>
                <p style={{ ...F }}>{card.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── BEFORE / AFTER ───────────────────────────────── */}
      <section className="section-block section-block--soft">
        <div className="section-shell">
          <Reveal>
            <div className="home-section-head">
              <h2 style={{ ...F, fontWeight: 400 }}>Patient smile transformations</h2>
              <Link className="text-link" href="/gallery" style={F}>
                Full gallery <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="home-ba-grid">
              <div className="home-ba-card">
                <div className="home-ba-card__panels">
                  <div className="home-ba-card__panel">
                    <img src="/images/before-after-1.jpg" alt="Before — teeth whitening" width={600} height={400} />
                    <span className="home-ba-label">Before</span>
                  </div>
                  <div className="home-ba-card__panel">
                    <img src="/images/before-after-2.jpg" alt="After — smile transformation" width={600} height={400} />
                    <span className="home-ba-label home-ba-label--after">After</span>
                  </div>
                </div>
                <div className="home-ba-card__caption">
                  <strong style={F}>Teeth Whitening &amp; Veneers</strong>
                  <span style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.88rem" }}>Smile transformation at Eternal Smiles</span>
                </div>
              </div>
              <div className="home-ba-side">
                <img src="/images/patient-smile.jpg" alt="Happy patient at Eternal Smiles dental clinic" width={600} height={400} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────── */}
      <section className="section-shell section-block">
        <Reveal>
          <div className="home-section-head">
            <h2 style={{ ...F, fontWeight: 400 }}>What our patients say</h2>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a className="text-link" href={CLINIC.mapsHref} target="_blank" rel="noreferrer" style={F}>
                All Google reviews <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <ReviewGrid limit={4} />
        </Reveal>
      </section>

      {/* ── NRI SPLIT BANNER ─────────────────────────────── */}
      <section className="home-nri">
        <div className="home-nri__image">
          <img src="/images/consultation.jpg" alt="Digital smile design consultation at Eternal Smiles" width={800} height={600} />
        </div>
        <div className="home-nri__content">
          <span className="section-label" style={{ color: "var(--color-accent)" }}>For NRI Patients</span>
          <h2 style={{ ...F, fontWeight: 400, color: "#fff" }}>Planning dental care during your visit to Ahmedabad?</h2>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.75)", lineHeight: 1.75 }}>
            Share your travel dates before you fly in. We coordinate your assessment, treatment plan, and follow-up care so your time in Ahmedabad is used well.
          </p>
          <ul style={{ ...F, listStyle: "none", padding: 0, margin: "1rem 0 1.5rem", display: "grid", gap: "0.5rem" }}>
            {["Pre-travel WhatsApp consultation", "Comprehensive in-person examination", "Coordinated multi-treatment plans", "Full records for your home dentist"].map((point) => (
              <li key={point} style={{ color: "rgb(255 255 255 / 0.8)", fontSize: "0.95rem", display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                <span style={{ color: "var(--color-accent)", marginTop: "0.1rem" }}>✓</span> {point}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link className="button button--primary" href="/nri-patients">
              Learn more
            </Link>
            <a className="button button--ghost" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
      </section>

      {/* ── BLOG ─────────────────────────────────────────── */}
      <section className="section-block section-block--soft">
        <div className="section-shell">
          <Reveal>
            <div className="home-section-head">
              <h2 style={{ ...F, fontWeight: 400 }}>Know your treatment options</h2>
              <Link className="text-link" href="/blog" style={F}>
                All guides <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="article-grid">
              {articles.slice(0, 3).map((article) => (
                <Link className="article-card blog-article-card" href={`/blog/${article.slug}`} key={article.slug}>
                  <div className="blog-article-card__img">
                    <img
                      src={articleImages[article.slug] ?? "/images/clinic-interior.jpg"}
                      alt={article.title}
                      width={400}
                      height={220}
                    />
                  </div>
                  <div className="blog-article-card__body">
                    <span className="article-card__category" style={F}>{article.category}</span>
                    <p style={{ ...F, fontSize: "0.9rem" }}>{article.description}</p>
                    <span className="text-link" style={{ ...F, marginTop: "auto" }}>
                      Read the guide <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="home-cta">
        <div className="section-shell home-cta__inner">
          <div>
            <h2 style={{ ...F, fontWeight: 400, color: "#fff" }}>Ready for a smile you&apos;re proud of?</h2>
            <p style={{ ...F, color: "rgb(255 255 255 / 0.75)", maxWidth: "36rem", lineHeight: 1.75 }}>
              Book a consultation with Dr. Aishwarya today. Open Monday to Saturday, 9 am to 9 pm.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
            <Link className="button button--primary" href="/contact#book">
              <CalendarCheck size={17} aria-hidden="true" /> Book a slot
            </Link>
            <a className="button button--ghost" href={CLINIC.phoneHref}>
              <Phone size={16} aria-hidden="true" /> Call now
            </a>
            <a className="button button--ghost" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── MAP ──────────────────────────────────────────── */}
      <section className="section-shell section-block">
        <Reveal>
          <SectionHeading title="Visit Eternal Smiles in Maninagar" plain />
          <ClinicMap />
        </Reveal>
      </section>
    </>
  );
}
