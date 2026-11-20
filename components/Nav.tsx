"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(v > 80);
    setHidden(v > 400 && v > prev && !open);
  });

  // Lock scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const go = (href: string) => {
    setOpen(false);
    // Wait a frame so the scroll lock is released before scrolling.
    requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(href, { duration: 1.6 });
      else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: hidden ? 0 : 0.2 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
            solid && !open
              ? "border-b border-line bg-ink/70 backdrop-blur-xl"
              : "border-b border-transparent"
          }`}
        >
          <nav className="container-x flex h-16 items-center justify-between md:h-20" aria-label="Primary">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                go("#top");
              }}
              className="group flex items-center gap-3"
              aria-label="Aerolens, back to top"
            >
              <Image src="/media/logo.png" alt="" width={36} height={36} className="h-9 w-9 -my-1" priority />
              <span className="text-[0.95rem] font-semibold uppercase tracking-[0.32em]">{site.name}</span>
            </a>

            <ul className="hidden items-center gap-9 lg:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative py-2 text-sm text-bone/75 transition-colors hover:text-bone"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 ease-cine group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="hidden rounded-full border border-bone/25 px-5 py-2.5 text-sm transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink sm:inline-flex"
              >
                Let&apos;s talk
              </a>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <span
                  className={`absolute h-px w-5 bg-bone transition-transform duration-500 ease-cine ${open ? "rotate-45" : "-translate-y-[4px]"}`}
                />
                <span
                  className={`absolute h-px w-5 bg-bone transition-transform duration-500 ease-cine ${open ? "-rotate-45" : "translate-y-[4px]"}`}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-2 px-5 pb-10 pt-28 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.href);
                    }}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.06 }}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="display text-[2.6rem]">{item.label}</span>
                    <span className="font-mono text-xs text-mute">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-auto space-y-2 pt-10 text-sm text-mute"
            >
              <a className="block text-bone" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="block" href={`tel:${site.phone}`}>
                {site.phoneDisplay}
              </a>
              <div className="flex gap-5 pt-3">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
