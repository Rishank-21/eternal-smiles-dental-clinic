import type { Metadata } from "next";
import "./globals.css";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL("https://eternalsmilesahmedabad.com"),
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
import { WhatsAppFab } from "@/components/whatsapp-fab";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <WhatsAppFab />
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

