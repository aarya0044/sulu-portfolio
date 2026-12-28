"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { sorted } from "@/content/artworks";

export default function HorizontalGallery() {
  const containerRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const list = sorted().slice(0, 10);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const scrollByStep = (dir: -1 | 1) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const step = window.innerHeight * 0.55 * dir;
    window.scrollBy({ top: step, behavior: "smooth" });
    void rect;
  };

  return (
    <section
      ref={containerRef}
      id="gallery"
      className="relative scroll-mt-16 bg-gradient-to-b from-ivory via-powder/15 to-ivory md:h-[240vh]"
    >
      {/* Desktop Sticky Horizontal Experience */}
      <div className="hidden h-screen flex-col justify-between overflow-hidden px-10 pb-10 pt-24 md:sticky md:top-0 md:flex">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-midnight/60">Curated Exhibition</p>
            <h2 className="mt-1 font-display text-5xl font-light">Selected Works</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollByStep(-1)}
              aria-label="Scroll gallery left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight/20 bg-ivory/70 backdrop-blur-sm transition-colors hover:border-midnight"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scrollByStep(1)}
              aria-label="Scroll gallery right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight/20 bg-ivory/70 backdrop-blur-sm transition-colors hover:border-midnight"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <motion.div
          style={reduce ? undefined : { x }}
          className="flex items-center gap-10 py-6"
        >
          {list.map((a, idx) => (
            <article
              key={a.id}
              data-cursor="art"
              className="group flex w-[46vw] max-w-[640px] shrink-0 flex-col"
            >
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-sm border border-midnight/10 bg-ivory/75 p-5 shadow-sm backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.015]">
                <Image
                  src={a.src}
                  alt={a.description}
                  width={a.width}
                  height={a.height}
                  sizes="48vw"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl italic">{a.title}</h3>
                <span className="text-[11px] uppercase tracking-[0.16em] text-midnight/50">0{idx + 1}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-midnight/75">{a.description}</p>
            </article>
          ))}
        </motion.div>

        {/* Horizontal Progress Indicator */}
        <div className="flex items-center gap-4">
          <span className="text-[11px] uppercase tracking-[0.18em] text-midnight/55">Gallery Progress</span>
          <div className="h-[2px] flex-1 overflow-hidden bg-midnight/10">
            <motion.div
              style={reduce ? undefined : { scaleX: progressScale }}
              className="h-full origin-left bg-midnight"
            />
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="px-6 pt-16 md:hidden">
        <p className="text-[11px] uppercase tracking-[0.2em] text-midnight/60">Curated Exhibition</p>
        <h2 className="mt-1 font-display text-4xl font-light">Selected Works</h2>
      </div>
    </section>
  );
}
