import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Dancing_Script, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Signature from "@/components/Signature";
import { nav, site } from "@/content/site";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-cormorant" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });
const signatureFont = Dancing_Script({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dancing" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sulakshanadharmadhikari.com"),
  title: {
    default: "Sulakshana Dharmadhikari — Floral, Lotus, Butterfly & Nature Paintings | Artist in Pune",
    template: "%s — Sulakshana Dharmadhikari",
  },
  description:
    "Official portfolio of Sulakshana Dharmadhikari (Sulu), a Pune-based contemporary Indian artist renowned for oil-on-canvas floral paintings, lotus ponds, water lilies, butterfly paintings, and nature art.",
  keywords: [
    "Sulakshana Dharmadhikari",
    "Artist Sulu",
    "best floral artists",
    "artists in Pune",
    "best artists in India",
    "butterfly paintings",
    "lotus paintings",
    "nature paintings",
    "water lily paintings",
    "floral oil paintings",
    "contemporary Indian artist",
    "botanical art India",
  ],
  alternates: {
    canonical: "https://sulakshanadharmadhikari.com",
  },
  openGraph: {
    type: "website",
    url: "https://sulakshanadharmadhikari.com",
    title: "Sulakshana Dharmadhikari — Floral, Lotus, Butterfly & Nature Paintings",
    description:
      "Explore original oil-on-canvas floral, lotus pond, butterfly, and nature paintings by Pune-based Indian artist Sulakshana Dharmadhikari.",
    siteName: "Sulakshana Dharmadhikari",
    images: [
      {
        url: "/artworks/lotus-pond-44-size-48x40-with-khushi.jpg",
        width: 1200,
        height: 1011,
        alt: "Lotus Pond XLIV — Oil painting by Sulakshana Dharmadhikari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sulakshana Dharmadhikari — Floral, Lotus, Butterfly & Nature Paintings",
    description:
      "Original oil-on-canvas floral, lotus pond, butterfly, and nature paintings by Pune-based artist Sulakshana Dharmadhikari.",
    images: ["/artworks/lotus-pond-44-size-48x40-with-khushi.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sulakshana Dharmadhikari",
    alternateName: "Sulu",
    jobTitle: "Visual Artist",
    url: "https://sulakshanadharmadhikari.com",
    email: "artistsulu@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411058",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Floral Paintings",
      "Lotus Paintings",
      "Butterfly Paintings",
      "Nature Paintings",
      "Water Lily Paintings",
      "Oil on Canvas",
    ],
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${signatureFont.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header logo={<Signature />} />
        <main>{children}</main>
        <footer className="bg-midnight px-6 py-16 text-ivory md:px-10">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <Signature className="h-12" />
            <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[12px] uppercase tracking-[0.14em]" aria-label="Footer">
              {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          </div>
          <p className="mt-10 text-xs text-ivory/50">Artworks © Sulakshana Dharmadhikari.</p>
        </footer>
      </body>
    </html>
  );
}
