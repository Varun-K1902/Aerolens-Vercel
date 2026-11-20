"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { FadeIn, Kicker, RevealLines } from "./ui/Reveal";

const capabilities = [
  {
    title: "DGCA certified",
    body: "Certified drone pilot under India's Directorate General of Civil Aviation. Every flight is planned and flown with safety first.",
  },
  {
    title: "Stabilised aerial",
    body: "Smooth, controlled aerials for reveals, property overviews and establishing shots, where precision matters more than speed.",
  },
  {
    title: "Immersive FPV",
    body: "First-person flying for continuous fly-throughs that glide through interiors and past displays in a single take.",
  },
  {
    title: "Photo, video & inspection",
    body: "Aerial photography, videography and inspection work, with the same eye for detail across every discipline.",
  },
];

const steps = [
  { n: "01", title: "Brief", body: "We talk through the story, the location and the shots that matter to you." },
  { n: "02", title: "Plan", body: "Site, airspace and safety are checked and the flight is planned before take-off." },
  { n: "03", title: "Fly", body: "Precise aerial and FPV passes, flown to capture each planned moment." },
  { n: "04", title: "Deliver", body: "Footage and stills, ready for your edit, campaign or launch." },
];

export function Approach() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" className="relative overflow-hidden bg-ink py-24 md:py-36" aria-labelledby="approach-title">
      <div className="container-x">
        <Kicker index="04">Flight deck</Kicker>
        <h2 id="approach-title" className="sr-only">
          Capabilities and approach
        </h2>
        <RevealLines
          lines={[
            "Precision is",
            <>
              the <em className="font-serif font-normal italic tracking-[-0.02em]">quiet</em> part
            </>,
            "of the craft.",
          ]}
          className="display mt-6 max-w-[16ch] text-[clamp(2.8rem,6.5vw,6.5rem)]"
        />

        {/* Capabilities */}
        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.08} className="group relative bg-ink p-7 md:p-8">
              <span className="font-mono text-[0.65rem] tracking-[0.2em] text-dim">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-10 text-xl font-medium tracking-[-0.02em] md:mt-16 md:text-2xl">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{c.body}</p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-cine group-hover:scale-x-100" />
            </FadeIn>
          ))}
        </div>

        {/* Process */}
        <div className="mt-24 grid gap-12 lg:mt-36 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker">How a shoot runs</p>
            <FadeIn className="mt-5 max-w-sm text-base leading-relaxed text-mute">
              A simple, transparent process, from the first message to the final file.
            </FadeIn>
          </div>
          <ol ref={ref} className="relative lg:col-span-7 lg:col-start-6">
            <span className="absolute bottom-2 left-[0.4rem] top-2 w-px bg-line" aria-hidden />
            <motion.span
              style={{ scaleY: fill }}
              className="absolute bottom-2 left-[0.4rem] top-2 w-px origin-top bg-signal"
              aria-hidden
            />
            {steps.map((s, i) => (
              <FadeIn key={s.n} delay={i * 0.05} className="relative pb-12 pl-12 last:pb-0">
                <span className="absolute left-0 top-1.5 h-[0.85rem] w-[0.85rem] rounded-full border border-signal bg-ink" />
                <span className="font-mono text-xs text-signal">{s.n}</span>
                <h3 className="mt-1 text-2xl font-medium tracking-[-0.02em] md:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-md text-mute">{s.body}</p>
              </FadeIn>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
