"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { CLINIC } from "@/lib/constants";

const navigation = [
  { href: "/services", label: "Treatments" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Our team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/nri-patients", label: "NRI care" },
  { href: "/blog", label: "Guides" },
  { href: "/contact", label: "Contact" },
] as const;

const mobileNavigation = [
  ...navigation.filter((i) => i.href !== "/contact"),
  { href: "/testimonials", label: "Patient stories" },
  { href: "/contact", label: "Contact & location" },
] as const;

/* Drawer rendered via portal directly into document.body */
function MobileDrawer({
  isOpen,
  onClose,
  pathname,
}: {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="mobile-nav-wrap" role="dialog" aria-modal="true" aria-label="Navigation menu">
      {/* Backdrop */}
      <button
        type="button"
        className="mobile-nav__backdrop"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        {/* Header row */}
        <div className="mobile-nav__header">
          <span>Menu</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="mobile-nav__close">
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {/* Links */}
        {mobileNavigation.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            onClick={onClose}
            className={pathname === item.href ? "is-active" : undefined}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <span>{item.label}</span>
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        ))}

        {/* CTA buttons */}
        <div className="mobile-nav__actions">
          <Link className="button button--primary" href="/contact#book" onClick={onClose}>
            <CalendarCheck aria-hidden="true" size={15} />
            Book a slot
          </Link>
          <a
            className="button button--ghost"
            href={CLINIC.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" size={15} />
            WhatsApp
          </a>
        </div>

        {/* Meta */}
        <p className="mobile-nav__meta">
          Mon–Sat · 9 am–9 pm · Rambagh, Maninagar
        </p>
      </nav>
    </div>,
    document.body
  );
}

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  /* Close on route change */
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  /* Lock body scroll */
  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isOpen]);

  /* Close on Escape */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <header className="site-header">
        <div className="top-bar">
          <span><MapPin aria-hidden="true" size={13} /> Maninagar, Ahmedabad</span>
          <span><Clock3 aria-hidden="true" size={13} /> Mon–Sat 9 am–9 pm</span>
          <a href={CLINIC.phoneHref}>
            <Phone aria-hidden="true" size={13} /> {CLINIC.phone}
          </a>
        </div>

        <div className="site-header__inner">
          <Link href="/" className="brand" onClick={() => setIsOpen(false)} aria-label="Eternal Smiles home">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5.5c-1.6-1.4-3.6-1.8-5.2-.8C4.6 6 4.7 9.4 5.4 12c.5 1.9.8 4.7 2.3 6.5.9 1.1 2 .6 2.3-.7l.8-4.3c.2-1.1 2.2-1.1 2.4 0l.8 4.3c.3 1.3 1.4 1.8 2.3.7 1.5-1.8 1.8-4.6 2.3-6.5.7-2.6.8-6-1.4-7.3-1.6-1-3.6-.6-5.2.8Z" />
              </svg>
            </span>
            <span className="brand__text">
              <span className="brand__name">Eternal Smiles</span>
              <span className="brand__descriptor">Dental &amp; Implant Center</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className={pathname === item.href ? "is-active" : undefined}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/contact#book" className="button button--primary button--compact header-book">
              <CalendarCheck aria-hidden="true" size={15} />
              <span>Book a slot</span>
            </Link>
            <a
              className="button button--secondary button--compact header-call"
              href={CLINIC.phoneHref}
              aria-label={`Call ${CLINIC.phone}`}
            >
              <Phone aria-hidden="true" size={15} />
              <span>Call</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((v) => !v)}
            >
              {isOpen
                ? <X aria-hidden="true" size={22} />
                : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Portal drawer — renders directly in document.body, outside any stacking context */}
      <MobileDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} pathname={pathname} />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">

        <div>
          <Link href="/" className="brand brand--footer">
            <span className="brand__name">Eternal Smiles</span>
            <span className="brand__descriptor">Dental &amp; Implant Center</span>
          </Link>
          <p className="footer-copy" style={{ marginTop: "0.9rem" }}>
            Gentle, precise dentistry in Maninagar, Ahmedabad. Welcoming patients from across India and abroad since 2014.
          </p>
          <p style={{ color: "var(--color-accent)", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1rem" }}>
            ⭐⭐⭐⭐⭐ Rated 5.0 · 150+ Google reviews
          </p>
          <div className="footer-actions">
            <Link className="button button--primary button--compact" href="/contact#book">
              <CalendarCheck aria-hidden="true" size={15} /> Book a slot
            </Link>
            <a className="button button--ghost button--compact" href={CLINIC.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={15} /> WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-links">
            <li><Link href="/services">Dental treatments</Link></li>
            <li><Link href="/team">Meet the dentist</Link></li>
            <li><Link href="/gallery">Patient gallery</Link></li>
            <li><Link href="/testimonials">Patient feedback</Link></li>
            <li><Link href="/blog">Dental guides</Link></li>
            <li><Link href="/nri-patients">NRI patient visits</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Treatments</h2>
          <ul className="footer-links">
            <li><Link href="/services#dental-implants">Dental Implants</Link></li>
            <li><Link href="/services#root-canal-treatment">Root Canal</Link></li>
            <li><Link href="/services#crowns-and-bridges">Crowns &amp; Bridges</Link></li>
            <li><Link href="/services#cosmetic-dentistry">Cosmetic Dentistry</Link></li>
            <li><Link href="/services#teeth-cleaning-and-gum-care">Teeth Cleaning</Link></li>
            <li><Link href="/services#tooth-coloured-fillings">Tooth Fillings</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Find the clinic</h2>
          <p className="footer-copy footer-copy--address">
            <MapPin aria-hidden="true" size={15} />
            <span>{CLINIC.address}</span>
          </p>
          <p className="footer-copy">
            <a href={CLINIC.phoneHref} style={{ color: "var(--color-accent)", fontWeight: 500 }}>
              {CLINIC.phone}
            </a>
            <br />Mon–Sat 9 am – 9 pm
            <br /><span style={{ color: "rgb(255 255 255 / 0.4)", fontSize: "0.85rem" }}>Closed Sundays</span>
          </p>
          <a className="footer-map-link" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
            Open in Google Maps →
          </a>
        </div>

      </div>

      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} Eternal Smiles Dental Clinic &amp; Implant Center · Maninagar, Ahmedabad</p>
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          <Link href="/privacy-policy" style={{ color: "rgb(255 255 255 / 0.4)", fontSize: "0.8rem", fontFamily: "var(--font-body)", textDecoration: "none" }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: "rgb(255 255 255 / 0.4)", fontSize: "0.8rem", fontFamily: "var(--font-body)", textDecoration: "none" }}>Terms of Use</Link>
          <span style={{ color: "rgb(255 255 255 / 0.25)", fontSize: "0.8rem", fontFamily: "var(--font-body)" }}>Information on this site does not replace a dental examination.</span>
        </div>
      </div>
    </footer>
  );
}
