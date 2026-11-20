"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { DroneSvg } from "./drone/DroneSvg";
import { LoopVideo } from "./ui/LoopVideo";
import { RevealLines } from "./ui/Reveal";
import { Timecode } from "./ui/Timecode";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
      aria-label="Introduction"
    >
      {/* Footage */}
      <motion.div className="absolute inset-0" style={{ y: videoY, scale: videoScale }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          <LoopVideo
            src="/media/video/drone-intro.mp4"
            srcMobile="/media/video/drone-intro-m.mp4"
            poster="/media/posters/drone-intro.webp"
            eager
            className="h-full w-full object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Grade: keep footage visible, protect type */}
      <div className="absolute inset-0 bg-ink/35" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,rgb(8_9_10/0.75)_28%,transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(8_9_10/0.6)_100%)]" />
      <div className="grain absolute inset-0 overflow-hidden" />

      {/* Viewfinder HUD */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease, delay: 0.5 }}
        className="viewfinder pointer-events-none absolute inset-x-4 bottom-4 top-20 md:inset-x-8 md:bottom-8 md:top-24"
        aria-hidden
      >
        <div className="absolute left-4 top-4 flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-bone/80 md:left-5 md:top-5">
          <span className="h-2 w-2 animate-blink rounded-full bg-rec" />
          <span>Rec</span>
          <Timecode className="text-bone/60" />
        </div>
        <div className="absolute right-4 top-4 hidden font-mono text-[0.68rem] uppercase tracking-[0.2em] text-bone/60 sm:block md:right-5 md:top-5">
          Aerolens / AL-01
        </div>
        {/* Centre reticle */}
        <div className="absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 md:block">
          <span className="absolute left-1/2 top-0 h-full w-px bg-bone/25" />
          <span className="absolute left-0 top-1/2 h-px w-full bg-bone/25" />
        </div>
      </motion.div>

      {/* Static drone for reduced-motion users (the flying one is disabled) */}
      <div className="pointer-events-none absolute right-[12%] top-[28%] hidden w-36 motion-reduce:block" aria-hidden>
        <DroneSvg still className="w-full" />
      </div>

      {/* Copy */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="container-x relative z-10 flex h-full flex-col justify-end pb-24 md:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.5 }}
          className="kicker mb-6 flex items-center gap-3 text-bone/70"
        >
          <span className="h-px w-8 bg-signal" />
          Aerial cinematography · DGCA certified pilot
        </motion.p>

        <RevealLines
          as="h1"
          immediate
          delay={0.6}
          stagger={0.12}
          className="display max-w-[14ch] text-[clamp(2.4rem,6.6vw,6.9rem)]"
          lines={[
            "The world",
            <>
              tells a <em className="font-serif font-normal italic tracking-[-0.02em] text-signal">different</em>
            </>,
            "story from above.",
          ]}
        />

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.35 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#work"
              className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-bone px-7 text-sm font-medium text-ink transition-colors duration-300 hover:bg-signal"
            >
              Explore my work
              <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex h-13 items-center justify-center rounded-full border border-bone/30 px-7 text-sm font-medium backdrop-blur-sm transition-colors duration-300 hover:border-bone hover:bg-bone/10"
            >
              Let&apos;s work together
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        aria-hidden
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="flex flex-col items-center gap-3"
        >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-bone/50">Scroll to fly</span>
        <span className="relative h-10 w-px overflow-hidden bg-bone/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-bone"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
          />
        </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
