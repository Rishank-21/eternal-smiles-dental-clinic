import type { Metadata } from "next";
import "./globals.css";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: "Eternal Smiles Dental Clinic | Maninagar, Ahmedabad",
    template: "%s | Eternal Smiles Dental Clinic",
  },
  description:
    "Eternal Smiles Dental Clinic & Implant Center in Maninagar, Ahmedabad — expert dental implants, cosmetic dentistry, root canal treatment, teeth whitening, crowns, and smile makeovers. NRI patients welcome. Near Jagabhai Park, Rambagh.",
  keywords: [
    "dentist in Maninagar",
    "dental clinic in Maninagar Ahmedabad",
    "dental implants Ahmedabad",
    "root canal treatment Ahmedabad",
    "cosmetic dentist Ahmedabad",
    "dentist in Ahmedabad",
    "dental clinic Maninagar",
    "teeth whitening Ahmedabad",
    "dental crowns Ahmedabad",
    "gum treatment Ahmedabad",
    "NRI dental care India",
    "dental implants Maninagar",
    "affordable dentist Ahmedabad",
    "best dentist near Jagabhai Park",
    "smile makeover Ahmedabad",
    "dental clinic near Sardar Patel Hospital",
    "invisible braces Ahmedabad",
  ],
  formatDetection: {
    telephone: false,
  },
};

import { SiteHeader, SiteFooter } from "@/components/next-chrome";

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.name,
  telephone: CLINIC.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "1, Sanidhya, Opp. Sardar Patel Hospital, Near Jagabhai Park, Rambagh, Maninagar",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380008",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 09:00-21:00",
  hasMap: CLINIC.mapsHref,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <a
          href="https://wa.me/919998035395"
          target="_blank"
          rel="noreferrer"
          className="whatsapp-fab"
          aria-label="Chat on WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.41A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.952 7.952 0 0 1-4.056-1.11l-.29-.173-3.027.857.864-2.952-.19-.302A7.96 7.96 0 0 1 4 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8zm4.406-5.845c-.242-.121-1.433-.707-1.655-.787-.222-.08-.384-.121-.545.121-.162.242-.625.787-.766.949-.14.161-.282.182-.524.06-.242-.12-1.023-.377-1.948-1.202-.72-.643-1.206-1.436-1.347-1.678-.141-.242-.015-.373.106-.494.109-.108.242-.283.363-.424.121-.141.161-.242.242-.404.08-.162.04-.303-.02-.424-.06-.121-.545-1.313-.747-1.797-.197-.472-.397-.408-.545-.415l-.464-.008a.892.892 0 0 0-.645.302c-.222.242-.847.828-.847 2.019 0 1.191.867 2.342.988 2.504.12.161 1.706 2.605 4.134 3.653.578.249 1.028.398 1.38.51.579.185 1.106.159 1.523.097.464-.069 1.433-.586 1.635-1.152.202-.565.202-1.05.141-1.152-.06-.101-.222-.162-.464-.283z"/>
          </svg>
        </a>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
