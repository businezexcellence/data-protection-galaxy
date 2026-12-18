"use client";

// components/scorecard/RobotAssessor.tsx
// "AI assessor" visual for the /scorecard page: a robot that analyses the
// visitor's answers live.
//
// Base photo: "A white robot is standing in front of a black background" by
// Gabriele Malaspina, free under the Unsplash License (edits allowed):
// https://unsplash.com/photos/a-white-robot-is-standing-in-front-of-a-black-background-CjWsslYVnPI
// Helper layers made from the same photo (public/images/scorecard):
//   ai-robot-leds-0/1/2.jpg  the robot's amber lights, split in 3 groups, on black
//   ai-robot-mask.png        the robot's outline (keeps the scan beam on the robot)
//
// The robot was cut out of its black background (ai-robot-*.webp have transparency).
// What moves (CSS + SVG, no library):
//   - the robot floats gently
//   - holographic rings turn round the ear module; the bright arc there shows
//     how much of the assessment is done
//   - the amber lights twinkle in three groups, the eye glows
//   - a scan beam passes down the robot
//   - a light beam runs from the eye to a floating panel that shows live progress
//     and the area being checked (or the final score on the result page)
//   - each new answer sends a burst of data dots from the panel into the ear module
// It is decoration: hidden from screen readers (the same facts are on the page
// as text) and still for visitors who ask for reduced motion.

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// points in the photo, as % of its width / height (photo is 2576 x 1937)
const RATIO = 2576 / 1937;
const EAR = { x: 43.75, y: 30.8, r: 9.8 }; // r in % of width
const EYE = { x: 68.6, y: 37.3 };
const PANEL = { left: 73, top: 11, width: 26.5 };

interface Props {
  /** 0..1 share of questions answered (assessing) or the final score (result) */
  progress: number;
  /** number of answers given, used to fire the data burst */
  answered: number;
  total: number;
  /** area being checked now, e.g. "Consent" */
  label: string;
  mode?: "assessing" | "result";
  /** result mode: risk label such as "Medium Risk" */
  riskLabel?: string;
  className?: string;
}

const CSS = `
.rba { container-type: inline-size; }
.rba-float { animation: rba-float 7s ease-in-out infinite; }
@keyframes rba-float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-1.2cqw) rotate(-.4deg); } }
.rba-float2 { animation: rba-float 9s ease-in-out infinite reverse; }
.rba-spin { animation: rba-spin linear infinite; transform-origin: 50% 50%; transform-box: fill-box; }
@keyframes rba-spin { to { transform: rotate(360deg); } }
.rba-led { animation: rba-led 2.4s ease-in-out infinite; }
@keyframes rba-led { 0%, 100% { opacity: .15; } 50% { opacity: 1; } }
.rba-eye { animation: rba-eye 2.4s ease-in-out infinite; }
@keyframes rba-eye { 0%, 100% { opacity: .45; transform: translate(-50%,-50%) scale(.85); } 50% { opacity: 1; transform: translate(-50%,-50%) scale(1.1); } }
.rba-scan { animation: rba-scan 5.5s cubic-bezier(.45,.05,.55,.95) infinite; }
/* moved with transform (not "top"), so the browser does not re-layout every frame */
@keyframes rba-scan { 0% { transform: translateY(-100%); opacity: 0; } 10% { opacity: 1; } 85% { opacity: 1; } 100% { transform: translateY(714%); opacity: 0; } }
/* everything stops while the robot is off screen or the tab is hidden */
.rba[data-paused] *, .rba[data-paused] *::before { animation-play-state: paused !important; }
.rba-beam { animation: rba-beam 2.4s ease-in-out infinite; }
@keyframes rba-beam { 0%, 100% { opacity: .35; } 50% { opacity: .9; } }
.rba-bars span { animation: rba-bar 1.1s ease-in-out infinite; transform-origin: bottom; }
@keyframes rba-bar { 0%, 100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }
.rba-dash { animation: rba-dash 1.6s linear infinite; }
@keyframes rba-dash { to { stroke-dashoffset: -24; } }
/* phones: skip the two effects that repaint the most (dashed line, spinning rings) */
@media (pointer: coarse) { .rba-dash, .rba-spin { animation: none !important; } }
@media (prefers-reduced-motion: reduce) {
  .rba-float, .rba-float2, .rba-spin, .rba-led, .rba-eye, .rba-scan, .rba-beam, .rba-bars span, .rba-dash { animation: none !important; }
  .rba-scan { opacity: 0; }
  .rba-eye { transform: translate(-50%,-50%); }
}
`;

export default function RobotAssessor({ progress, answered, total, label, mode = "assessing", riskLabel, className = "" }: Props) {
  const pct = Math.max(0, Math.min(1, progress));
  const pctText = Math.round(pct * 100);
  const isResult = mode === "result";
  const fade = "linear-gradient(90deg, transparent 0%, #000 14%, #000 100%), linear-gradient(180deg, #000 75%, transparent 100%)";

  // progress arc round the ear module (SVG circle, r = 46 in a 100 box)
  const C = 2 * Math.PI * 46;

  // pause all the robot's animations while it is not on screen
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.removeAttribute("data-paused");
      else el.setAttribute("data-paused", "");
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`rba relative select-none ${className}`} style={{ aspectRatio: `${RATIO}` }} aria-hidden="true">
      <style>{CSS}</style>

      {/* soft light behind the robot */}
      <div className="absolute rounded-full" style={{ left: "20%", top: "0%", width: "60%", height: "90%", background: "radial-gradient(closest-side, rgba(45,212,191,.16), transparent)" }} />

      <div className="rba-float absolute inset-0">
        {/* robot cut-out (its black background was removed), soft at the left and bottom */}
        <div
          className="absolute inset-0"
          style={{ WebkitMaskImage: fade, maskImage: fade, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/scorecard/ai-robot-1600.webp"
            srcSet="/images/scorecard/ai-robot-1000.webp 1000w, /images/scorecard/ai-robot-1600.webp 1600w, /images/scorecard/ai-robot-2400.webp 2400w"
            sizes="(min-width: 1024px) 560px, 92vw"
            alt="AI robot assessor checking DPDP Act compliance answers"
            width={1600}
            height={1203}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full"
            style={{ filter: "brightness(.95) contrast(1.05)" }}
          />
          {/* sea-green tint on the robot only */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(120deg, rgba(45,212,191,.35), rgba(13,148,136,.1) 50%, rgba(45,212,191,.25))",
              mixBlendMode: "soft-light",
              WebkitMaskImage: "url(/images/scorecard/ai-robot-mask.png)",
              maskImage: "url(/images/scorecard/ai-robot-mask.png)",
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
            }}
          />
          {/* amber lights twinkling in three groups */}
          {[0, 1, 2].map((g) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={g}
              src={`/images/scorecard/ai-robot-leds-${g}.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              className="rba-led absolute inset-0 h-full w-full"
              style={{
                mixBlendMode: "screen",
                animationDelay: `${g * -0.8}s`,
                WebkitMaskImage: "url(/images/scorecard/ai-robot-mask.png)",
                maskImage: "url(/images/scorecard/ai-robot-mask.png)",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
            />
          ))}
          {/* scan beam, kept on the robot */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              WebkitMaskImage: "url(/images/scorecard/ai-robot-mask.png)",
              maskImage: "url(/images/scorecard/ai-robot-mask.png)",
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              mixBlendMode: "screen",
            }}
          >
            <div className="rba-scan absolute inset-x-0 top-0" style={{ height: "14%" }}>
              <div className="h-full w-full" style={{ background: "linear-gradient(180deg, transparent, rgba(45,212,191,.22) 75%, rgba(94,234,212,.55))" }} />
              <div className="w-full" style={{ height: ".3cqw", background: "#a7f3e8", boxShadow: "0 0 1.6cqw .4cqw rgba(45,212,191,.85)" }} />
            </div>
          </div>
        </div>

        {/* holographic rings round the ear module */}
        <svg
          viewBox="0 0 100 100"
          className="absolute overflow-visible"
          style={{
            left: `${EAR.x - EAR.r * 1.35}%`,
            top: `calc(${EAR.y}% - ${EAR.r * 1.35}cqw)`,
            width: `${EAR.r * 2.7}%`,
            mixBlendMode: "screen",
          }}
        >
          <g className="rba-spin" style={{ animationDuration: "26s" }}>
            <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(94,234,212,.45)" strokeWidth=".6" strokeDasharray="1.2 2.4" />
          </g>
          <g className="rba-spin" style={{ animationDuration: "14s", animationDirection: "reverse" }}>
            {Array.from({ length: 48 }).map((_, i) => {
              const a = (i / 48) * Math.PI * 2;
              const long = i % 4 === 0;
              return (
                <line
                  key={i}
                  x1={50 + Math.cos(a) * (long ? 38 : 40)}
                  y1={50 + Math.sin(a) * (long ? 38 : 40)}
                  x2={50 + Math.cos(a) * 42}
                  y2={50 + Math.sin(a) * 42}
                  stroke={long ? "#99f6e4" : "rgba(94,234,212,.55)"}
                  strokeWidth={long ? ".9" : ".5"}
                />
              );
            })}
          </g>
          {/* progress arc */}
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(94,234,212,.12)" strokeWidth="1.6" />
          <motion.circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#5eead4"
            strokeWidth="2"
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            strokeDasharray={C}
            initial={false}
            animate={{ strokeDashoffset: C * (1 - pct) }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ filter: "drop-shadow(0 0 1.5px #5eead4)" }}
          />
          <g className="rba-spin" style={{ animationDuration: "6s" }}>
            <path d="M 50 4 A 46 46 0 0 1 82 17" fill="none" stroke="#ccfbf1" strokeWidth="1" strokeLinecap="round" />
          </g>
        </svg>

        {/* eye glow */}
        <span
          className="rba-eye absolute rounded-full"
          style={{
            left: `${EYE.x}%`,
            top: `${EYE.y}%`,
            width: "4.5cqw",
            height: "4.5cqw",
            background: "radial-gradient(circle, rgba(255,245,200,.95), rgba(94,234,212,.55) 40%, transparent 70%)",
            mixBlendMode: "screen",
          }}
        />
      </div>

      {/* beam from the eye to the panel */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="rba-beam" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#5eead4" stopOpacity=".9" />
            <stop offset="1" stopColor="#5eead4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          className="rba-beam"
          points={`${EYE.x + 0.8},${EYE.y} ${PANEL.left},${PANEL.top + 4} ${PANEL.left},${PANEL.top + 34}`}
          fill="url(#rba-beam)"
          opacity=".35"
        />
        <line
          className="rba-dash"
          x1={EYE.x + 0.8}
          y1={EYE.y}
          x2={PANEL.left}
          y2={PANEL.top + 19}
          stroke="#99f6e4"
          strokeWidth=".35"
          strokeDasharray="4 8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* data burst: dots fly from the panel into the ear module on every answer */}
      <AnimatePresence>
        {!isResult && answered > 0 && (
          <div key={answered} className="pointer-events-none absolute inset-0">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                style={{ width: "1cqw", height: "1cqw", background: "#ccfbf1", boxShadow: "0 0 1.2cqw .3cqw rgba(45,212,191,.9)" }}
                initial={{ left: `${PANEL.left + 2}%`, top: `${PANEL.top + 10 + i * 2.5}%`, opacity: 0, scale: 1 }}
                animate={{ left: `${EAR.x}%`, top: `${EAR.y}%`, opacity: [0, 1, 1, 0], scale: [1, 1, 0.4] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, delay: i * 0.06, ease: "easeInOut" }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* floating status panel */}
      <div className="rba-float2 absolute" style={{ left: `${PANEL.left}%`, top: `${PANEL.top}%`, width: `${PANEL.width}%` }}>
        <div className="rounded-[1.6cqw] border border-cyan-300/30 bg-[#04201b]/75 shadow-[0_0_3cqw_rgba(45,212,191,.25)] backdrop-blur-md" style={{ padding: "max(8px, 1.8cqw)" }}>
          <div className="flex items-center justify-between" style={{ gap: "1cqw" }}>
            <span className="font-semibold uppercase text-cyan-300" style={{ fontSize: "max(9px, 1.6cqw)", letterSpacing: ".15em" }}>
              {isResult ? "Result" : "AI assessor"}
            </span>
            <span className="rounded-full bg-emerald-400" style={{ width: "1cqw", height: "1cqw", boxShadow: "0 0 1cqw #34d399" }} />
          </div>
          <div className="mt-[.8cqw] font-bold tabular-nums text-white" style={{ fontSize: "max(20px, 4.6cqw)", lineHeight: 1 }}>
            {pctText}%
          </div>
          <div className="text-gray-300" style={{ fontSize: "max(10px, 1.9cqw)", marginTop: ".4cqw" }}>
            {isResult ? riskLabel ?? "Readiness score" : `${answered}/${total} answered`}
          </div>
          {!isResult && (
            <>
              <div className="mt-[1.2cqw] text-gray-400" style={{ fontSize: "max(9px, 1.6cqw)" }}>
                Checking
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="truncate font-medium text-white"
                  style={{ fontSize: "max(11px, 2.1cqw)" }}
                >
                  {label}
                </motion.div>
              </AnimatePresence>
              <div className="rba-bars mt-[1cqw] flex items-end" style={{ height: "2.6cqw", gap: ".45cqw" }}>
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="flex-1 rounded-sm bg-cyan-300/80" style={{ height: "100%", animationDelay: `${(i % 5) * -0.18}s` }} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <p className="absolute bottom-0 left-0 text-[10px] text-white/40">
        Photo:{" "}
        <a
          href="https://unsplash.com/@gabrielemalaspina?utm_source=legal_galaxy&utm_medium=referral"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="underline-offset-2 hover:text-white/80 hover:underline"
        >
          Gabriele Malaspina
        </a>{" "}
        /{" "}
        <a
          href="https://unsplash.com/photos/a-white-robot-is-standing-in-front-of-a-black-background-CjWsslYVnPI?utm_source=legal_galaxy&utm_medium=referral"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="underline-offset-2 hover:text-white/80 hover:underline"
        >
          Unsplash
        </a>
      </p>
    </div>
  );
}
