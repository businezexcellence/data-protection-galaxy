"use client";

// components/home/AiChip.tsx
// Animated 3D "AI chip" for the home page hero.
//
// Layers, from the floor up:
//   1. soft floor glow and a faint holographic grid that fade into the page
//      background (no hard board edge, so it sits on the galaxy background)
//   2. slowly spinning radar circles on the floor
//   3. circuit lines with light pulses, pads, small labelled chips, capacitors
//   4. the main chip: PCB substrate with gold pins, a metal lid with a bevel,
//      an engraved "AI" mark and a moving sheen
//   5. a beam of light rising from the chip, two holographic rings floating
//      above it (spinning in opposite directions) and rising data particles
// The whole board sways slowly, and tilts a little toward the mouse.
//
// Built with CSS 3D transforms and SVG only (no images, no 3D library), so it
// stays light and needs no photo licence. All sizes use container units (cqw),
// so it scales with its box. Animations stop for reduced-motion visitors.

import { useMemo, useRef, type CSSProperties, type ReactNode, type PointerEvent } from "react";

/** Small seeded random generator, so server and browser draw the same board */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Board drawing space is 0..100; the main chip covers CHIP_MIN..CHIP_MAX.
const CHIP_MIN = 34;
const CHIP_MAX = 66;
const PIN_OUT = 2.4;
const BOARD = 64; // board width in cqw before the scene scale

interface Trace {
  d: string;
  end: [number, number];
  pulse: boolean;
  dur: number;
  delay: number;
  reverse: boolean;
  width: number;
}

/** Circuit lines leaving the chip on all four sides, with 45° bends */
function makeTraces(): Trace[] {
  const rand = seeded(20261217);
  const traces: Trace[] = [];
  const perSide = 11;
  for (let side = 0; side < 4; side++) {
    for (let k = 0; k < perSide; k++) {
      const along = CHIP_MIN + 2.4 + (k * (CHIP_MAX - CHIP_MIN - 4.8)) / (perSide - 1);
      const u0 = CHIP_MAX + PIN_OUT;
      const l1 = 2 + rand() * 9;
      const bend = (rand() < 0.5 ? -1 : 1) * (2 + rand() * 10);
      const l3 = 5 + rand() * 20;
      const pts: [number, number][] = [
        [u0, along],
        [u0 + l1, along],
        [u0 + l1 + Math.abs(bend), along + bend],
        [Math.min(u0 + l1 + Math.abs(bend) + l3, 100), along + bend],
      ];
      const map = ([u, v]: [number, number]): [number, number] => {
        if (side === 0) return [u, v];
        if (side === 1) return [100 - v, u];
        if (side === 2) return [100 - u, 100 - v];
        return [v, 100 - u];
      };
      const p = pts.map(map);
      traces.push({
        d: `M${p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L")}`,
        end: p[p.length - 1],
        pulse: rand() < 0.7,
        dur: 2.4 + rand() * 3.4,
        delay: -rand() * 6,
        reverse: rand() < 0.3,
        width: rand() < 0.25 ? 0.7 : 0.4,
      });
    }
  }
  return traces;
}

/** Tiny pads scattered over the board for a dense circuit look */
function makePads() {
  const rand = seeded(7);
  const pads: { x: number; y: number; w: number; h: number; o: number }[] = [];
  while (pads.length < 260) {
    const x = rand() * 100;
    const y = rand() * 100;
    if (x > CHIP_MIN - 6 && x < CHIP_MAX + 6 && y > CHIP_MIN - 6 && y < CHIP_MAX + 6) continue;
    const horizontal = rand() < 0.5;
    const len = 0.5 + rand() * 2.6;
    pads.push({ x, y, w: horizontal ? len : 0.55, h: horizontal ? 0.55 : len, o: 0.1 + rand() * 0.3 });
  }
  return pads;
}

const SMALL_CHIPS = [
  { x: 10, y: 13, s: 12, label: "DPDP" },
  { x: 77, y: 10, s: 11, label: "GDPR" },
  { x: 80, y: 76, s: 11, label: "SECURE" },
  { x: 9, y: 77, s: 12, label: "CONSENT" },
];

const CAPS = [
  { x: 27, y: 22 }, { x: 71, y: 26 }, { x: 24, y: 72 }, { x: 66, y: 81 }, { x: 89, y: 47 }, { x: 12, y: 45 }, { x: 47, y: 9 }, { x: 52, y: 89 },
];

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  x: 12 + ((i * 37) % 76),
  y: 12 + ((i * 53) % 76),
  delay: -(i * 0.42),
  dur: 3.2 + (i % 5) * 0.45,
  size: 0.6 + (i % 3) * 0.25,
}));

/** A box drawn with CSS 3D: four sides and a top face. Sizes as CSS lengths. */
function Box({ w, h, top, side, sideAlt, children }: {
  w: string;
  h: string;
  top: CSSProperties;
  side: CSSProperties;
  sideAlt?: CSSProperties; // shading for the two sides facing the other way
  children?: ReactNode;
}) {
  const face: CSSProperties = { position: "absolute", left: 0, top: 0, transformOrigin: "0 0" };
  const alt = sideAlt ?? side;
  return (
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
      <div style={{ ...face, ...alt, width: w, height: h, transform: "rotateX(90deg)" }} />
      <div style={{ ...face, ...side, width: w, height: h, transform: `translateY(${w}) rotateX(90deg)` }} />
      <div style={{ ...face, ...alt, width: h, height: w, transform: "rotateY(-90deg)" }} />
      <div style={{ ...face, ...side, width: h, height: w, transform: `translateX(${w}) rotateY(-90deg)` }} />
      <div style={{ ...face, ...top, width: w, height: w, transform: `translateZ(${h})` }}>{children}</div>
    </div>
  );
}

/** A flat holographic ring with tick marks, laid in the board plane */
function HoloRing({ size, ticks, dashed, opacity }: { size: number; ticks: number; dashed?: boolean; opacity: number }) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: `${size}cqw`, height: `${size}cqw`, opacity, overflow: "visible" }}>
      <circle cx="50" cy="50" r="48" fill="none" stroke="#5eead4" strokeWidth=".5" strokeDasharray={dashed ? "2 3" : undefined} />
      <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(94,234,212,.35)" strokeWidth=".3" />
      {Array.from({ length: ticks }).map((_, i) => {
        const a = (i / ticks) * Math.PI * 2;
        const long = i % 6 === 0;
        const r1 = long ? 40 : 42;
        return (
          <line
            key={i}
            x1={50 + Math.cos(a) * r1}
            y1={50 + Math.sin(a) * r1}
            x2={50 + Math.cos(a) * 44}
            y2={50 + Math.sin(a) * 44}
            stroke={long ? "#a7f3e8" : "rgba(94,234,212,.6)"}
            strokeWidth={long ? ".7" : ".35"}
          />
        );
      })}
      {/* bright arcs */}
      <path d="M 50 2 A 48 48 0 0 1 91.6 26" fill="none" stroke="#ccfbf1" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 50 98 A 48 48 0 0 1 8.4 74" fill="none" stroke="#ccfbf1" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const CSS = `
.lgc-scene { container-type: inline-size; }
.lgc-persp { perspective: 1500px; perspective-origin: 50% 35%; }
.lgc-tilt { transform-style: preserve-3d; transition: transform .6s cubic-bezier(.2,.7,.2,1); }
.lgc-board { transform-style: preserve-3d; animation: lgc-sway 16s ease-in-out infinite; }
@keyframes lgc-sway {
  0%, 100% { transform: scale(1.5) rotateX(56deg) rotateZ(-26deg); }
  50% { transform: scale(1.5) rotateX(61deg) rotateZ(-64deg); }
}
.lgc-spin { animation: lgc-spin linear infinite; }
@keyframes lgc-spin { from { transform: rotateZ(0deg); } to { transform: rotateZ(360deg); } }
.lgc-flow { animation-name: lgc-flow; animation-timing-function: linear; animation-iteration-count: infinite; }
@keyframes lgc-flow { from { stroke-dashoffset: 12; } to { stroke-dashoffset: -100; } }
.lgc-glow { animation: lgc-glow 3.6s ease-in-out infinite; }
@keyframes lgc-glow { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
.lgc-beam { animation: lgc-beam 3.6s ease-in-out infinite; }
@keyframes lgc-beam { 0%, 100% { opacity: .35; } 50% { opacity: .75; } }
.lgc-sheen { animation: lgc-sheen 6s ease-in-out infinite; }
@keyframes lgc-sheen { 0% { transform: translateX(-160%) skewX(-20deg); } 45%, 100% { transform: translateX(360%) skewX(-20deg); } }
.lgc-mark { animation: lgc-mark 3.6s ease-in-out infinite; }
@keyframes lgc-mark {
  0%, 100% { filter: drop-shadow(0 0 .6cqw rgba(94,234,212,.35)); }
  50% { filter: drop-shadow(0 0 1.6cqw rgba(94,234,212,.95)); }
}
.lgc-particle { animation-name: lgc-rise; animation-timing-function: cubic-bezier(.2,.6,.4,1); animation-iteration-count: infinite; }
@keyframes lgc-rise {
  0% { transform: translateZ(5cqw) scale(1); opacity: 0; }
  12% { opacity: 1; }
  100% { transform: translateZ(34cqw) scale(.3); opacity: 0; }
}
.lgc-led { animation: lgc-led 1.8s ease-in-out infinite; }
@keyframes lgc-led { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }
.lgc-float { animation: lgc-float 6s ease-in-out infinite; }
@keyframes lgc-float { 0%, 100% { transform: translateZ(0); } 50% { transform: translateZ(.9cqw); } }
@media (prefers-reduced-motion: reduce) {
  .lgc-board, .lgc-spin, .lgc-flow, .lgc-glow, .lgc-beam, .lgc-sheen, .lgc-mark, .lgc-particle, .lgc-led, .lgc-float { animation: none !important; }
  .lgc-board { transform: scale(1.5) rotateX(58deg) rotateZ(-45deg); }
  .lgc-particle { opacity: 0; }
}
`;

export default function AiChip({ className = "" }: { className?: string }) {
  const traces = useMemo(makeTraces, []);
  const pads = useMemo(makePads, []);
  const tiltRef = useRef<HTMLDivElement>(null);

  const u = (n: number) => `${((n * BOARD) / 100).toFixed(3)}cqw`;
  const chip = CHIP_MAX - CHIP_MIN;

  // gentle tilt toward the pointer (mouse / pen only)
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !tiltRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  const fadeMask = "radial-gradient(circle at 50% 50%, black 38%, rgba(0,0,0,.6) 52%, transparent 70%)";

  return (
    <div className={`lgc-scene relative select-none ${className}`} aria-hidden="true" onPointerMove={onMove} onPointerLeave={onLeave}>
      <style>{CSS}</style>
      <div className="lgc-persp absolute inset-0 flex items-center justify-center">
        <div ref={tiltRef} className="lgc-tilt">
          <div className="lgc-board relative" style={{ width: `${BOARD}cqw`, height: `${BOARD}cqw` }}>
            {/* ---------- 1. floor light and holographic grid ---------- */}
            <div
              className="absolute"
              style={{ inset: "-30%", background: "radial-gradient(circle at 50% 50%, rgba(13,148,136,.32) 0%, rgba(8,60,52,.22) 30%, rgba(3,16,13,0) 62%)" }}
            />
            <div className="lgc-glow absolute" style={{ inset: "12%", background: "radial-gradient(circle, rgba(94,234,212,.38) 0%, rgba(45,212,191,.12) 35%, transparent 68%)" }} />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}>
              <defs>
                <pattern id="lgc-grid" width="5" height="5" patternUnits="userSpaceOnUse">
                  <path d="M5 0H0V5" fill="none" stroke="rgba(94,234,212,.14)" strokeWidth=".12" />
                </pattern>
              </defs>
              <rect x="-20" y="-20" width="140" height="140" fill="url(#lgc-grid)" />
            </svg>

            {/* ---------- 2. radar circles on the floor ---------- */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ transform: "translateZ(0.05cqw)" }}>
              <div className="lgc-spin" style={{ animationDuration: "40s" }}>
                <svg viewBox="0 0 100 100" style={{ width: `${BOARD * 1.05}cqw`, height: `${BOARD * 1.05}cqw`, overflow: "visible" }}>
                  <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(94,234,212,.22)" strokeWidth=".25" strokeDasharray=".6 1.6" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(94,234,212,.16)" strokeWidth=".2" />
                  <path d="M 50 1 A 49 49 0 0 1 99 50" fill="none" stroke="rgba(153,246,228,.55)" strokeWidth=".5" strokeLinecap="round" />
                  <path d="M 50 90 A 40 40 0 0 1 10 50" fill="none" stroke="rgba(153,246,228,.35)" strokeWidth=".4" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* ---------- 3. circuit ---------- */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask, transform: "translateZ(0.1cqw)" }}>
              {pads.map((p, i) => (
                <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx=".15" fill={`rgba(190,215,210,${p.o.toFixed(2)})`} />
              ))}
              {traces.map((t, i) => (
                <g key={i}>
                  <path d={t.d} fill="none" stroke="rgba(160,200,192,.32)" strokeWidth={t.width} strokeLinejoin="round" />
                  <circle cx={t.end[0]} cy={t.end[1]} r=".85" fill="#081512" stroke="rgba(217,178,95,.8)" strokeWidth=".32" />
                  {t.pulse && (
                    <>
                      <path
                        d={t.d}
                        pathLength={100}
                        fill="none"
                        stroke="rgba(45,212,191,.3)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeDasharray="12 200"
                        className="lgc-flow"
                        style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s`, animationDirection: t.reverse ? "reverse" : "normal" }}
                      />
                      <path
                        d={t.d}
                        pathLength={100}
                        fill="none"
                        stroke="#d5fff8"
                        strokeWidth=".5"
                        strokeLinecap="round"
                        strokeDasharray="12 200"
                        className="lgc-flow"
                        style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s`, animationDirection: t.reverse ? "reverse" : "normal" }}
                      />
                    </>
                  )}
                </g>
              ))}
              {/* gold pins on the board around the chip */}
              {Array.from({ length: 4 }).map((_, side) =>
                Array.from({ length: 18 }).map((__, k) => {
                  const v = CHIP_MIN + 1.6 + k * ((chip - 3.2) / 17);
                  const a = CHIP_MAX - 0.3;
                  const b = CHIP_MAX + PIN_OUT;
                  const [x1, y1, x2, y2] =
                    side === 0 ? [a, v, b, v] : side === 1 ? [v, a, v, b] : side === 2 ? [100 - a, v, 100 - b, v] : [v, 100 - a, v, 100 - b];
                  return <line key={`${side}-${k}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e3bd68" strokeWidth=".55" strokeLinecap="round" />;
                }),
              )}
            </svg>

            {/* shadow under the chip */}
            <div
              className="absolute"
              style={{
                left: u(CHIP_MIN - 4), top: u(CHIP_MIN - 4), width: u(chip + 8), height: u(chip + 8),
                background: "radial-gradient(closest-side, rgba(0,0,0,.6), transparent)",
                transform: "translateZ(0.15cqw)",
              }}
            />

            {/* ---------- capacitors ---------- */}
            {CAPS.map((c, i) => (
              <div key={i} className="absolute" style={{ left: u(c.x), top: u(c.y), width: u(2.8), height: u(2.8), transformStyle: "preserve-3d" }}>
                <Box
                  w={u(2.8)}
                  h={u(3.4)}
                  top={{ borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff7d6, #d8b25a 50%, #6f5016)" }}
                  side={{ background: "linear-gradient(90deg, #4a370f, #e0b860 45%, #5b4314)" }}
                  sideAlt={{ background: "linear-gradient(90deg, #2c2108, #8f6d26 50%, #2c2108)" }}
                />
              </div>
            ))}

            {/* ---------- small chips ---------- */}
            {SMALL_CHIPS.map((c, i) => (
              <div key={c.label} className="absolute" style={{ left: u(c.x), top: u(c.y), width: u(c.s), height: u(c.s), transformStyle: "preserve-3d" }}>
                <Box
                  w={u(c.s)}
                  h={u(2.4)}
                  top={{
                    borderRadius: "0.45cqw",
                    background: "linear-gradient(140deg, #353c40 0%, #15191b 50%, #0b0d0e 100%)",
                    border: "0.12cqw solid rgba(255,255,255,.14)",
                    boxShadow: "inset 0 0 .8cqw rgba(0,0,0,.6)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "0.45cqw",
                  }}
                  side={{ background: "repeating-linear-gradient(90deg, #e3bd68 0 0.22cqw, #121517 0.22cqw 0.7cqw)" }}
                  sideAlt={{ background: "repeating-linear-gradient(90deg, #8a6a2a 0 0.22cqw, #090b0c 0.22cqw 0.7cqw)" }}
                >
                  <span className="font-semibold text-white/80" style={{ fontSize: "1.1cqw", letterSpacing: ".12cqw" }}>{c.label}</span>
                  <span className="lgc-led rounded-full bg-emerald-300" style={{ width: "0.6cqw", height: "0.6cqw", animationDelay: `${i * 0.45}s`, boxShadow: "0 0 1cqw #5eead4" }} />
                </Box>
              </div>
            ))}

            {/* ---------- 4. main AI chip ---------- */}
            <div className="absolute" style={{ left: u(CHIP_MIN), top: u(CHIP_MIN), width: u(chip), height: u(chip), transformStyle: "preserve-3d" }}>
              {/* PCB substrate with gold pin rows */}
              <Box
                w={u(chip)}
                h="1.3cqw"
                top={{ background: "linear-gradient(135deg, #0f2a25, #07140f)", border: "0.15cqw solid rgba(217,178,95,.55)", borderRadius: ".4cqw" }}
                side={{ background: "repeating-linear-gradient(90deg, #f0c873 0 0.28cqw, #0d1210 0.28cqw 0.8cqw)" }}
                sideAlt={{ background: "repeating-linear-gradient(90deg, #8f6d2a 0 0.28cqw, #070a09 0.28cqw 0.8cqw)" }}
              />
              {/* metal lid */}
              <div className="lgc-float absolute" style={{ inset: "1.2cqw", transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0" style={{ transform: "translateZ(1.3cqw)", transformStyle: "preserve-3d" }}>
                  <Box
                    w={u(chip - 3.75)}
                    h="2.6cqw"
                    top={{
                      borderRadius: "1cqw",
                      background: "linear-gradient(135deg, #4a5257 0%, #22272a 32%, #121517 60%, #08090a 100%)",
                      border: "0.18cqw solid rgba(255,255,255,.18)",
                      overflow: "hidden",
                      boxShadow: "inset 0 .25cqw .4cqw rgba(255,255,255,.12), inset 0 -.6cqw 1.4cqw rgba(0,0,0,.7)",
                    }}
                    side={{ background: "linear-gradient(180deg, #3a4146, #0d0f10)" }}
                    sideAlt={{ background: "linear-gradient(180deg, #1c2023, #050606)" }}
                  >
                    {/* engraved die area */}
                    <div
                      className="absolute rounded-[0.7cqw]"
                      style={{
                        inset: "1.8cqw",
                        border: "0.16cqw solid rgba(94,234,212,.28)",
                        background: "radial-gradient(circle at 50% 45%, rgba(45,212,191,.16), rgba(0,0,0,.35) 70%)",
                        boxShadow: "inset 0 0 1.2cqw rgba(0,0,0,.6)",
                      }}
                    />
                    <span className="absolute rounded-full" style={{ left: "2.6cqw", top: "2.6cqw", width: ".8cqw", height: ".8cqw", background: "rgba(255,255,255,.28)" }} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ gap: ".6cqw" }}>
                      <span
                        className="lgc-mark font-bold"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                          fontSize: "9cqw",
                          lineHeight: 1,
                          letterSpacing: "-0.25cqw",
                          background: "linear-gradient(180deg, #ffffff 0%, #e6fffa 45%, #8fd9cc 100%)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                        }}
                      >
                        AI
                      </span>
                      <span className="font-semibold uppercase" style={{ fontSize: ".95cqw", letterSpacing: ".35cqw", color: "rgba(204,251,241,.45)" }}>
                        Legal Galaxy
                      </span>
                    </div>
                    <div
                      className="lgc-sheen absolute inset-y-0 left-0 w-1/4"
                      style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent)" }}
                    />
                  </Box>
                </div>
              </div>

              {/* ---------- 5. light beam, holographic rings, particles ---------- */}
              {[0, 90].map((deg) => (
                <div
                  key={deg}
                  className="lgc-beam absolute"
                  style={{
                    left: "15%", top: "50%", width: "70%", height: "26cqw",
                    transformOrigin: "50% 0",
                    transform: `rotateZ(${deg}deg) rotateX(90deg)`,
                    background: "linear-gradient(180deg, rgba(94,234,212,.35) 0%, rgba(94,234,212,.08) 45%, transparent 100%)",
                    maskImage: "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
                    WebkitMaskImage: "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
                  }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center" style={{ transform: "translateZ(10cqw)", transformStyle: "preserve-3d" }}>
                <div className="lgc-spin" style={{ animationDuration: "14s" }}>
                  <HoloRing size={BOARD * 0.5} ticks={60} opacity={0.85} />
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center" style={{ transform: "translateZ(16cqw)", transformStyle: "preserve-3d" }}>
                <div className="lgc-spin" style={{ animationDuration: "22s", animationDirection: "reverse" }}>
                  <HoloRing size={BOARD * 0.36} ticks={36} dashed opacity={0.6} />
                </div>
              </div>
              {PARTICLES.map((p, i) => (
                <div
                  key={i}
                  className="lgc-particle absolute rounded-full"
                  style={{
                    left: `${p.x}%`, top: `${p.y}%`,
                    width: `${p.size}cqw`, height: `${p.size}cqw`,
                    background: "#d5fff8",
                    boxShadow: "0 0 1.2cqw .25cqw rgba(45,212,191,.85)",
                    animationDuration: `${p.dur}s`,
                    animationDelay: `${p.delay}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
