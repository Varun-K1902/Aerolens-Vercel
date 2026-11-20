"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { FadeIn, Kicker } from "./ui/Reveal";

const statement =
  "I'm Naga Raju, a DGCA certified drone pilot. I fly for photography, videography and inspections, and I bring precision, safety and a keen eye for detail to every frame.";

const facts = [
  { k: "Certification", v: "DGCA certified drone pilot" },
  { k: "Disciplines", v: "Aerial photography, videography & inspections" },
  { k: "Flight", v: "Stabilised aerial & immersive FPV" },
  { k: "Off duty", v: "Hiking and editing" },
];

const ticker = ["Aerial Photography", "Drone Videography", "FPV Fly-throughs", "Real Estate", "Brand Films", "Events", "Live Streaming"];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 85%", "end 45%"] });
  const { scrollYProgress: imgProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgY = useTransform(imgProgress, [0, 1], ["8%", "-8%"]);
  const ringRotate = useTransform(imgProgress, [0, 1], [0, 90]);

  const words = statement.split(" ");

  return (
    <section id="about" className="relative overflow-hidden bg-ink pt-24 md:pt-36" aria-labelledby="about-title">
      {/* Discipline ticker */}
      <div className="relative mb-20 border-y border-line py-5 md:mb-32" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-serif text-3xl italic text-bone/40 md:text-5xl">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-signal not-italic" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-16 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-10">
        {/* Portrait */}
        <div ref={imgRef} className="relative lg:col-span-5">
          <div
            id="pilot-portrait"
            className="relative mx-auto aspect-[4/5] max-w-[520px] overflow-hidden rounded-[2px] bg-ink-2"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgb(242_169_59/0.22),transparent_62%)]" />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-bone) 1px, transparent 1px), linear-gradient(90deg, var(--color-bone) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <motion.div
              style={{ rotate: ringRotate }}
              className="absolute left-[11%] top-[4%] aspect-square w-[78%] rounded-full border border-dashed border-bone/15"
            />
            <motion.div style={{ y: imgY }} className="absolute inset-x-0 bottom-[-6%] top-[6%]">
              <Image
                src="/media/naga-raju.png"
                alt="Naga Raju wearing FPV goggles and holding a drone controller"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-contain object-bottom"
                quality={85}
              />
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2 to-transparent" />
            <div className="viewfinder pointer-events-none absolute inset-4 [--vf-c:rgb(236_232_225/0.35)]" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-bone/60">
              <span>
                Naga Raju
                <br />
                <span className="text-bone/40">Pilot · Aerolens</span>
              </span>
              <span className="text-signal">● FPV</span>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <Kicker index="01">The pilot</Kicker>
          <h2 id="about-title" className="sr-only">
            About Naga Raju
          </h2>
          <p
            ref={textRef}
            className="mt-8 text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.18] tracking-[-0.025em]"
          >
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
          <FadeIn className="mt-8 max-w-xl text-base leading-relaxed text-mute md:text-lg">
            I&apos;m passionate about capturing perspectives you can only find from the sky. Off the clock you&apos;ll
            find me hiking or in the edit. I believe a good balance is what keeps the work creative.
          </FadeIn>

          <dl className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-2">
            {facts.map((f, i) => (
              <FadeIn
                key={f.k}
                delay={i * 0.06}
                className={`border-b border-line py-5 ${i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6"}`}
              >
                <dt className="kicker">{f.k}</dt>
                <dd className="mt-2 text-bone">{f.v}</dd>
              </FadeIn>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
