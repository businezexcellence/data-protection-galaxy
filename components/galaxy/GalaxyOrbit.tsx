"use client";

// components/galaxy/GalaxyOrbit.tsx
// Interactive "galaxy" for the /galaxy page: a glowing DPDP Act core with the
// topic planets orbiting it in 3D. Every planet is a real link to its topic
// page (crawlable, keyboard reachable, labelled). Orbits pause while the
// pointer is over the galaxy or a planet has focus, so planets are easy to
// click. Drawn with CSS 3D only (no images, no library). Animations stop for
// visitors who ask for reduced motion.

import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export interface OrbitPlanet {
  id: string;
  name: string;
  path: string;
  icon: LucideIcon;
}

// planet colours: [light, mid, dark]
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
  { r: 21, speed: 38 },
  { r: 29, speed: 52 },
  { r: 37, speed: 68 },
  { r: 45, speed: 86 },
];

const TILT = 64; // degrees the orbit plane is tilted back

const CSS = `
.gxo { container-type: inline-size; perspective: 1400px; }
.gxo-plane { transform-style: preserve-3d; transform: rotateX(${TILT}deg); }
.gxo-orbit { transform-style: preserve-3d; animation: gxo-spin linear infinite; }
.gxo-face { animation: gxo-unspin linear infinite; }
@keyframes gxo-spin { from { transform: rotateZ(0deg); } to { transform: rotateZ(360deg); } }
@keyframes gxo-unspin { from { transform: rotateZ(0deg); } to { transform: rotateZ(-360deg); } }
.gxo:hover .gxo-orbit, .gxo:hover .gxo-face, .gxo:focus-within .gxo-orbit, .gxo:focus-within .gxo-face { animation-play-state: paused; }
.gxo-core { animation: gxo-core 4s ease-in-out infinite; }
@keyframes gxo-core { 0%, 100% { box-shadow: 0 0 5cqw 1.5cqw rgba(45,212,191,.45), 0 0 12cqw 4cqw rgba(45,212,191,.18); } 50% { box-shadow: 0 0 7cqw 2.5cqw rgba(45,212,191,.6), 0 0 16cqw 6cqw rgba(45,212,191,.25); } }
.gxo-ring { animation: gxo-spin 30s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  .gxo-orbit, .gxo-face, .gxo-core, .gxo-ring { animation: none !important; }
}
`;

export default function GalaxyOrbit({ planets, className = "" }: { planets: OrbitPlanet[]; className?: string }) {
  return (
    <div className={`gxo relative select-none ${className}`} style={{ aspectRatio: "16 / 9" }}>
      <style>{CSS}</style>

      {/* soft nebula behind */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 40% at 50% 50%, rgba(45,212,191,.16), transparent 70%)" }} />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="gxo-plane relative" style={{ width: "100cqw", height: "100cqw" }}>
          {/* orbit paths */}
          {ORBITS.map((o, i) => (
            <div
              key={`path-${i}`}
              className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-cyan-200/15"
              style={{ width: `${o.r * 2}cqw`, height: `${o.r * 2}cqw`, transform: "translate(-50%,-50%)" }}
            />
          ))}
          <div
            className="gxo-ring pointer-events-none absolute left-1/2 top-1/2 rounded-full"
            style={{ width: `${ORBITS[3].r * 2 + 4}cqw`, height: `${ORBITS[3].r * 2 + 4}cqw`, marginLeft: `-${ORBITS[3].r + 2}cqw`, marginTop: `-${ORBITS[3].r + 2}cqw`, border: "1px dashed rgba(153,246,228,.22)" }}
          />

          {/* planets: two per orbit, on opposite sides */}
          {planets.map((p, i) => {
            const o = ORBITS[i % ORBITS.length];
            const start = (i * 137) % 360; // spread them out
            const [light, mid, dark] = PALETTE[i % PALETTE.length];
            const Icon = p.icon;
            const delay = `-${(start / 360) * o.speed}s`;
            return (
              <div
                key={p.id}
                className="gxo-orbit pointer-events-none absolute left-1/2 top-1/2"
                style={{ width: 0, height: 0, animationDuration: `${o.speed}s`, animationDelay: delay }}
              >
                <div className="absolute" style={{ left: `${o.r}cqw`, top: 0, transformStyle: "preserve-3d" }}>
                  {/* undo the orbit turn, then stand the planet up toward the viewer */}
                  <div className="gxo-face" style={{ animationDuration: `${o.speed}s`, animationDelay: delay, transformStyle: "preserve-3d" }}>
                    <div style={{ transform: `rotateX(-${TILT}deg)`, transformStyle: "preserve-3d" }}>
                      <Link
                        href={p.path}
                        aria-label={p.name}
                        title={p.name}
                        className="group pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center outline-none"
                      >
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
                        <span
                          className="mt-[.6cqw] hidden whitespace-nowrap rounded-full border border-white/15 bg-black/55 px-[1cqw] py-[.3cqw] text-white/90 backdrop-blur-sm transition-colors group-hover:border-cyan-300/60 group-hover:text-white sm:block"
                          style={{ fontSize: "max(10px, 1.25cqw)" }}
                        >
                          {p.name}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* core: the DPDP Act */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="gxo-core flex flex-col items-center justify-center rounded-full text-center"
          style={{
            width: "13cqw",
            height: "13cqw",
            minWidth: 64,
            minHeight: 64,
            background: "radial-gradient(circle at 35% 30%, #f0fdfa 0%, #5eead4 30%, #0d9488 65%, #064e3b 100%)",
          }}
        >
          <span className="font-bold leading-tight text-[#032b25]" style={{ fontSize: "max(10px, 1.9cqw)" }}>DPDP Act</span>
          <span className="font-semibold text-[#064e3b]" style={{ fontSize: "max(9px, 1.5cqw)" }}>2023</span>
        </div>
      </div>
    </div>
  );
}
