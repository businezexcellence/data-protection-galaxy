"use client";

// components/home/AiChip.tsx
// Animated 3D "AI chip" for the home page hero. A black processor with an
// "AI" label and gold pins sits on a dark circuit board. Light pulses run
// along the circuit lines, data particles rise from the chip, a sheen sweeps
// across it, and the whole board slowly turns back and forth, without end.
// Built with CSS 3D transforms and SVG only (no images, no 3D library), so it
// is light and needs no photo licence. Animations stop for visitors who ask
// for reduced motion. All sizes use container units (cqw), so it scales.

import { useMemo, type CSSProperties, type ReactNode } from "react";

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

// Board drawing space is 0..100. The main chip covers 35..65.
const CHIP_MIN = 35;
const CHIP_MAX = 65;
const PIN_OUT = 2.2; // how far the pins reach out from the chip

interface Trace {
  d: string;
  end: [number, number];
  pulse: boolean;
  dur: number;
  delay: number;
  reverse: boolean;
}

/** Circuit lines leaving the chip on all four sides, with 45° bends */
function makeTraces(): Trace[] {
  const rand = seeded(20261217);
  const traces: Trace[] = [];
  const perSide = 9;
  for (let side = 0; side < 4; side++) {
    for (let k = 0; k < perSide; k++) {
      const along = CHIP_MIN + 2.5 + (k * (CHIP_MAX - CHIP_MIN - 5)) / (perSide - 1);
      // local frame: u = outward distance from the chip edge, v = position along the edge
      const u0 = CHIP_MAX + PIN_OUT;
      const l1 = 3 + rand() * 10;
      const bend = (rand() < 0.5 ? -1 : 1) * (2 + rand() * 9);
      const l3 = 4 + rand() * 18;
      const pts: [number, number][] = [
        [u0, along],
        [u0 + l1, along],
        [u0 + l1 + Math.abs(bend), along + bend],
        [Math.min(u0 + l1 + Math.abs(bend) + l3, 99), along + bend],
      ];
      // rotate the local frame to the side (0 east, 1 south, 2 west, 3 north)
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
        pulse: rand() < 0.75,
        dur: 2.2 + rand() * 3.2,
        delay: -rand() * 6,
        reverse: rand() < 0.3,
      });
    }
  }
  return traces;
}

/** Tiny pads and parts scattered over the board for a dense circuit look */
function makePads() {
  const rand = seeded(7);
  const pads: { x: number; y: number; w: number; h: number; o: number }[] = [];
  while (pads.length < 230) {
    const x = rand() * 96 + 2;
    const y = rand() * 96 + 2;
    if (x > CHIP_MIN - 5 && x < CHIP_MAX + 5 && y > CHIP_MIN - 5 && y < CHIP_MAX + 5) continue;
    const horizontal = rand() < 0.5;
    const len = 0.6 + rand() * 2.4;
    pads.push({ x, y, w: horizontal ? len : 0.6, h: horizontal ? 0.6 : len, o: 0.12 + rand() * 0.3 });
  }
  return pads;
}

// Smaller chips around the main one: position (board %), size (board %), label
const SMALL_CHIPS = [
  { x: 9, y: 12, s: 13, label: "DPDP" },
  { x: 76, y: 9, s: 12, label: "GDPR" },
  { x: 80, y: 74, s: 12, label: "SECURE" },
  { x: 8, y: 78, s: 13, label: "CONSENT" },
];

// Capacitors (little gold cylinders)
const CAPS = [
  { x: 27, y: 22 }, { x: 71, y: 28 }, { x: 24, y: 70 }, { x: 64, y: 80 }, { x: 88, y: 46 }, { x: 13, y: 44 },
];

const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  x: 40 + ((i * 37) % 20),
  y: 40 + ((i * 53) % 20),
  delay: -(i * 0.55),
  dur: 3.4 + (i % 4) * 0.5,
}));

/** A box drawn with CSS 3D: top face + four sides. Sizes in cqw. */
function Box({
  w,
  h,
  top,
  side,
  children,
}: {
  w: string;
  h: string;
  top: CSSProperties;
  side: CSSProperties;
  children?: ReactNode;
}) {
  const face: CSSProperties = { position: "absolute", left: 0, top: 0, transformOrigin: "0 0" };
  return (
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
      {/* sides */}
      <div style={{ ...face, ...side, width: w, height: h, transform: "rotateX(90deg)" }} />
      <div style={{ ...face, ...side, width: w, height: h, transform: `translateY(${w}) rotateX(90deg)` }} />
      <div style={{ ...face, ...side, width: h, height: w, transform: "rotateY(-90deg)" }} />
      <div style={{ ...face, ...side, width: h, height: w, transform: `translateX(${w}) rotateY(-90deg)` }} />
      {/* top */}
      <div style={{ ...face, ...top, width: w, height: w, transform: `translateZ(${h})` }}>{children}</div>
    </div>
  );
}

const CSS = `
.aichip-scene { container-type: inline-size; perspective: 1600px; }
.aichip-board { transform-style: preserve-3d; animation: aichip-turn 18s ease-in-out infinite; }
@keyframes aichip-turn {
  0%, 100% { transform: scale(1.42) rotateX(57deg) rotateZ(-34deg); }
  50% { transform: scale(1.42) rotateX(60deg) rotateZ(-56deg); }
}
.aichip-flow { animation-name: aichip-flow; animation-timing-function: linear; animation-iteration-count: infinite; }
@keyframes aichip-flow { from { stroke-dashoffset: 10; } to { stroke-dashoffset: -100; } }
.aichip-glow { animation: aichip-glow 3.2s ease-in-out infinite; }
@keyframes aichip-glow { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
.aichip-sheen { animation: aichip-sheen 5.5s ease-in-out infinite; }
@keyframes aichip-sheen { 0% { transform: translateX(-120%) skewX(-18deg); } 55%, 100% { transform: translateX(220%) skewX(-18deg); } }
.aichip-text { animation: aichip-text 3.2s ease-in-out infinite; }
@keyframes aichip-text { 0%, 100% { text-shadow: 0 0 1.2cqw rgba(94,234,212,.35); } 50% { text-shadow: 0 0 2.6cqw rgba(94,234,212,.9); } }
.aichip-particle { animation-name: aichip-rise; animation-timing-function: ease-out; animation-iteration-count: infinite; }
@keyframes aichip-rise {
  0% { transform: translateZ(6cqw) scale(1); opacity: 0; }
  15% { opacity: 1; }
  100% { transform: translateZ(30cqw) scale(.4); opacity: 0; }
}
.aichip-led { animation: aichip-led 1.6s steps(2, jump-none) infinite; }
@keyframes aichip-led { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .aichip-board, .aichip-flow, .aichip-glow, .aichip-sheen, .aichip-text, .aichip-particle, .aichip-led { animation: none !important; }
  .aichip-board { transform: scale(1.42) rotateX(58deg) rotateZ(-45deg); }
}
`;

export default function AiChip({ className = "" }: { className?: string }) {
  const traces = useMemo(makeTraces, []);
  const pads = useMemo(makePads, []);

  // board is 64cqw wide; 1 board unit (of 100) = 0.64cqw
  const B = 64;
  const u = (n: number) => `${((n * B) / 100).toFixed(3)}cqw`;
  const chipW = u(CHIP_MAX - CHIP_MIN);

  return (
    <div className={`aichip-scene relative select-none ${className}`} aria-hidden="true">
      <style>{CSS}</style>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="aichip-board relative" style={{ width: `${B}cqw`, height: `${B}cqw` }}>
          {/* ---------- board surface ---------- */}
          <div
            className="absolute inset-0 rounded-[2cqw]"
            style={{
              background: "radial-gradient(circle at 50% 50%, #0d2420 0%, #07130f 55%, #040b09 100%)",
              boxShadow: "0 0 0 0.25cqw rgba(94,234,212,.18), 0 3cqw 8cqw rgba(0,0,0,.6)",
              maskImage: "radial-gradient(circle at 50% 50%, black 62%, transparent 74%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 62%, transparent 74%)",
            }}
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <defs>
                <pattern id="aichip-grid" width="4" height="4" patternUnits="userSpaceOnUse">
                  <path d="M4 0H0V4" fill="none" stroke="rgba(148,163,160,.08)" strokeWidth=".15" />
                </pattern>
                <radialGradient id="aichip-under" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(45,212,191,.55)" />
                  <stop offset="100%" stopColor="rgba(45,212,191,0)" />
                </radialGradient>
              </defs>
              <rect width="100" height="100" fill="url(#aichip-grid)" />
              {pads.map((p, i) => (
                <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx=".15" fill={`rgba(203,213,210,${p.o.toFixed(2)})`} />
              ))}
              {/* glow under the chip */}
              <circle className="aichip-glow" cx="50" cy="50" r="30" fill="url(#aichip-under)" />
              {/* circuit lines */}
              {traces.map((t, i) => (
                <g key={i}>
                  <path d={t.d} fill="none" stroke="rgba(170,190,185,.35)" strokeWidth=".45" strokeLinejoin="round" />
                  <circle cx={t.end[0]} cy={t.end[1]} r=".9" fill="#0b1513" stroke="rgba(212,175,95,.75)" strokeWidth=".35" />
                  {t.pulse && (
                    <>
                      <path
                        d={t.d}
                        pathLength={100}
                        fill="none"
                        stroke="rgba(45,212,191,.35)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeDasharray="10 200"
                        className="aichip-flow"
                        style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s`, animationDirection: t.reverse ? "reverse" : "normal" }}
                      />
                      <path
                        d={t.d}
                        pathLength={100}
                        fill="none"
                        stroke="#b6fff3"
                        strokeWidth=".55"
                        strokeLinecap="round"
                        strokeDasharray="10 200"
                        className="aichip-flow"
                        style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s`, animationDirection: t.reverse ? "reverse" : "normal" }}
                      />
                    </>
                  )}
                </g>
              ))}
              {/* gold pins on the board around the chip */}
              {Array.from({ length: 4 }).map((_, side) =>
                Array.from({ length: 16 }).map((__, k) => {
                  const v = CHIP_MIN + 1.6 + k * ((CHIP_MAX - CHIP_MIN - 3.2) / 15);
                  const a = CHIP_MAX - 0.4;
                  const b = CHIP_MAX + PIN_OUT;
                  const [x1, y1, x2, y2] =
                    side === 0 ? [a, v, b, v] : side === 1 ? [v, a, v, b] : side === 2 ? [100 - a, v, 100 - b, v] : [v, 100 - a, v, 100 - b];
                  return <line key={`${side}-${k}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d9b25f" strokeWidth=".55" strokeLinecap="round" />;
                }),
              )}
            </svg>
          </div>

          {/* ---------- capacitors ---------- */}
          {CAPS.map((c, i) => (
            <div key={i} className="absolute" style={{ left: u(c.x), top: u(c.y), width: u(3), height: u(3), transformStyle: "preserve-3d" }}>
              <Box
                w={u(3)}
                h={u(3.2)}
                top={{ borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #fff3c4, #c9a04a 55%, #7a5a1c)" }}
                side={{ background: "linear-gradient(90deg, #5b4314, #d6ad57 50%, #5b4314)" }}
              />
            </div>
          ))}

          {/* ---------- small chips ---------- */}
          {SMALL_CHIPS.map((c, i) => (
            <div key={c.label} className="absolute" style={{ left: u(c.x), top: u(c.y), width: u(c.s), height: u(c.s), transformStyle: "preserve-3d" }}>
              <Box
                w={u(c.s)}
                h={u(2.2)}
                top={{
                  borderRadius: "0.5cqw",
                  background: "linear-gradient(135deg, #2b3134, #0c0f10)",
                  border: "0.15cqw solid rgba(255,255,255,.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: "0.5cqw",
                }}
                side={{ background: "repeating-linear-gradient(90deg, #d9b25f 0 0.25cqw, #1a1d1f 0.25cqw 0.75cqw)" }}
              >
                <span className="font-bold tracking-wider text-white/85" style={{ fontSize: "1.25cqw" }}>{c.label}</span>
                <span className="aichip-led rounded-full bg-emerald-300" style={{ width: "0.7cqw", height: "0.7cqw", animationDelay: `${i * 0.4}s`, boxShadow: "0 0 1cqw #5eead4" }} />
              </Box>
            </div>
          ))}

          {/* ---------- main AI chip ---------- */}
          <div
            className="absolute"
            style={{ left: u(CHIP_MIN), top: u(CHIP_MIN), width: chipW, height: chipW, transformStyle: "preserve-3d" }}
          >
            {/* base layer with gold pin rows on its sides */}
            <Box
              w={chipW}
              h="1.6cqw"
              top={{ background: "#15191b" }}
              side={{ background: "repeating-linear-gradient(90deg, #e2bb66 0 0.3cqw, #111416 0.3cqw 0.85cqw)" }}
            />
            {/* raised body */}
            <div className="absolute" style={{ inset: "1.1cqw", transform: "translateZ(1.6cqw)", transformStyle: "preserve-3d" }}>
              <Box
                w={u(CHIP_MAX - CHIP_MIN - 3.44)}
                h="2.4cqw"
                top={{
                  borderRadius: "0.9cqw",
                  background: "linear-gradient(135deg, #3a4044 0%, #16191b 45%, #0a0c0d 100%)",
                  border: "0.2cqw solid rgba(255,255,255,.14)",
                  overflow: "hidden",
                  boxShadow: "inset 0 0 2cqw rgba(0,0,0,.6)",
                }}
                side={{ background: "linear-gradient(180deg, #2a2f32, #0b0d0e)" }}
              >
                <div
                  className="absolute rounded-[0.6cqw]"
                  style={{ inset: "1.6cqw", border: "0.18cqw solid rgba(94,234,212,.25)", background: "linear-gradient(135deg, rgba(255,255,255,.05), rgba(0,0,0,.25))" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="aichip-text font-bold text-white"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "8.5cqw", lineHeight: 1, letterSpacing: "-0.2cqw" }}
                  >
                    AI
                  </span>
                </div>
                <div
                  className="aichip-sheen absolute inset-y-0 left-0 w-1/3"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent)" }}
                />
              </Box>
            </div>

            {/* data particles rising from the chip */}
            {PARTICLES.map((p, i) => (
              <div
                key={i}
                className="aichip-particle absolute rounded-full"
                style={{
                  left: `${((p.x - CHIP_MIN) / (CHIP_MAX - CHIP_MIN)) * 100}%`,
                  top: `${((p.y - CHIP_MIN) / (CHIP_MAX - CHIP_MIN)) * 100}%`,
                  width: "0.9cqw",
                  height: "0.9cqw",
                  background: "#c9fff6",
                  boxShadow: "0 0 1.4cqw 0.3cqw rgba(45,212,191,.8)",
                  animationDuration: `${p.dur}s`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
