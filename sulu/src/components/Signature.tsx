import fs from "node:fs";
import path from "node:path";
import { SIGNATURE_SRC } from "@/content/site";

// Uses the real signature file when present; otherwise an elegant calligraphy wordmark.
export default function Signature({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", SIGNATURE_SRC));
  if (!exists) {
    return (
      <span
        className={`inline-flex items-baseline gap-2 whitespace-nowrap leading-none sm:gap-3 ${tone === "light" ? "text-ivory" : "text-midnight"} ${className}`}
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.2em] opacity-80 sm:text-xs sm:tracking-[0.22em]">Artist</span>
        <span className="font-[family-name:var(--font-signature)] text-lg leading-none tracking-wide sm:text-2xl md:text-3xl">
          Sulakshana Dharmadhikari
        </span>
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={SIGNATURE_SRC} alt="Sulu" className={`w-auto brightness-0 ${tone === "light" ? "invert" : ""} ${className || "h-8"}`} />;
}
