import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eternal Smiles Dental Clinic & Implant Center",
  description:
    "Gentle, precise dentistry in Maninagar, Ahmedabad for implants, root canals, crowns and composite fillings.",
  formatDetection: {
    telephone: false,
  },
};

import { SiteHeader, SiteFooter } from "@/components/next-chrome";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
