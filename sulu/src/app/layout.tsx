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
  title: { default: "Sulakshana Dharmadhikari — Art inspired by nature", template: "%s — Sulakshana Dharmadhikari" },
  description: site.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${signatureFont.variable}`}>
      <body>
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
