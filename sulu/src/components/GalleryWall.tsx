"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { sorted } from "@/content/artworks";

export default function GalleryWall() {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [inRoom, setInRoom] = useState(true);
  const [visibleCount, setVisibleCount] = useState(6);
  const list = sorted();
  const visibleList = list.slice(0, visibleCount);
  const hasMore = visibleCount < list.length;

  const go = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length]
  );

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  const cur = open === null ? null : list[open];
  const meta = cur ? [cur.medium, cur.dimensions, cur.year].filter(Boolean).join(" · ") : "";
  const featured = list[featuredIdx];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-powder/15 to-ivory px-6 py-20 md:px-10 md:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-midnight/60">Curated Exhibition</p>
            <h2 className="mt-2 font-display text-4xl font-light md:text-6xl">Selected Works</h2>
          </div>
          <p className="text-[12px] uppercase tracking-[0.14em] text-midnight/60">All Works · {list.length}</p>
        </div>

        {/* Prominent Featured Painting + In-Room Interior Preview */}
        <div className="mt-12 grid items-center gap-8 rounded-sm border border-midnight/10 bg-ivory/65 p-4 shadow-sm backdrop-blur-md sm:p-5 md:grid-cols-12 md:p-8">
          <div className="min-w-0 md:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.18em] text-midnight/55">
                {inRoom ? "Interior Preview" : "Canvas View"}
              </span>
              <div className="inline-flex rounded-sm border border-midnight/15 bg-ivory/80 p-0.5 text-[11px] uppercase tracking-[0.14em]">
                <button
                  onClick={() => setInRoom(true)}
                  className={`px-3 py-1 transition-colors ${inRoom ? "bg-midnight text-ivory" : "text-midnight/70 hover:text-midnight"}`}
                >
                  In Room
                </button>
                <button
                  onClick={() => setInRoom(false)}
                  className={`px-3 py-1 transition-colors ${!inRoom ? "bg-midnight text-ivory" : "text-midnight/70 hover:text-midnight"}`}
                >
                  Artwork Only
                </button>
              </div>
            </div>

            <div
              onClick={() => setOpen(featuredIdx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setOpen(featuredIdx);
              }}
              className={`group relative aspect-square w-full cursor-pointer overflow-hidden sm:aspect-[4/3] ${
                inRoom ? "bg-[#E5DDD0]" : "flex items-center justify-center bg-midnight/[0.03] p-4"
              }`}
              aria-label={`View ${featured.title} fullscreen`}
            >
              {inRoom && (
                <Image
                  src="/interior-room.jpg"
                  alt=""
                  width={1024}
                  height={1024}
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={featured.id + (inRoom ? "-room" : "-flat")}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className={
                    inRoom
                      ? "absolute left-[26%] top-[16%] z-10 flex h-[46%] w-[48%] items-center justify-center"
                      : "relative z-10 flex h-full w-full items-center justify-center"
                  }
                >
                  <Image
                    src={featured.src}
                    alt={featured.description}
                    width={featured.width}
                    height={featured.height}
                    sizes="(min-width:768px) 50vw, 90vw"
                    className={`max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] ${
                      inRoom ? "drop-shadow-[0_14px_24px_rgba(17,17,17,0.28)]" : ""
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-midnight/75 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 size={12} /> View
              </span>
            </div>
            {inRoom && (
              <p className="mt-2 text-[11px] text-midnight/55">
                * Room preview is for visual reference only; actual painting dimensions may appear larger or smaller in person.
              </p>
            )}
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-6 md:col-span-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-midnight/55">Featured Work</p>
              <h3 className="mt-2 font-display text-3xl font-light italic md:text-4xl">{featured.title}</h3>
              <p className="mt-3 text-base text-midnight/80">{featured.description}</p>
            </div>
            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-midnight/55">Browse Collection</p>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {list.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setFeaturedIdx(idx)}
                    aria-label={`Select ${item.title}`}
                    className={`relative h-16 w-20 shrink-0 overflow-hidden border p-1 transition-all ${
                      idx === featuredIdx
                        ? "border-midnight bg-ivory shadow-sm"
                        : "border-midnight/15 bg-ivory/40 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 3-Column Floating Gallery Grid (2 rows initially) */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleList.map((a, i) => (
            <motion.figure
              key={a.id}
              data-cursor="art"
              animate={{
                opacity: hovered && hovered !== a.id ? 0.55 : 1,
                y: hovered === a.id ? -6 : 0,
              }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => setHovered(a.id)}
              onMouseLeave={() => setHovered(null)}
              className="group flex flex-col"
            >
              <button
                onClick={() => setOpen(i)}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-sm border border-midnight/10 bg-ivory/70 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:border-midnight/30 group-hover:shadow-md"
                aria-label={`View ${a.title}`}
              >
                <Image
                  src={a.src}
                  alt={a.description}
                  width={a.width}
                  height={a.height}
                  sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/70 via-midnight/25 to-transparent px-4 py-3 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-display text-lg italic text-ivory">{a.title}</p>
                </div>
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-display text-xl italic">{a.title}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {list.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() =>
                setVisibleCount((prev) => (hasMore ? Math.min(prev + 9, list.length) : 6))
              }
              className="border border-midnight/25 bg-ivory/80 px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-midnight transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory"
            >
              {hasMore ? `See More (${list.length - visibleCount} remaining)` : "See Less"}
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {cur && (
          <motion.div
            key="viewer"
            role="dialog"
            aria-modal="true"
            aria-label={cur.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-midnight/95 text-ivory backdrop-blur-md"
          >
            <div className="flex justify-end p-4">
              <button onClick={() => setOpen(null)} aria-label="Close">
                <X />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 md:px-24">
              <button className="absolute left-2 md:left-6" onClick={() => go(-1)} aria-label="Previous work">
                <ChevronLeft size={32} />
              </button>
              <motion.div
                key={cur.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="flex h-full w-full items-center justify-center"
              >
                <Image
                  src={cur.src}
                  alt={cur.description}
                  width={cur.width}
                  height={cur.height}
                  sizes="90vw"
                  className="h-full w-auto max-w-full object-contain"
                />
              </motion.div>
              <button className="absolute right-2 md:right-6" onClick={() => go(1)} aria-label="Next work">
                <ChevronRight size={32} />
              </button>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="font-display text-2xl italic">{cur.title}</p>
              <p className="mt-1 text-sm text-ivory/70">{cur.description}</p>
              {meta && <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ivory/50">{meta}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
