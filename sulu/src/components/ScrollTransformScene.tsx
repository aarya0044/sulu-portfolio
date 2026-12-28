"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { sorted } from "@/content/artworks";

export default function ScrollTransformScene() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const artwork = sorted()[3] ?? sorted()[0];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.15, 0.55], [0.82, 1.04]);
  const textOpacity = useTransform(scrollYProgress, [0.22, 0.48], [0.25, 1]);
  const textX = useTransform(scrollYProgress, [0.22, 0.52], [28, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-sage/20 via-powder/20 to-sage/20 px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12">
        <motion.div
          style={reduce ? undefined : { scale }}
          className="md:col-span-7"
        >
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-sm border border-midnight/10 bg-ivory/70 p-4 shadow-md backdrop-blur-sm">
            <Image
              src={artwork.src}
              alt={artwork.description}
              width={artwork.width}
              height={artwork.height}
              sizes="(min-width:768px) 55vw, 90vw"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { opacity: textOpacity, x: textX }}
          className="md:col-span-5"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-midnight/60">Botanical Study</p>
          <h2 className="mt-2 font-display text-4xl font-light italic md:text-5xl">{artwork.title}</h2>
          <p className="mt-4 text-lg text-midnight/80">{artwork.description}</p>
          <p className="mt-6 text-sm text-midnight/60">
            Layered colour, quiet reflection, and organic rhythm—each canvas invites the viewer to pause and step inside nature.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
