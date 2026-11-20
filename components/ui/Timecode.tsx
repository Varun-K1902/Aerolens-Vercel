"use client";

import { useEffect, useRef } from "react";

/** Running SMPTE-style timecode (24 fps), updated without React re-renders. */
export function Timecode({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let raf = 0;
    let lastFrame = -1;
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = (now: number) => {
      const total = Math.floor(((now - start) / 1000) * 24);
      if (total !== lastFrame && ref.current) {
        lastFrame = total;
        const f = total % 24;
        const s = Math.floor(total / 24);
        ref.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      00:00:00:00
    </span>
  );
}
