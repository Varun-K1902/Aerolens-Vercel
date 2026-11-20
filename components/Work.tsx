"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { categories, categoryLabel, films, type Category, type Film } from "@/lib/work";
import { Lightbox } from "./Lightbox";
import { LoopVideo } from "./ui/LoopVideo";
import { FadeIn, Kicker, RevealLines } from "./ui/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

function useCanHover() {
  const [can, setCan] = useState(false);
  useEffect(() => setCan(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);
  return can;
}

function FilmCard({ film, index, onOpen }: { film: Film; index: number; onOpen: () => void }) {
  const canHover = useCanHover();
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease }}
      className="sm:max-lg:[&:nth-child(2n)]:mt-16 lg:[&:nth-child(3n+2)]:mt-20"
    >
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        data-cursor="Play"
        className="group block w-full text-left"
        aria-label={`Play ${film.client}: ${film.title}`}
      >
        <motion.div
          initial={{ clipPath: "inset(18% 0% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.3, ease }}
          className="relative aspect-[16/10] overflow-hidden bg-ink-2"
        >
          <motion.div
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-cine group-hover:scale-[1.04]">
              {film.layout === "reel" ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={film.poster}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                  />
                  <div className="absolute inset-y-0 left-1/2 aspect-[9/16] h-full -translate-x-1/2">
                    <LoopVideo
                      src={film.loop}
                      srcMobile={film.loopMobile}
                      poster={film.poster}
                      play={canHover ? hover : "inview"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </>
              ) : (
                <LoopVideo
                  src={film.loop}
                  srcMobile={film.loopMobile}
                  poster={film.poster}
                  play={canHover ? hover : "inview"}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-40" />
          <div className="viewfinder absolute inset-4 opacity-0 transition-opacity duration-500 [--vf-c:rgb(236_232_225/0.8)] group-hover:opacity-100" />
          <span className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-bone/80">
            <span className={`h-1.5 w-1.5 rounded-full ${hover ? "bg-rec" : "bg-bone/50"} transition-colors`} />
            {String(index + 1).padStart(2, "0")}
          </span>
        </motion.div>

        <div className="mt-5 flex items-start justify-between gap-6 border-t border-line pt-4">
          <div>
            <p className="kicker">
              {film.client} · {categoryLabel[film.category]}
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] md:text-2xl">{film.title}</h3>
            <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-mute">{film.summary}</p>
          </div>
          <span
            aria-hidden
            className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bone/20 transition-all duration-500 ease-cine group-hover:border-signal group-hover:bg-signal group-hover:text-ink"
          >
            ▶
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [box, setBox] = useState<number | null>(null);

  const shownFilms = useMemo(() => films.filter((f) => filter === "all" || f.category === filter), [filter]);

  return (
    <section id="work" className="relative bg-ink py-24 md:py-36" aria-labelledby="work-title">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker index="02">Selected work</Kicker>
            <RevealLines
              lines={[
                "Films shot",
                <>
                  from the <em className="font-serif font-normal italic tracking-[-0.02em]">air.</em>
                </>,
              ]}
              className="display mt-6 text-[clamp(2.8rem,7vw,7rem)]"
            />
            <h2 id="work-title" className="sr-only">
              Selected work
            </h2>
          </div>

          <FadeIn>
            <div role="group" aria-label="Filter work by category" className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(c.id)}
                    className={`relative h-11 rounded-full px-5 text-sm transition-colors duration-300 ${
                      active ? "text-ink" : "text-bone/70 hover:text-bone"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-bone"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {!active && <span className="absolute inset-0 rounded-full border border-bone/15" />}
                    <span className="relative">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </FadeIn>
        </div>

        {/* Films */}
        <LayoutGroup>
          <motion.div layout className="mx-auto mt-16 grid max-w-[1400px] grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-24 md:gap-y-20 lg:grid-cols-3 lg:gap-x-8">
            <AnimatePresence mode="popLayout">
              {shownFilms.map((film, i) => (
                <FilmCard key={film.slug} film={film} index={i} onOpen={() => setBox(i)} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <Lightbox
        items={shownFilms}
        index={box}
        onClose={() => setBox(null)}
        onIndex={setBox}
      />
    </section>
  );
}
