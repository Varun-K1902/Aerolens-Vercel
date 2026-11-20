"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import { categoryLabel, type Film } from "@/lib/work";

type Item = Film;

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: Item[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const lenis = useLenis();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndex((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  // Latest handlers, so the effect below only runs on open/close.
  const handlers = useRef({ onClose, step });
  useEffect(() => {
    handlers.current = { onClose, step };
  });

  // Scroll lock, focus management and keyboard controls.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handlers.current.onClose();
      else if (e.key === "ArrowRight") handlers.current.step(1);
      else if (e.key === "ArrowLeft") handlers.current.step(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.documentElement.style.overflow = "";
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, lenis]);

  const title = item ? `${item.client} · ${item.title}` : "";

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          ref={dialogRef}
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/96 backdrop-blur-md"
        >
          {/* Top bar */}
          <div className="container-x flex h-16 shrink-0 items-center justify-between gap-4 md:h-20">
            <p className="font-mono text-xs tabular-nums tracking-[0.2em] text-mute">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              onClick={onClose}
              className="flex h-11 items-center gap-3 rounded-full border border-bone/20 px-5 text-sm transition-colors hover:border-bone"
            >
              Close <span aria-hidden>✕</span>
            </button>
          </div>

          {/* Media */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full w-full max-w-6xl items-center justify-center"
              >
                <video
                  key={item.full}
                  src={item.full}
                  poster={item.poster}
                  controls
                  autoPlay
                  playsInline
                  className={`max-h-full rounded-[2px] bg-black object-contain ${
                    item.layout === "reel" ? "h-full w-auto max-w-full" : "w-full"
                  }`}
                />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  onClick={() => step(-1)}
                  aria-label="Previous"
                  className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-ink/50 transition-colors hover:border-bone md:left-6 md:flex"
                >
                  ←
                </button>
                <button
                  onClick={() => step(1)}
                  aria-label="Next"
                  className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-ink/50 transition-colors hover:border-bone md:right-6 md:flex"
                >
                  →
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="container-x flex shrink-0 flex-col gap-4 py-6 md:flex-row md:items-end md:justify-between md:py-8">
            <div className="max-w-2xl">
              <p className="kicker">{categoryLabel[item.category]}</p>
              <p className="mt-2 text-xl font-medium tracking-tight md:text-2xl">{title}</p>
<p className="mt-2 text-sm leading-relaxed text-mute">{item.summary}</p>
            </div>
            <div className="flex items-center gap-3">
              {items.length > 1 && (
                <div className="flex gap-2 md:hidden">
                  <button onClick={() => step(-1)} aria-label="Previous" className="h-11 w-11 rounded-full border border-bone/20">
                    ←
                  </button>
                  <button onClick={() => step(1)} aria-label="Next" className="h-11 w-11 rounded-full border border-bone/20">
                    →
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
