"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ElementType, ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Masked line-by-line reveal. Lines are passed explicitly so the
 * typography breaks exactly where it was designed to.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view */
  immediate?: boolean;
}) {
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <Tag className={className}>
      <motion.span className="block" initial="hidden" {...trigger}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={`block will-change-transform ${lineClassName ?? ""}`}
              variants={{
                hidden: { y: "108%" },
                show: { y: "0%", transition: { duration: 1.1, ease, delay: delay + i * stagger } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Simple fade-and-rise for supporting content. */
export function FadeIn({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<
  HTMLMotionProps<"div">,
  "children"
>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Section index label, e.g. "02 — Selected Work" */
export function Kicker({ index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return (
    <FadeIn y={10} className={`kicker flex items-center gap-3 ${className ?? ""}`}>
      <span className="text-signal">{index}</span>
      <span className="h-px w-8 bg-line" aria-hidden />
      <span>{children}</span>
    </FadeIn>
  );
}
