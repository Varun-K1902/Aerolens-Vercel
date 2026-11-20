"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Lenis smooth scrolling + global Motion config.
 * Users who prefer reduced motion get native scrolling and Motion's
 * reduced-motion mode (transforms are skipped, opacity is kept).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {reduce ? (
        children
      ) : (
        <ReactLenis
          root
          options={{
            lerp: 0.09,
            anchors: { offset: 0, duration: 1.6 },
            // Let the lightbox and menu scroll natively
            prevent: (node) => node.closest?.("[data-lenis-prevent]") !== null,
          }}
        >
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
