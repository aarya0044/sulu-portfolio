"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "link" | "art">("default");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 360, damping: 28 });
  const sy = useSpring(y, { stiffness: 360, damping: 28 });

  useEffect(() => {
    if (reduce || typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='art']")) {
        setVariant("art");
      } else if (target.closest("a, button")) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  const size = variant === "art" ? 64 : variant === "link" ? 36 : 14;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        backgroundColor: variant === "art" ? "rgba(17,17,17,0.85)" : "rgba(17,17,17,0.12)",
        borderColor: variant === "art" ? "rgba(246,241,233,0.4)" : "rgba(17,17,17,0.45)",
      }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden items-center justify-center rounded-full border backdrop-blur-[2px] md:flex"
    >
      {variant === "art" && (
        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-ivory">View</span>
      )}
    </motion.div>
  );
}
