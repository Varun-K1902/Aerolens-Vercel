import { useId } from "react";

/**
 * Front-view quadcopter, drawn to echo the drone in the Aerolens logo.
 * Rotors flicker with a CSS scaleX animation (cheap, compositor-only);
 * nav LEDs blink. `still` renders a motionless version for reduced motion.
 */
export function DroneSvg({ className, still = false }: { className?: string; still?: boolean }) {
  const id = useId().replace(/:/g, "");
  const body = `body-${id}`;
  const lens = `lens-${id}`;
  const glow = `glow-${id}`;

  const rotor = (cx: number, cy: number, w: number, dur: number, delay: number) => (
    <g>
      <ellipse cx={cx} cy={cy} rx={w / 2} ry={2.6} fill="#ece8e1" opacity={still ? 0 : 0.13} />
      <rect
        x={cx - w / 2}
        y={cy - 1.1}
        width={w}
        height={2.2}
        rx={1.1}
        fill="#cfcac2"
        opacity={0.85}
        className={still ? undefined : "animate-rotor origin-center [transform-box:fill-box]"}
        style={still ? undefined : { animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
      />
      <rect x={cx - 2.5} y={cy - 1.5} width={5} height={3} rx={1.2} fill="#5a5e64" />
    </g>
  );

  return (
    <svg viewBox="0 0 240 110" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4f56" />
          <stop offset="0.45" stopColor="#2a2d32" />
          <stop offset="1" stopColor="#141619" />
        </linearGradient>
        <radialGradient id={lens} cx="0.35" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#9fd0ff" />
          <stop offset="0.35" stopColor="#2b5c8a" />
          <stop offset="1" stopColor="#05070a" />
        </radialGradient>
        <filter id={glow} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Rear arms + motors (further away: higher, narrower) */}
      <g stroke="#1c1f22" strokeWidth={5} strokeLinecap="round">
        <line x1={102} y1={46} x2={58} y2={37} />
        <line x1={138} y1={46} x2={182} y2={37} />
      </g>
      <rect x={52} y={30} width={12} height={9} rx={2.5} fill="#24272b" />
      <rect x={176} y={30} width={12} height={9} rx={2.5} fill="#24272b" />
      {rotor(58, 29, 54, 0.12, -0.03)}
      {rotor(182, 29, 54, 0.115, -0.07)}

      {/* Landing legs */}
      <g stroke="#2b2e33" strokeWidth={3} strokeLinecap="round" fill="none">
        <path d="M102 64 L93 92" />
        <path d="M138 64 L147 92" />
        <path d="M84 92 H101" />
        <path d="M139 92 H156" />
      </g>

      {/* Front arms + motors */}
      <g stroke="#2a2d31" strokeWidth={7} strokeLinecap="round">
        <line x1={96} y1={54} x2={28} y2={47} />
        <line x1={144} y1={54} x2={212} y2={47} />
      </g>
      <rect x={20} y={38} width={16} height={13} rx={3.5} fill="#33373c" />
      <rect x={204} y={38} width={16} height={13} rx={3.5} fill="#33373c" />
      {rotor(28, 37, 74, 0.1, 0)}
      {rotor(212, 37, 74, 0.105, -0.05)}

      {/* Nav LEDs */}
      <g className={still ? undefined : "animate-blink"}>
        <circle cx={28} cy={54} r={5} fill="#ff4436" filter={`url(#${glow})`} opacity={0.8} />
        <circle cx={28} cy={54} r={1.8} fill="#ffb3ab" />
      </g>
      <g className={still ? undefined : "animate-blink"} style={{ animationDelay: "-0.8s" }}>
        <circle cx={212} cy={54} r={5} fill="#3dff8e" filter={`url(#${glow})`} opacity={0.7} />
        <circle cx={212} cy={54} r={1.8} fill="#c4ffd9" />
      </g>

      {/* Body shell */}
      <path
        d="M88 45 Q90 34 104 32 L136 32 Q150 34 152 45 L156 58 Q156 66 146 67 L94 67 Q84 66 84 58 Z"
        fill={`url(#${body})`}
      />
      <path d="M100 34.5 Q120 31.5 140 34.5" stroke="#8a8f96" strokeWidth={1} fill="none" opacity={0.6} />
      {/* Signature amber stripe */}
      <rect x={108} y={40} width={24} height={2.5} rx={1.25} fill="#f2a93b" />
      {/* Obstacle sensors */}
      <circle cx={109} cy={52} r={3.2} fill="#0b0c0e" />
      <circle cx={131} cy={52} r={3.2} fill="#0b0c0e" />
      <circle cx={108} cy={51} r={0.9} fill="#9aa3ad" />
      <circle cx={130} cy={51} r={0.9} fill="#9aa3ad" />

      {/* Gimbal + camera */}
      <rect x={113} y={66} width={14} height={6} rx={1.5} fill="#1f2125" />
      <rect x={109} y={71} width={22} height={17} rx={4.5} fill="#1b1d20" stroke="#3a3e44" strokeWidth={0.8} />
      <circle cx={120} cy={79.5} r={6} fill="#0a0b0c" stroke="#4a4f56" strokeWidth={0.8} />
      <circle cx={120} cy={79.5} r={3.8} fill={`url(#${lens})`} />
      <circle cx={118.6} cy={78.1} r={0.9} fill="#ffffff" opacity={0.85} />
    </svg>
  );
}
