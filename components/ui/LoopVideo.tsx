"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  srcMobile?: string;
  poster: string;
  className?: string;
  /**
   * "inview" – plays while on screen, pauses off screen.
   * boolean  – controlled (e.g. play on hover).
   */
  play?: "inview" | boolean;
  /** Load eagerly (hero); everything else waits until needed. */
  eager?: boolean;
};

/**
 * Muted, looping, inline video that never downloads until it is needed
 * and never plays while off screen. Mobile gets a lighter encode.
 */
export function LoopVideo({ src, srcMobile, poster, className, play = "inview", eager }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const start = () => {
      video.preload = "auto";
      video.play().catch(() => {
        /* Autoplay blocked (e.g. data saver) – the poster stays visible. */
      });
    };
    const stop = () => video.pause();

    if (typeof play === "boolean") {
      if (play) start();
      else stop();
      return;
    }

    if (reduce) return; // Poster only; no ambient motion.

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "120px 0px", threshold: 0.15 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [play]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      autoPlay={eager}
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    >
      {srcMobile && <source src={srcMobile} type="video/mp4" media="(max-width: 767px)" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
