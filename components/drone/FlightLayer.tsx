"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { DroneSvg } from "./DroneSvg";

/**
 * The signature drone. It lives in a fixed, pointer-transparent layer and
 * flies a path of waypoints anchored to real section positions, so the
 * route adapts to any content height or viewport. Springs give it inertia;
 * horizontal velocity drives a natural bank into each move.
 */

/**
 * x / y are fractions of the viewport (drone centre), s is scale.
 * y: "land" sets the drone down on the element with id "landing-pad",
 * measured at the very bottom of the page.
 */
type Waypoint = {
  id: string;
  x: number;
  y: number | "land";
  s: number;
  /** Pin to an element instead: ax / ay are fractions of its box, and the drone scrolls with it. */
  anchor?: { el: string; ax: number; ay: number };
};

const PORTRAIT = "pilot-portrait";

const DESKTOP: Waypoint[] = [
  // Hovers just beside the pilot in his portrait, moving with the photo.
  { id: "about", x: 0, y: 0, s: 0.78, anchor: { el: PORTRAIT, ax: 0.84, ay: 0.26 } },
  { id: "work", x: 0.86, y: 0.2, s: 0.66 },
  { id: "services", x: 0.19, y: 0.76, s: 0.72 }, // under the sticky intro column
  { id: "approach", x: 0.88, y: 0.22, s: 0.66 },
  { id: "contact", x: 0.82, y: 0.3, s: 0.9 },
  { id: "footer", x: 0.5, y: "land", s: 0.62 },
];

// Narrow screens: after the hero the drone docks in the empty strip between
// the logo and the menu button, so it never parks on top of body copy.
const COMPACT: Waypoint[] = [
  { id: "about", x: 0, y: 0, s: 0.8, anchor: { el: PORTRAIT, ax: 0.8, ay: 0.24 } },
  { id: "work", x: 0.5, y: 0.045, s: 0.62 },
  { id: "services", x: 0.6, y: 0.045, s: 0.62 },
  { id: "approach", x: 0.5, y: 0.045, s: 0.62 },
  { id: "contact", x: 0.6, y: 0.045, s: 0.62 },
  { id: "footer", x: 0.5, y: "land", s: 0.62 },
];

// Feet sit this far below the drone centre, as a fraction of its width.
const FEET = 0.16;

/** lin: interpolate linearly into this key (used to track an anchored element exactly). */
type Key = { at: number; x: number; y: number; s: number; lin?: boolean };

/** Scroll range over which the drone is pinned beside the portrait (filled by buildPath). */
const anchorSpan = { from: 0, to: 0 };

function buildPath(waypoints: Waypoint[], size: number): Key[] {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const scrollY = window.scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

  const resolveY = (wp: Waypoint): number => {
    if (wp.y !== "land") return wp.y;
    const pad = document.getElementById("landing-pad");
    if (!pad) return 0.5;
    const padTopAtEnd = pad.getBoundingClientRect().top + scrollY - maxScroll;
    return (padTopAtEnd - size * wp.s * FEET - 4) / vh;
  };

  const tops = waypoints.map((wp) => {
    if (wp.id === "top") return 0;
    const el = document.getElementById(wp.id);
    return el ? el.getBoundingClientRect().top + scrollY : null;
  });

  const keys: Key[] = [];
  let last = -Infinity;
  // Positions here are viewport fractions; `lin` marks a key reached linearly.
  const push = (at: number, wp: { x: number; y: number; s: number }, lin = false) => {
    at = Math.min(at, maxScroll);
    const t = Math.max(at, last + 0.5);
    keys.push({ at: t, x: wp.x * vw, y: wp.y * vh, s: wp.s, lin });
    last = t;
  };

  waypoints.forEach((raw, i) => {
    const top = tops[i];
    if (top === null) return;
    const arrive = i === 0 ? 0 : top - vh * 0.35;
    const nextTop = tops.slice(i + 1).find((t) => t !== null) ?? null;
    const depart = nextTop === null ? arrive + vh : nextTop - vh * 0.85;

    // Anchored: the drone's spot is fixed on the element, so it scrolls with it.
    const el = raw.anchor && document.getElementById(raw.anchor.el);
    let at: (scroll: number) => { x: number; y: number; s: number };
    if (raw.anchor && el) {
      const r = el.getBoundingClientRect();
      const half = (size * raw.s) / 2;
      const px = Math.max(half, Math.min(vw - half, r.left + raw.anchor.ax * r.width));
      const pageY = r.top + scrollY + raw.anchor.ay * r.height;
      at = (scroll) => ({ x: px / vw, y: (pageY - scroll) / vh, s: raw.s });
      anchorSpan.from = arrive;
      anchorSpan.to = depart;
    } else {
      const y = resolveY(raw);
      at = () => ({ x: raw.x, y, s: raw.s });
    }

    // Climb a little mid-transit, like a pilot gaining height between shots.
    if (i > 0 && keys.length) {
      const prev = keys[keys.length - 1];
      const midAt = (last + arrive) / 2;
      const to = at(arrive);
      push(midAt, {
        x: (prev.x / vw + to.x) / 2,
        y: Math.max(0.08, Math.min(prev.y / vh, to.y) - 0.07),
        s: Math.min(prev.s, to.s) * 0.92,
      });
    }
    push(arrive, at(arrive));
    push(depart, at(Math.min(depart, maxScroll)), !!raw.anchor);
  });

  return keys;
}

function sample(keys: Key[], at: number): Omit<Key, "at"> {
  if (!keys.length) return { x: 0, y: 0, s: 1 };
  if (at <= keys[0].at) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (at <= b.at) {
      const raw = (at - a.at) / (b.at - a.at);
      const t = b.lin ? raw : raw * raw * (3 - 2 * raw); // smoothstep between shots
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t };
    }
  }
  return keys[keys.length - 1];
}

export function FlightLayer() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState(150);
  const keys = useRef<Key[]>([]);
  const { scrollY } = useScroll();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const ps = useMotionValue(1);
  const spring = { stiffness: 42, damping: 16, mass: 1 };
  const x = useSpring(px, spring);
  const y = useSpring(py, spring);
  const s = useSpring(ps, { stiffness: 60, damping: 20 });

  // Entry flight: the drone arrives from off-screen after the hero settles.
  const ex = useMotionValue(0);
  const ey = useMotionValue(0);
  const tx = useTransform(() => x.get() + ex.get());
  const ty = useTransform(() => y.get() + ey.get());

  // Bank into horizontal motion; nose dips slightly when climbing.
  const vx = useVelocity(tx);
  const bank = useSpring(
    useTransform(vx, (v) => Math.max(-24, Math.min(24, v * 0.018))),
    { stiffness: 120, damping: 18 },
  );

  // Touch piloting (mobile only): while held, the finger drives the drone.
  const [canPilot, setCanPilot] = useState(false);
  const [hint, setHint] = useState(false);
  const piloting = useRef(false);
  const grab = useRef({ dx: 0, dy: 0, id: -1 });
  const returnTimer = useRef<number | undefined>(undefined);
  const flags = useRef({ touch: false, entered: false, dragged: false });

  const update = useCallback(
    (at: number) => {
      // "Drag to fly" shows on touch screens while the drone waits beside the pilot.
      const f = flags.current;
      setHint(f.touch && f.entered && !f.dragged && at >= anchorSpan.from && at <= anchorSpan.to);
      if (piloting.current) return;
      const p = sample(keys.current, at);
      px.set(p.x);
      py.set(p.y);
      ps.set(p.s);
    },
    [px, py, ps],
  );

  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    // Checked directly: the hook can't know the preference during SSR.
    if (reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mq = window.matchMedia("(max-width: 1023px)");

    const recompute = () => {
      const w = window.innerWidth;
      const nextSize = w < 768 ? 100 : w < 1024 ? 116 : w < 1600 ? 176 : 200;
      setSize(nextSize);
      keys.current = buildPath(mq.matches ? COMPACT : DESKTOP, nextSize);
      update(window.scrollY);
    };

    recompute();
    // Park the drone off-screen; it stays hidden through the hero.
    x.jump(px.get());
    y.jump(py.get());
    s.jump(ps.get());
    ex.set(-window.innerWidth * 1.1);
    ey.set(-window.innerHeight * 0.5);
    setReady(true);

    const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    setCanPilot(touch);
    flags.current.touch = touch;
    let hintIn: number | undefined;

    // Fly in once Raju's portrait comes into view, landing just beside him.
    let a1: ReturnType<typeof animate> | undefined;
    let a2: ReturnType<typeof animate> | undefined;
    const tryEnter = () => {
      if (flags.current.entered) return;
      const target = document.getElementById(PORTRAIT) ?? document.getElementById("about");
      if (target && target.getBoundingClientRect().top > window.innerHeight * 0.8) return;
      flags.current.entered = true;
      window.removeEventListener("scroll", tryEnter);
      const opts = { duration: 2.2, ease: [0.25, 0.8, 0.3, 1] as const };
      a1 = animate(ex, 0, opts);
      a2 = animate(ey, 0, opts);
      // Show the hint once it has arrived.
      hintIn = window.setTimeout(() => update(window.scrollY), 2000);
    };
    window.addEventListener("scroll", tryEnter, { passive: true });
    tryEnter();

    const ro = new ResizeObserver(recompute);
    ro.observe(document.body);
    mq.addEventListener("change", recompute);

    return () => {
      a1?.stop();
      a2?.stop();
      window.removeEventListener("scroll", tryEnter);
      ro.disconnect();
      mq.removeEventListener("change", recompute);
      window.clearTimeout(hintIn);
      window.clearTimeout(returnTimer.current);
    };
  }, [reduce, update, x, y, s, px, py, ps, ex, ey]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canPilot) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    window.clearTimeout(returnTimer.current);
    piloting.current = true;
    grab.current = { dx: px.get() - e.clientX, dy: py.get() - e.clientY, id: e.pointerId };
    ps.set(Math.min(1.1, sample(keys.current, window.scrollY).s * 1.1));
    navigator.vibrate?.(10);
    flags.current.dragged = true;
    setHint(false);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!piloting.current || e.pointerId !== grab.current.id) return;
    const m = size * 0.3;
    px.set(Math.max(m, Math.min(window.innerWidth - m, e.clientX + grab.current.dx)));
    py.set(Math.max(m, Math.min(window.innerHeight - m, e.clientY + grab.current.dy)));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== grab.current.id) return;
    grab.current.id = -1;
    // Hover where it was left, then fly back to the scroll path.
    returnTimer.current = window.setTimeout(() => {
      piloting.current = false;
      update(window.scrollY);
    }, 3000);
  };

  // Client-only: nothing renders until the path is measured.
  if (reduce || !ready) return null;


  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <motion.div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`absolute left-0 top-0 will-change-transform ${
          canPilot ? "pointer-events-auto touch-none select-none [-webkit-touch-callout:none]" : ""
        }`}
        style={{
          x: tx,
          y: ty,
          scale: s,
          rotate: bank,
          width: size,
          marginLeft: -size / 2,
          marginTop: -size * 0.23,
        }}
      >
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={{
            y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <DroneSvg className="w-full drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)]" />
        </motion.div>
        {/* Bigger touch target than the drone itself */}
        {canPilot && <span className="absolute -inset-5" />}
        <span
          className={`pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full border border-bone/25 bg-ink/60 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-bone/80 backdrop-blur-sm transition-opacity duration-700 ${
            hint ? "opacity-100" : "opacity-0"
          }`}
        >
          Drag to fly
        </span>
      </motion.div>
    </div>
  );
}
