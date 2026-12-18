"use client";

// components/galaxy/GalaxyOrbit.tsx
// Interactive "galaxy" for the /galaxy page: the DPDP Act at the centre with
// the topic planets orbiting it on tilted elliptical paths. Every planet is a
// real link to its topic page (crawlable, keyboard reachable, labelled).
//
// The orbits are worked out in JavaScript and drawn with plain 2D transforms
// (no CSS 3D), which is lighter and keeps the planet canvases sharp. Planets
// grow a little and move in front when they swing toward the viewer, and go
// behind the centre when they are on the far side. Orbits pause while the
// pointer is over the galaxy or a planet has keyboard focus, so planets are
// easy to click; they stop when off screen; and they stay still for visitors
// who ask for reduced motion.

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Planet, { type PlanetKind } from "@/components/galaxy/Planet";
import { warpOnClick } from "@/components/galaxy/WarpTravel";

export interface OrbitPlanet {
  id: string;
  name: string;
  path: string;
  icon: LucideIcon;
  /** draw a realistic planet or star instead of a coloured ball with an icon */
  kind?: PlanetKind;
}

// relative size of each kind of body
const KIND_SCALE: Record<PlanetKind, number> = {
  earth: 1, jupiter: 1.35, verdant: 0.95, saturn: 1.15, lava: 0.9, neptune: 1.05, amethyst: 0.75, star: 1.25,
};

// fallback ball colours when no kind is given: [light, mid, dark]
const PALETTE: [string, string, string][] = [
  ["#bfdbfe", "#3b82f6", "#1e3a8a"],
  ["#a5f3fc", "#06b6d4", "#155e75"],
  ["#bbf7d0", "#22c55e", "#14532d"],
  ["#fde68a", "#eab308", "#713f12"],
  ["#fecaca", "#ef4444", "#7f1d1d"],
  ["#99f6e4", "#14b8a6", "#134e4a"],
  ["#c7d2fe", "#6366f1", "#312e81"],
  ["#bae6fd", "#0ea5e9", "#0c4a6e"],
];

// orbit radius (% of the box width), seconds per turn
const ORBITS = [
  { r: 21, speed: 46 },
  { r: 29, speed: 62 },
  { r: 37, speed: 80 },
  { r: 45, speed: 100 },
];

const SQUASH = 0.42; // how flat the orbits look (tilt of the orbit plane)

const CSS = `
.gxo { container-type: inline-size; }
.gxo-core-solid { animation: gxo-core 4s ease-in-out infinite; }
@keyframes gxo-core { 0%, 100% { box-shadow: 0 0 5cqw 1.5cqw rgba(45,212,191,.45), 0 0 12cqw 4cqw rgba(45,212,191,.18); } 50% { box-shadow: 0 0 7cqw 2.5cqw rgba(45,212,191,.6), 0 0 16cqw 6cqw rgba(45,212,191,.25); } }
.gxo-ring { animation: gxo-ring 40s linear infinite; }
@keyframes gxo-ring { to { transform: translate(-50%,-50%) rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .gxo-core-solid, .gxo-ring { animation: none !important; }
}
`;

export default function GalaxyOrbit({
  planets,
  className = "",
  core = "solid",
  background,
}: {
  planets: OrbitPlanet[];
  className?: string;
  /** "glass": a see-through label for when a galaxy image already shows a bright core */
  core?: "solid" | "glass";
  /** drawn behind the orbits, centred (e.g. a galaxy image) */
  background?: ReactNode;
}) {
  const glass = core === "glass";
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const starts = planets.map((_, i) => ((i * 137) % 360) * (Math.PI / 180));

    let paused = false;
    let visible = true;
    let simTime = 0;
    let last = performance.now();
    let raf = 0;

    const place = () => {
      planets.forEach((_, i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        const o = ORBITS[i % ORBITS.length];
        const a = starts[i] + (simTime / o.speed) * Math.PI * 2;
        const x = Math.cos(a) * o.r; // cqw
        const y = Math.sin(a) * o.r * SQUASH; // cqw
        const depth = Math.sin(a); // -1 far .. 1 near
        const s = 0.82 + 0.22 * (depth + 1) / 2;
        el.style.transform = `translate(${x.toFixed(3)}cqw, ${y.toFixed(3)}cqw) scale(${s.toFixed(3)})`;
        el.style.zIndex = String(depth > 0 ? 30 + Math.round(depth * 10) : 5 + Math.round((depth + 1) * 10));
        el.style.opacity = (0.78 + 0.22 * (depth + 1) / 2).toFixed(3);
      });
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!paused) simTime += dt;
      place();
      raf = visible && !document.hidden ? requestAnimationFrame(step) : 0;
    };
    const start = () => {
      if (reduce || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const onEnter = () => (paused = true);
    const onLeave = () => (paused = box.contains(document.activeElement));
    const onFocusIn = () => (paused = true);
    const onFocusOut = () => setTimeout(() => (paused = box.matches(":hover") || box.contains(document.activeElement)), 0);
    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("focusin", onFocusIn);
    box.addEventListener("focusout", onFocusOut);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(box);
    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);

    place();
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("focusin", onFocusIn);
      box.removeEventListener("focusout", onFocusOut);
    };
  // only the number of planets matters here, so a re-render of the page does not restart the orbits
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [planets.length]);

  return (
    <div ref={boxRef} className={`gxo relative select-none ${className}`} style={{ aspectRatio: "16 / 9" }}>
      <style>{CSS}</style>

      {background}

      {/* soft nebula behind */}
      {!glass && <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 40% at 50% 50%, rgba(45,212,191,.16), transparent 70%)" }} />}

      {/* orbit paths */}
      {ORBITS.map((o, i) => (
        <div
          key={`path-${i}`}
          className="pointer-events-none absolute left-1/2 top-1/2 rounded-[50%] border border-cyan-100/15"
          style={{ width: `${o.r * 2}cqw`, height: `${o.r * 2 * SQUASH}cqw`, transform: "translate(-50%,-50%)" }}
        />
      ))}
      <div
        className="gxo-ring pointer-events-none absolute left-1/2 top-1/2 rounded-full"
        style={{
          width: `${ORBITS[3].r * 2 + 4}cqw`,
          height: `${ORBITS[3].r * 2 + 4}cqw`,
          transform: "translate(-50%,-50%)",
          border: "1px dashed rgba(153,246,228,.18)",
          scale: `1 ${SQUASH}`,
        }}
      />

      {/* core: the DPDP Act */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div
          className={`${glass ? "" : "gxo-core-solid"} flex flex-col items-center justify-center rounded-full text-center`}
          style={{
            width: "13cqw",
            height: "13cqw",
            minWidth: 64,
            minHeight: 64,
            background: glass
              ? "radial-gradient(circle, rgba(3,16,13,.55), rgba(3,16,13,.25) 55%, transparent 72%)"
              : "radial-gradient(circle at 35% 30%, #f0fdfa 0%, #5eead4 30%, #0d9488 65%, #064e3b 100%)",
          }}
        >
          <span className={`font-bold leading-tight ${glass ? "text-white drop-shadow-[0_0_8px_rgba(0,0,0,.8)]" : "text-[#032b25]"}`} style={{ fontSize: "max(11px, 1.9cqw)" }}>DPDP Act</span>
          <span className={`font-semibold ${glass ? "text-cyan-100 drop-shadow-[0_0_6px_rgba(0,0,0,.8)]" : "text-[#064e3b]"}`} style={{ fontSize: "max(10px, 1.5cqw)" }}>2023</span>
        </div>
      </div>

      {/* planets */}
      {planets.map((p, i) => {
        const [light, mid, dark] = PALETTE[i % PALETTE.length];
        const Icon = p.icon;
        return (
          <div
            key={p.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 h-0 w-0 will-change-transform"
          >
            <Link
              href={p.path}
              aria-label={p.name}
              title={p.name}
              onClick={(e) => {
                if (p.kind) warpOnClick(e, { path: p.path, name: p.name, kind: p.kind }, e.currentTarget.querySelector<HTMLElement>("[data-planet]"));
              }}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center outline-none"
            >
              {p.kind ? (
                <span data-planet className="block rounded-full transition-transform duration-300 group-hover:scale-125 group-focus-visible:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-cyan-300">
                  <Planet kind={p.kind} size={`max(${(6.4 * KIND_SCALE[p.kind]).toFixed(2)}cqw, ${Math.round(32 * KIND_SCALE[p.kind])}px)`} />
                </span>
              ) : (
                <span
                  className="relative flex items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-125 group-focus-visible:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-cyan-300"
                  style={{
                    width: "6.4cqw",
                    height: "6.4cqw",
                    minWidth: 30,
                    minHeight: 30,
                    background: `radial-gradient(circle at 32% 28%, ${light} 0%, ${mid} 42%, ${dark} 100%)`,
                    boxShadow: `0 0 2.4cqw ${mid}88, inset -0.9cqw -0.9cqw 1.6cqw rgba(0,0,0,.45)`,
                  }}
                >
                  <Icon className="text-white drop-shadow" style={{ width: "45%", height: "45%" }} />
                </span>
              )}
              <span
                className="mt-[.6cqw] hidden whitespace-nowrap rounded-full border border-white/15 bg-black/65 px-[1cqw] py-[.3cqw] text-white/90 transition-colors group-hover:border-cyan-300/60 group-hover:text-white sm:block"
                style={{ fontSize: "max(10px, 1.25cqw)" }}
              >
                {p.name}
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
