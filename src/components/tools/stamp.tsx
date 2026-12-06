// Copied from ashwa_ui (atomic/Stamp), itself adapted from devl.dev Ink Stamp (MIT). Animations live in tools.css.
import { useMemo } from "react";

const hash = (value: string) => {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
};

const seeded = (seed: number) => {
  let s = seed || 1;
  return () => {
    s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909);
    return ((s ^= s >>> 16) >>> 0) / 4294967296;
  };
};

// The same words always land the same way, so a stamp looks identical on screen and on paper.
const inkShape = (key: string) => {
  const rand = seeded(hash(key));
  return {
    tilt: -8 + (rand() - 0.5) * 4,
    dx: (rand() - 0.5) * 6,
    dy: (rand() - 0.5) * 4,
    specks: Array.from({ length: 5 }, () => ({
      left: `${rand() * 100}%`,
      top: `${rand() < 0.5 ? -10 - rand() * 14 : 110 + rand() * 14}%`,
      size: 1.5 + rand() * 2.5,
    })),
    warp: Math.floor(rand() * 900),
    grain: Math.floor(rand() * 900),
  };
};

/** A rubber-stamp impression in rough ink, e.g. PAID on an invoice. `animate` slams it down on mount. */
export function Stamp({
  label,
  caption,
  color = "#16a34a",
  animate = false,
}: {
  label: string;
  caption?: string;
  color?: string;
  animate?: boolean;
}) {
  const filterId = `stamp-ink-${hash(`${label}${caption ?? ""}`)}`;
  const shape = useMemo(() => inkShape(`${label}${caption ?? ""}`), [label, caption]);

  const face = (
    <div className="relative rounded-lg border-[3px] border-current px-4 pb-1.5 pt-2 text-center">
      <span className="absolute inset-[3px] rounded-sm border border-current" />
      <span className="block text-2xl font-extrabold uppercase leading-none tracking-widest">{label}</span>
      {caption ? (
        <span className="mt-1 block font-mono text-[10px] font-semibold uppercase tracking-widest">{caption}</span>
      ) : null}
    </div>
  );

  return (
    <div
      role="img"
      aria-label={caption ? `${label}, ${caption}` : label}
      className="pointer-events-none relative inline-grid select-none"
      style={{ color, transform: `translate(${shape.dx}px, ${shape.dy}px) rotate(${shape.tilt}deg)` }}
    >
      <svg aria-hidden className="absolute size-0">
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={shape.warp} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={3.5} xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={1} seed={shape.grain} result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -9 0 0 0 6.5" result="holes" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves={1} seed={shape.warp + 7} result="blots" />
          <feColorMatrix in="blots" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.9 0 0 0 0.05" result="density" />
          <feComposite in="rough" in2="holes" operator="in" result="inked" />
          <feComposite in="inked" in2="density" operator="in" />
        </filter>
      </svg>
      {/* A faint blurred copy under the ink, where it soaked into the paper. */}
      <div aria-hidden className={`col-start-1 row-start-1 scale-[1.01] opacity-35 mix-blend-multiply blur-[1.4px] ${animate ? "stamp-bleed" : ""}`}>
        {face}
      </div>
      <div
        aria-hidden
        className={`relative col-start-1 row-start-1 opacity-90 mix-blend-multiply ${animate ? "stamp-ink" : ""}`}
        style={{ filter: `url(#${filterId})` }}
      >
        {face}
        {shape.specks.map((speck) => (
          <span
            key={`${speck.left}${speck.top}`}
            className="absolute rounded-full bg-current"
            style={{ left: speck.left, top: speck.top, width: speck.size, height: speck.size }}
          />
        ))}
      </div>
      {animate ? (
        // The rubber block that winds up, slams and lifts away. Never printed.
        <div aria-hidden className="stamp-block absolute -inset-1.5 print:hidden">
          <span className="stamp-block-shadow absolute inset-0 rounded-xl bg-black" />
          <span className="absolute inset-0 rounded-xl bg-current" />
          <span className="absolute inset-0 rounded-xl bg-black/45 shadow-inner" />
          <span className="absolute inset-x-1.5 -bottom-1 h-1 rounded-b-lg bg-current" />
          <span className="absolute left-1/2 top-1/2 aspect-square h-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/25 shadow-md" />
          <span className="absolute left-1/2 top-1/2 aspect-square h-1/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10" />
        </div>
      ) : null}
    </div>
  );
}
