"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const MAX_ALT = 120;

/** Site-wide scroll-linked altitude readout + pitch ladder. */
export function AltitudeHud() {
  const altRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress: p } = useScroll();
  const ladderY = useTransform(p, [0, 1], ["0%", "-40%"]);
  const opacity = useTransform(p, [0, 0.03], [0, 1]);

  useMotionValueEvent(p, "change", (v) => {
    if (altRef.current) {
      altRef.current.textContent = String(Math.round(Math.min(1, Math.max(0, v)) * MAX_ALT)).padStart(3, "0");
    }
  });

  return (
    <motion.div style={{ opacity }} className="pointer-events-none fixed inset-0 z-20" aria-hidden>
      <div className="absolute right-5 top-1/2 hidden h-[46vh] -translate-y-1/2 overflow-hidden sm:block md:right-10">
        <motion.div style={{ y: ladderY }} className="flex flex-col gap-5">
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} className="flex items-center justify-end gap-2 font-mono text-[0.6rem] text-bone/50">
              {i % 4 === 0 && <span>{String(i * 5).padStart(3, "0")}</span>}
              <span className={`h-px bg-bone/50 ${i % 4 === 0 ? "w-6" : "w-3"}`} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-bone/70 md:bottom-8 md:left-10">
        <span className="text-signal">Alt</span> <span ref={altRef} className="tabular-nums">000</span> m
      </div>
    </motion.div>
  );
}
