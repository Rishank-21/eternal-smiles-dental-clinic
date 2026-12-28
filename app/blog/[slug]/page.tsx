import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarCheck, Clock, MessageCircle, Phone } from "lucide-react";
import { articles } from "@/lib/content";
import { CLINIC } from "@/lib/constants";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const articleImages: Record<string, string> = {
  "dental-implants-guide-ahmedabad": "/images/implant-procedure.jpg",
  "root-canal-treatment-guide": "/images/consultation.jpg",
  "dental-crowns-and-bridges": "/images/before-after-2.jpg",
  "teeth-whitening-guide-ahmedabad": "/images/before-after-1.jpg",
  "dental-veneers-guide": "/images/patient-smile.jpg",
  "gum-disease-treatment-ahmedabad": "/images/before-after-1.jpg",
};

const categoryColors: Record<string, string> = {
  "Dental Implants": "#0d756e",
  "Root Canal": "#8b5a2b",
  "Crowns & Bridges": "#6b4f9e",
  "Cosmetic Dentistry": "#c05080",
  "Gum Care": "#2b7a3d",
};

function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Dental Health Guide" };
  return {
    title: `${article.title} | Eternal Smiles, Ahmedabad`,
    description: article.description,
    keywords: [
      article.category,
      "dentist Maninagar Ahmedabad",
      "dental clinic Maninagar",
      "Eternal Smiles Dental Clinic",
      article.title,
    ],
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      images: articleImages[slug] ? [{ url: articleImages[slug] }] : undefined,
    },
  };
}

const F = { fontFamily: "var(--font-body)" } as const;

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const img = articleImages[slug];
  const readTime = (article as typeof article & { readTime?: string }).readTime;
  const otherArticles = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const catColor = categoryColors[article.category] ?? "var(--color-primary)";

  return (
    <article>
      {/* Hero */}
      <div className="article-hero">
        {img && (
          <div className="article-hero__img">
            <img src={img} alt={article.title} width={1400} height={600} />
            <div className="article-hero__overlay" />
          </div>
        )}
        <div className="section-shell article-hero__content">
          <Link className="article-hero__back" href="/blog" style={F}>
            <ArrowLeft size={15} aria-hidden="true" /> All dental guides
          </Link>
          <span className="blog-category-pill" style={{ background: catColor, marginBottom: "1rem", display: "inline-block" }}>
            {article.category}
          </span>
          <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.025em", color: "#fff", maxWidth: "20ch", lineHeight: 1.15 }}>
            {article.title}
          </h1>
          {readTime && (
            <span style={{ ...F, display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem", color: "rgb(255 255 255 / 0.65)", marginTop: "0.75rem" }}>
              <Clock size={14} aria-hidden="true" /> {readTime}
            </span>
          )}
        </div>
      </div>

      <div className="page-shell">
        <div className="article-page-layout">

          {/* Main content */}
          <div className="article-page-body">
            {/* Lead paragraph */}
            <p className="article-lead" style={F}>{article.description}</p>

            <p style={{ ...F, fontSize: "1.05rem", lineHeight: 1.85, color: "var(--color-text-body)" }}>
              {article.intro}
            </p>

            {article.sections.map((section, i) => (
              <section key={section.heading} className="article-section">
                <h2 style={{ ...F, fontWeight: 500 }}>{section.heading}</h2>
                <p style={{ ...F, lineHeight: 1.85, color: "var(--color-text-body)" }}>{section.body}</p>
              </section>
            ))}

            {/* Disclaimer */}
            <div className="article-disclaimer">
              <p style={{ ...F, color: "var(--color-text-muted)", fontSize: "0.88rem", fontStyle: "italic", margin: 0 }}>
                This guide contains general information only. For advice specific to your dental health, book an examination at Eternal Smiles Dental Clinic, Maninagar, Ahmedabad.
              </p>
            </div>

            {/* Inline CTA */}
            <div className="article-inline-cta">
              <div>
                <strong style={{ ...F, display: "block", marginBottom: "0.4rem" }}>Ready to book a consultation?</strong>
                <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.92rem", margin: 0 }}>
                  Visit Eternal Smiles in Maninagar, Ahmedabad — open Mon–Sat, 9 am to 9 pm.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", flexShrink: 0 }}>
                <Link className="button button--primary button--compact" href="/contact#book">
                  <CalendarCheck size={15} aria-hidden="true" /> Book a slot
                </Link>
                <a className="button button--secondary button--compact" href={CLINIC.phoneHref} style={F}>
                  <Phone size={15} aria-hidden="true" /> Call
                </a>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="article-page-aside">
            {/* CTA card */}
            <div className="article-aside-card">
              <div className="article-aside-card__head">
                <span style={{ fontSize: "1.5rem" }} aria-hidden="true">🦷</span>
                <div>
                  <strong style={{ ...F, display: "block", fontSize: "0.95rem" }}>Eternal Smiles</strong>
                  <span style={{ ...F, fontSize: "0.82rem", color: "var(--color-text-muted)" }}>Maninagar, Ahmedabad</span>
                </div>
              </div>
              <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1rem" }}>
                Speak with Dr. Aishwarya about this treatment. Same-day slots often available.
              </p>
              <Link className="button button--primary" href="/contact#book" style={{ width: "100%", marginBottom: "0.6rem" }}>
                <CalendarCheck size={15} aria-hidden="true" /> Book a slot
              </Link>
              <a className="button button--secondary" href={CLINIC.phoneHref} style={{ width: "100%", marginBottom: "0.6rem", ...F }}>
                <Phone size={15} aria-hidden="true" /> {CLINIC.phone}
              </a>
              <a className="button button--secondary" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer" style={{ width: "100%", ...F }}>
                <MessageCircle size={15} aria-hidden="true" /> WhatsApp us
              </a>
            </div>

            {/* More guides */}
            <div className="article-aside-card" style={{ marginTop: "1rem" }}>
              <h3 style={{ ...F, fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--color-text-muted)", marginBottom: "1rem" }}>
                More guides
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
                {otherArticles.map((a) => (
                  <li key={a.slug} style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: "0.75rem" }}>
                    <Link href={`/blog/${a.slug}`} style={{ textDecoration: "none" }}>
                      <span className="blog-category-pill" style={{ background: categoryColors[a.category] ?? "var(--color-primary)", marginBottom: "0.4rem", display: "inline-block" }}>
                        {a.category}
                      </span>
                      <p style={{ ...F, fontSize: "0.88rem", color: "var(--color-text)", margin: 0, lineHeight: 1.5 }}>{a.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="text-link" href="/blog" style={{ ...F, marginTop: "0.75rem", display: "inline-flex" }}>
                View all guides <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </aside>

        </div>
      </div>
    </article>
  );
}
