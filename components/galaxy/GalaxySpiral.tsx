"use client";

// components/galaxy/GalaxySpiral.tsx
// Animated spiral galaxy behind the /galaxy page hero.
//
// Base image: "a purple and blue spiral shaped object with stars in the background"
// by Aron Visuals, free under the Unsplash License (edits allowed):
// https://unsplash.com/photos/a-purple-and-blue-spiral-shaped-object-with-stars-in-the-background-GdP2aN8GS7k
// We cropped it square round the core and shifted its colours to the site's
// sea-green (public/images/galaxy/galaxy-*.webp).
//
// GalaxySpiral (default export) is the star field for the whole hero;
// GalaxyDisk is the galaxy itself, centred on whatever box holds it.
// Motion:
//   - the outer arms turn slowly, the inner part turns faster, so the spiral
//     looks like it is winding (two layers of the same image, GPU transforms only)
//   - the core breathes with light
//   - a canvas star field twinkles and drifts, with an occasional shooting star
// Everything pauses when off screen or the tab is hidden, and stays still for
// visitors who ask for reduced motion.

import { useEffect, useRef } from "react";

const SRC = "/images/galaxy/galaxy-1400.webp";
const SRCSET = "/images/galaxy/galaxy-800.webp 800w, /images/galaxy/galaxy-1400.webp 1400w, /images/galaxy/galaxy-2000.webp 2000w";

const CSS = `
.gxs-outer { animation: gxs-turn 220s linear infinite; }
.gxs-inner { animation: gxs-turn 95s linear infinite; }
@keyframes gxs-turn { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
.gxs-core { animation: gxs-core 5s ease-in-out infinite; }
@keyframes gxs-core { 0%, 100% { opacity: .55; transform: translate(-50%,-50%) scale(.9); } 50% { opacity: .95; transform: translate(-50%,-50%) scale(1.08); } }
.gxs-paused .gxs-outer, .gxs-paused .gxs-inner, .gxs-paused .gxs-core { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .gxs-outer, .gxs-inner, .gxs-core { animation: none !important; }
}
`;

export default function GalaxySpiral({ className = "" }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1;
    type Star = { x: number; y: number; r: number; tw: number; ph: number; depth: number };
    let stars: Star[] = [];
    const makeStars = () => {
      const count = Math.round(Math.min(260, (w * h) / 5200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? 1.4 + Math.random() * 0.8 : 0.4 + Math.random() * 0.8,
        tw: 0.6 + Math.random() * 2.2,
        ph: Math.random() * Math.PI * 2,
        depth: 0.2 + Math.random() * 0.8,
      }));
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      makeStars();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShoot = 3 + Math.random() * 4;
    let time = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.tw + s.ph));
        const x = (s.x - time * 4 * s.depth + w) % w;
        ctx.globalAlpha = a * (0.4 + s.depth * 0.6);
        ctx.fillStyle = s.r > 1.3 ? "#e0fffa" : "#ffffff";
        ctx.beginPath();
        ctx.arc(x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (shoot) {
        const tail = 90;
        const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * tail, shoot.y - shoot.vy * tail);
        g.addColorStop(0, `rgba(220,255,250,${Math.min(1, shoot.life)})`);
        g.addColorStop(1, "rgba(94,234,212,0)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(shoot.x - shoot.vx * tail, shoot.y - shoot.vy * tail);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      nextShoot -= dt;
      if (!shoot && nextShoot <= 0) {
        const ang = (20 + Math.random() * 25) * (Math.PI / 180);
        shoot = { x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.35, vx: Math.cos(ang), vy: Math.sin(ang), life: 1.2 };
        nextShoot = 5 + Math.random() * 7;
      }
      if (shoot) {
        shoot.x += shoot.vx * 520 * dt;
        shoot.y += shoot.vy * 520 * dt;
        shoot.life -= dt;
        if (shoot.life <= 0) shoot = null;
      }
      draw();
      raf = visible && !document.hidden ? requestAnimationFrame(step) : 0;
    };
    const start = () => {
      if (reduce || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      document.documentElement.classList.toggle("gxs-paused", !visible);
      if (visible) start();
    });
    io.observe(box);
    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduce) draw();
    else start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={boxRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <style>{CSS}</style>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* keep the text above readable and fade into the page below */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(3,16,13,.55) 0%, rgba(3,16,13,.1) 30%, rgba(3,16,13,.15) 70%, #03100d 100%)" }} />
    </div>
  );
}

/**
 * The rotating galaxy image. Place it inside a positioned box: it centres itself
 * on that box and is `size` wide (a CSS length).
 */
export function GalaxyDisk({ size = "115%" }: { size?: string }) {
  const disk = "radial-gradient(circle at 50% 50%, #000 34%, rgba(0,0,0,.75) 48%, transparent 70%)";
  const inner = "radial-gradient(circle at 50% 50%, #000 14%, rgba(0,0,0,.6) 24%, transparent 36%)";
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2" style={{ width: size }} aria-hidden="true">
      <style>{CSS}</style>
      <div className="gxs-outer absolute inset-0" style={{ WebkitMaskImage: disk, maskImage: disk }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SRC} srcSet={SRCSET} sizes="(min-width: 1280px) 1400px, 150vw" alt="" width={1400} height={1400} fetchPriority="high" decoding="async" className="h-full w-full" />
      </div>
      <div className="gxs-inner absolute inset-0" style={{ WebkitMaskImage: inner, maskImage: inner }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SRC} srcSet={SRCSET} sizes="(min-width: 1280px) 1400px, 150vw" alt="" width={1400} height={1400} decoding="async" className="h-full w-full" />
      </div>
      <div
        className="gxs-core absolute left-1/2 top-1/2 rounded-full"
        style={{ width: "22%", height: "22%", background: "radial-gradient(circle, rgba(255,255,255,.55), rgba(196,181,253,.25) 35%, rgba(45,212,191,.08) 60%, transparent 72%)", mixBlendMode: "screen" }}
      />
    </div>
  );
}
