import type { Metadata } from "next";
import { Barlow_Condensed, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { business } from "@/config/business";

const display = Barlow_Condensed({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://princee090800-cell.github.io/classmates-gaming-studio"),
  title: { default: "Classmates Gaming Studio — Game On. Together. | PC Gaming Cafe, Bhayandar East", template: "%s | Classmates Gaming Studio" },
  description:
    "Classmates Gaming Studio, Bhayandar East — well-maintained PC gaming setups, PS5 sessions and squad gaming in Jesal Park and Indralok, Mira Bhayandar. Rated 5.0 on Google. Book your session.",
  keywords: ["gaming cafe in Bhayandar", "gaming zone in Bhayandar East", "gaming studio near Jesal Park", "PC gaming cafe Mira Bhayandar", "Classmates Gaming Studio", "group gaming Bhayandar"],
  openGraph: {
    type: "website",
    siteName: "Classmates Gaming Studio",
    images: [{ url: "/images/social-preview.webp", width: 1200, height: 630, alt: "Classmates Gaming Studio — Game On. Together." }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Classmates Gaming Studio",
  description: "PC gaming studio and gaming cafe in Bhayandar East, Mira Bhayandar — PC gaming, PS5 sessions and group gaming.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 1, Excellency Building, A-Wing, Old Raviraj Complex, Jesal Park, Bhayandar East",
    addressLocality: "Mira Bhayandar",
    addressRegion: "Maharashtra",
    postalCode: "401105",
    addressCountry: "IN",
  },
  telephone: "+91-86551-66496",
  url: business.googleListing,
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", bestRating: "5" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <link rel="icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg`} type="image/svg+xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-navy focus:text-warmwhite focus:px-4 focus:py-2">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
