"use client";

import { motion } from "motion/react";
import { services } from "@/lib/services";
import { FadeIn, Kicker, RevealLines } from "./ui/Reveal";

export function Services() {
  return (
    <section id="services" className="relative bg-ink-2 py-24 md:py-36" aria-labelledby="services-title">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Kicker index="03">Services</Kicker>
            <h2 id="services-title" className="sr-only">
              Services
            </h2>
            <RevealLines
              lines={[
                "What I",
                <>
                  fly <em className="font-serif font-normal italic tracking-[-0.02em]">for.</em>
                </>,
              ]}
              className="display mt-6 text-[clamp(2.8rem,6vw,6rem)]"
            />
            <FadeIn className="mt-8 max-w-sm text-base leading-relaxed text-mute">
              From property launches to live broadcasts, every brief gets the same thing: a planned flight, a safe
              operation and footage that earns its place in the edit.
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <a href="#contact" className="group inline-flex items-center gap-3 text-sm">
                <span className="border-b border-signal pb-1">Discuss your project</span>
                <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </a>
            </FadeIn>
          </div>
        </div>

        <ol className="lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6">
          {services.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-t border-line last:border-b"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-700 ease-cine group-hover:scale-x-100"
              />
              <div className="grid grid-cols-[3rem_1fr] gap-x-4 py-7 md:grid-cols-[4rem_1fr_auto] md:py-8">
                <span className="pt-1 font-mono text-xs text-dim transition-colors duration-500 group-hover:text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] transition-transform duration-700 ease-cine group-hover:translate-x-2 md:text-[1.75rem]">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-mute md:text-base">{s.body}</p>
                </div>
                <span
                  aria-hidden
                  className="hidden self-center text-xl text-dim transition-all duration-700 ease-cine group-hover:-rotate-45 group-hover:text-bone md:block"
                >
                  →
                </span>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
