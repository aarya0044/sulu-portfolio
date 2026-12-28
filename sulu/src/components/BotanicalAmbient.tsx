"use client";
import { motion, useReducedMotion } from "framer-motion";

const petals = [
  { id: "p1", left: "8%", top: "18%", size: 14, color: "bg-blush/35", delay: 0, dur: 14 },
  { id: "p2", left: "84%", top: "24%", size: 11, color: "bg-sage/40", delay: 2.5, dur: 17 },
  { id: "p3", left: "16%", top: "52%", size: 12, color: "bg-powder/35", delay: 4, dur: 16 },
  { id: "p4", left: "90%", top: "68%", size: 15, color: "bg-blush/30", delay: 1.5, dur: 15 },
  { id: "p5", left: "46%", top: "82%", size: 10, color: "bg-lavender/35", delay: 3, dur: 18 },
];

export default function BotanicalAmbient() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size * 1.35 }}
          className={`absolute rounded-[70%_30%_70%_30%] blur-[0.4px] ${p.color}`}
          animate={{
            y: [0, -24, 10, 0],
            x: [0, 14, -10, 0],
            rotate: [0, 22, -14, 0],
            opacity: [0.35, 0.75, 0.45, 0.35],
          }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Occasional delicate butterfly */}
      <motion.svg
        viewBox="0 0 36 28"
        className="absolute right-[12%] top-[36%] h-7 w-7 text-midnight/20"
        animate={{
          x: [0, -32, 18, 0],
          y: [0, -18, 12, 0],
          rotate: [-6, 8, -4, -6],
          opacity: [0.25, 0.55, 0.3, 0.25],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          fill="currentColor"
          d="M18 14c-3-6-11-10-14-6-2 3 1 8 6 9-4 2-6 6-3 8 3 2 8-2 11-8 3 6 8 10 11 8 3-2 1-6-3-8 5-1 8-6 6-9-3-4-11 0-14 6z"
        />
      </motion.svg>
    </div>
  );
}
