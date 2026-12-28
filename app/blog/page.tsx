import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dental Health Guides — Ahmedabad",
  description:
    "Expert dental health guides covering implants, root canal, whitening, veneers, gum disease and cosmetic dentistry from Eternal Smiles Dental Clinic, Maninagar, Ahmedabad.",
  keywords: [
    "dental implants Ahmedabad guide",
    "root canal treatment Maninagar",
    "teeth whitening Ahmedabad",
    "dental veneers Ahmedabad",
    "gum disease treatment Ahmedabad",
    "cosmetic dentist Maninagar",
    "dental crowns Ahmedabad",
    "best dentist Ahmedabad",
    "oral health tips Ahmedabad",
    "NRI dental treatment India",
  ],
  openGraph: {
    title: "Dental Health Guides | Eternal Smiles Dental Clinic, Ahmedabad",
    description:
      "Clear, honest guides to dental treatments from Eternal Smiles in Maninagar, Ahmedabad.",
    type: "website",
  },
};

const F = { fontFamily: "var(--font-body)" } as const;

const categoryColors: Record<string, string> = {
  "Dental Implants": "#0d756e",
  "Root Canal": "#8b5a2b",
  "Crowns & Bridges": "#6b4f9e",
  "Cosmetic Dentistry": "#c05080",
  "Gum Care": "#2b7a3d",
};

const articleImages: Record<string, string> = {
  "dental-implants-guide-ahmedabad": "/images/implant-procedure.jpg",
  "root-canal-treatment-guide": "/images/consultation.jpg",
  "dental-crowns-and-bridges": "/images/before-after-2.jpg",
  "teeth-whitening-guide-ahmedabad": "/images/before-after-1.jpg",
  "dental-veneers-guide": "/images/patient-smile.jpg",
  "gum-disease-treatment-ahmedabad": "/images/before-after-1.jpg",
};

export default function BlogPage() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      {/* Hero */}
      <div className="services-hero">
        <div className="section-shell">
          <span className="section-label" style={{ color: "rgb(255 255 255 / 0.55)" }}>
            Dental Health Guides
          </span>
          <h1 style={{ ...F, fontWeight: 400, letterSpacing: "-0.02em", color: "#fff", marginBottom: "1rem" }}>
            Know your treatment options
          </h1>
          <p style={{ ...F, color: "rgb(255 255 255 / 0.72)", maxWidth: "40rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Honest, practical guides to dental treatments written by the team at Eternal Smiles Dental Clinic, Maninagar, Ahmedabad. Use these to prepare for your consultation — not as a substitute for one.
          </p>
        </div>
      </div>

      <div className="page-shell">

        {/* Featured article */}
        <Link className="blog-featured" href={`/blog/${featured.slug}`} style={{ marginTop: "2.5rem", display: "block" }}>
          <div className="blog-featured__img">
            <img
              src={articleImages[featured.slug] ?? "/images/clinic-interior.jpg"}
              alt={featured.title}
              width={1200}
              height={500}
            />
          </div>
          <div className="blog-featured__body">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <span className="blog-category-pill" style={{ background: categoryColors[featured.category] ?? "var(--color-primary)" }}>
                {featured.category}
              </span>
              {"readTime" in featured && (
                <span style={{ ...F, fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                  {(featured as typeof featured & { readTime?: string }).readTime}
                </span>
              )}
            </div>
            <h2 style={{ ...F, fontWeight: 500, marginBottom: "0.6rem" }}>{featured.title}</h2>
            <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.98rem", marginBottom: "1rem" }}>
              {featured.description}
            </p>
            <span className="text-link" style={F}>
              Read the guide <ArrowRight aria-hidden="true" size={16} />
            </span>
          </div>
        </Link>

        {/* SEO intro paragraph */}
        <div className="blog-seo-intro">
          <p style={F}>
            Our dental health library covers the most common questions patients ask before treatment. From understanding{" "}
            <Link href="/blog/dental-implants-guide-ahmedabad" style={{ color: "var(--color-primary)" }}>dental implants in Ahmedabad</Link>{" "}
            to learning about{" "}
            <Link href="/blog/teeth-whitening-guide-ahmedabad" style={{ color: "var(--color-primary)" }}>teeth whitening</Link>,{" "}
            <Link href="/blog/dental-veneers-guide" style={{ color: "var(--color-primary)" }}>veneers</Link>, and{" "}
            <Link href="/blog/gum-disease-treatment-ahmedabad" style={{ color: "var(--color-primary)" }}>gum disease treatment</Link> —
            each guide is written to help you ask better questions at your appointment with Dr. Aishwarya at{" "}
            <strong>Eternal Smiles Dental Clinic, Maninagar</strong>.
          </p>
        </div>

        {/* Article grid */}
        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ ...F, fontWeight: 400, marginBottom: "1.5rem", fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)" }}>
            All guides
          </h2>
          <div className="article-grid">
            {rest.map((article) => (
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
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem" }}>
                    <span className="blog-category-pill" style={{ background: categoryColors[article.category] ?? "var(--color-primary)" }}>
                      {article.category}
                    </span>
                    {"readTime" in article && (
                      <span style={{ ...F, fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                        {(article as typeof article & { readTime?: string }).readTime}
                      </span>
                    )}
                  </div>
                  <h3 style={{ ...F, fontWeight: 500, marginBottom: "0.5rem", fontSize: "1rem" }}>{article.title}</h3>
                  <p style={{ ...F, color: "var(--color-text-body)", fontSize: "0.88rem" }}>{article.description}</p>
                  <span className="text-link" style={{ ...F, marginTop: "auto" }}>
                    Read <ArrowRight aria-hidden="true" size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="nri-panel" style={{ marginBottom: "1rem" }}>
          <div>
            <h2 style={{ ...F, fontWeight: 400 }}>Ready to book a consultation?</h2>
            <p style={F}>
              These guides are general information. For advice specific to your teeth, book an appointment at Eternal Smiles Dental Clinic in Maninagar, Ahmedabad.
            </p>
            <Link className="button button--primary" href="/contact#book" style={{ marginTop: "0.75rem", display: "inline-flex" }}>
              Book an appointment
            </Link>
          </div>
          <div>
            <h3 style={{ ...F, fontWeight: 600, marginBottom: "0.5rem" }}>Topics covered</h3>
            <ul style={{ ...F, color: "var(--color-text-body)", fontSize: "0.9rem", paddingLeft: "1.25rem", display: "grid", gap: "0.3rem" }}>
              <li>Dental Implants in Maninagar</li>
              <li>Root Canal Treatment</li>
              <li>Crowns &amp; Bridges</li>
              <li>Teeth Whitening Ahmedabad</li>
              <li>Porcelain &amp; Composite Veneers</li>
              <li>Gum Disease &amp; Periodontal Care</li>
            </ul>
          </div>
        </div>

      </div>
    </>
  );
}
