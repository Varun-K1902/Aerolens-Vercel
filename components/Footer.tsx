"use client";

import { motion } from "motion/react";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden border-t border-line bg-ink pt-16 md:pt-24">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-sm text-lg leading-relaxed text-bone/80">
              {site.tagline}. Aerial and FPV cinematography by {site.pilot}.
            </p>
            <a
              href="#top"
              className="group mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute hover:text-bone"
            >
              <span className="transition-transform duration-500 ease-cine group-hover:-translate-y-1" aria-hidden>
                ↑
              </span>
              Back to top
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="kicker">Index</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-bone/80 transition-colors hover:text-signal">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="kicker">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bone/80 transition-colors hover:text-signal"
                  >
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="text-bone/80 transition-colors hover:text-signal">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, which doubles as the drone's landing pad */}
      <div id="landing-pad" className="mt-16 md:mt-24">
      <motion.p
        aria-hidden
        initial={{ y: "35%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="display select-none whitespace-nowrap text-center text-[21vw] leading-[0.78] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(236_232_225/0.18)]"
      >
        AEROLENS
      </motion.p>
      </div>

      <div className="container-x flex flex-col gap-2 border-t border-line py-6 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-dim sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>All footage shot by {site.name}</p>
      </div>
    </footer>
  );
}
