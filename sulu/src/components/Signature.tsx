import fs from "node:fs";
import path from "node:path";
import { SIGNATURE_SRC } from "@/content/site";

// Uses the real signature file when present; otherwise an elegant calligraphy wordmark.
export default function Signature({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", SIGNATURE_SRC));
  if (!exists) {
    return (
      <span
        className={`inline-flex items-baseline gap-3 whitespace-nowrap leading-none ${tone === "light" ? "text-ivory" : "text-midnight"} ${className}`}
      >
        <span className="font-sans text-xs uppercase tracking-[0.22em] opacity-80">Artist</span>
        <span className="font-[family-name:var(--font-signature)] text-2xl leading-none tracking-wide md:text-3xl">
          Sulakshana Dharmadhikari
        </span>
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={SIGNATURE_SRC} alt="Sulu" className={`w-auto brightness-0 ${tone === "light" ? "invert" : ""} ${className || "h-8"}`} />;
}
