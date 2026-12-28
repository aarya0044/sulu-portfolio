"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { sorted } from "@/content/artworks";

export default function HeroSection() {
  const all = sorted();
  const featured = [
    all.find((a) => a.id === "lotus-pond-44-size-48x40-with-khushi") ?? all[0],
    all.find((a) => a.id === "blossom-2-48x26-sold-veda-copy") ?? all[1],
    all.find((a) => a.id === "natures-basket-65-36x72") ?? all[2],
  ];
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || featured.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featured.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [featured.length, reduce]);

  const current = featured[index];

  return (
    <section
      id="home"
      className="relative flex aspect-[4/3] w-full scroll-mt-16 flex-col justify-between overflow-hidden bg-[#121212] text-ivory md:aspect-auto md:min-h-[calc(100vh-4rem)]"
    >
      {/* Full-stage Artwork Slideshow with Seamless Crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.id}
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: 8.5, ease: "easeOut" },
            }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={current.src}
              alt={current.description}
              fill
              priority
              sizes="100vw"
              className="object-contain object-center md:object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/20 to-midnight/30"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls: Title + Gold Dash Indicators (left) & Vertical Scroll Hairline (right) */}
      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-8 md:px-12 md:pb-10">
        <div>
          <motion.p
            key={current.id + "-title"}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-display text-2xl font-light italic tracking-wide text-ivory md:text-4xl"
          >
            {current.title}
          </motion.p>
          <div className="mt-4 flex items-center gap-3" role="tablist" aria-label="Featured artwork slides">
            {featured.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${item.title}`}
                onClick={() => setIndex(i)}
                className={`h-[2px] transition-all duration-500 ${
                  i === index ? "w-12 bg-gold" : "w-7 bg-ivory/35 hover:bg-ivory/70"
                }`}
              />
            ))}
          </div>
        </div>

        <a
          href="#about"
          aria-label="Scroll to About the Artist"
          className="group flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-ivory/70 transition-colors hover:text-gold"
        >
          <span className="[writing-mode:vertical-rl]">Scroll</span>
          <motion.span
            animate={reduce ? undefined : { scaleY: [0.2, 1, 0.2] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="block h-11 w-px origin-top bg-gradient-to-b from-gold to-transparent"
          />
        </a>
      </div>
    </section>
  );
}
