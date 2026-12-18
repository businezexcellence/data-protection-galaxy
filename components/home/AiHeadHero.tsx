"use client";

// components/home/AiHeadHero.tsx
// Home page hero visual: an open head with an AI "mind" inside.
//
// Base photo: "Artificial intelligence concept within a human head" by Zach M,
// free under the Unsplash License (edits allowed):
// https://unsplash.com/photos/artificial-intelligence-concept-within-a-human-head-7F9PhBM1gFM
// From it we cut out the head only (public/images/home/ai-head-*.webp): the
// grey studio background and the still particles were removed, and the
// opening of the head was made see-through.
//
// Everything that moves is drawn live on two canvases:
//   back canvas  (behind the head, seen through the opening):
//                the dark bowl and the far half of a galaxy of swirling particles
//   front canvas (in front of the head):
//                the glowing "AI" letters, the near half of the swirl, and a dome
//                of particles rising out of the head and turning round it
// The head and the particles move a little toward the mouse (depth). The canvases
// pause when off screen or when the tab is hidden, and show a still frame for
// visitors who ask for reduced motion.

import { useEffect, useRef, type PointerEvent } from "react";

// ---- geometry, in pixels of the cut-out image (1520 x 1329) ----
const IMG_W = 1520;
const IMG_H = 1329;
const BOWL = { cx: 662, cy: 497, a: 549, b: 200, angle: (-22.6 * Math.PI) / 180 };
const AI_TEXT = { x: 690, y: 505, size: 420 };
const DOME_H = 400; // how high the particle dome rises above the opening

const COLORS = ["#f4f8ff", "#f4f8ff", "#b9d6ee", "#a9cbe8", "#f2bd98", "#7ee8d6"];

type Sprite = HTMLCanvasElement;

/** A small shaded sphere, drawn once per colour and reused for every particle */
function makeSprite(color: string): Sprite {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(s * 0.38, s * 0.36, s * 0.04, s * 0.5, s * 0.5, s * 0.5);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.35, color);
  grad.addColorStop(0.85, shade(color, 0.45));
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2);
  g.fill();
  return c;
}

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
}

interface SwirlP { r: number; th: number; h: number; ph: number; size: number; c: number; w: number }
interface DomeP { th: number; t: number; speed: number; shell: number; size: number; c: number }

export default function AiHeadHero({ className = "" }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const parallax = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const box = boxRef.current;
    const back = backRef.current;
    const front = frontRef.current;
    if (!box || !back || !front) return;
    const bctx = back.getContext("2d");
    const fctx = front.getContext("2d");
    if (!bctx || !fctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = box.clientWidth < 520;
    const sprites = COLORS.map(makeSprite);

    const rand = (() => {
      let s = 1234567;
      return () => ((s = (s * 16807) % 2147483647) / 2147483647);
    })();

    // fewer particles on phones and slow machines (speed first)
    const coarse = !window.matchMedia("(any-pointer: fine)").matches;
    const lowEnd = coarse || (navigator.hardwareConcurrency || 8) <= 4;
    const SWIRL = small || lowEnd ? 150 : 300;
    const DOME = small || lowEnd ? 170 : 360;
    const FRAME_MS = lowEnd ? 1000 / 24 : 1000 / 30; // 24-30 fps is smooth for this and halves the work
    const swirl: SwirlP[] = Array.from({ length: SWIRL }, () => {
      const r = Math.sqrt(rand()) * 0.97;
      return {
        r,
        th: rand() * Math.PI * 2,
        h: rand() ** 2 * 0.9,
        ph: rand() * Math.PI * 2,
        size: 7 + rand() * 12,
        c: Math.floor(rand() * COLORS.length),
        w: 0.12 + (1 - r) * 0.35 + rand() * 0.05,
      };
    });
    const dome: DomeP[] = Array.from({ length: DOME }, () => ({
      th: rand() * Math.PI * 2,
      t: rand(),
      speed: 0.045 + rand() * 0.06,
      shell: 0.86 + rand() * 0.28,
      size: 6 + rand() * 12,
      c: Math.floor(rand() * COLORS.length),
    }));

    const cosA = Math.cos(BOWL.angle);
    const sinA = Math.sin(BOWL.angle);
    // u: along the opening (major axis); v: toward the viewer (minor axis, down on screen)
    const ux = cosA, uy = sinA, vx = -sinA, vy = cosA;

    let scale = 1;
    let dpr = 1;
    const resize = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1 : 1.5);
      scale = w / IMG_W;
      for (const c of [back, front]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      bakeText();
    };

    // The glowing "AI" letters are drawn ONCE into two small canvases (letters with
    // glow, and the glow alone), instead of a big blur every frame, which was slow.
    const TXT_W = 900, TXT_H = 760;
    const txtSharp = document.createElement("canvas");
    const txtGlow = document.createElement("canvas");
    function bakeText() {
      const k = dpr * scale;
      for (const [c, glowOnly] of [[txtSharp, false], [txtGlow, true]] as const) {
        c.width = Math.max(1, Math.round(TXT_W * k));
        c.height = Math.max(1, Math.round(TXT_H * k));
        const g = c.getContext("2d")!;
        g.setTransform(k, 0, 0, k, 0, 0);
        g.clearRect(0, 0, TXT_W, TXT_H);
        g.font = `700 ${AI_TEXT.size}px "Inter", "Segoe UI", Arial, sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = "#ffffff";
        if (glowOnly) {
          // shadow of letters drawn off the canvas = the glow alone
          g.shadowColor = "rgba(150,240,225,0.9)";
          g.shadowBlur = 85 * k;
          g.shadowOffsetX = 4000 * k;
          g.fillText("AI", TXT_W / 2 - 4000, TXT_H / 2);
        } else {
          g.shadowColor = "rgba(150,240,225,0.55)";
          g.shadowBlur = 55 * k;
          g.fillText("AI", TXT_W / 2, TXT_H / 2);
        }
      }
    }
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(box);

    let time = 0;
    let last = performance.now();
    let raf = 0;

    type Drawn = { z: number; x: number; y: number; s: number; c: number; a: number };
    const sorted: Drawn[] = [];
    const frontSwirl: Drawn[] = [];

    const drawBack = () => {
      const g = bctx;
      g.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      g.clearRect(0, 0, IMG_W, IMG_H);
      const px = parallax.current.x * 6;
      const py = parallax.current.y * 6;

      // clip to the opening (a little larger so no gap shows at the rim)
      g.save();
      g.beginPath();
      g.ellipse(BOWL.cx, BOWL.cy, BOWL.a + 8, BOWL.b + 8, BOWL.angle, 0, Math.PI * 2);
      g.clip();

      // bowl surface: dark navy with a light in the middle
      const pulse = 0.85 + Math.sin(time * 1.3) * 0.15;
      const bowl = g.createRadialGradient(BOWL.cx + 20, BOWL.cy + 60, 10, BOWL.cx, BOWL.cy, BOWL.a);
      bowl.addColorStop(0, `rgba(120,190,215,${0.55 * pulse})`);
      bowl.addColorStop(0.25, "rgba(40,70,100,0.95)");
      bowl.addColorStop(0.7, "#0b1524");
      bowl.addColorStop(1, "#03070c");
      g.fillStyle = bowl;
      g.fillRect(0, 0, IMG_W, IMG_H);

      // swirl particles, sorted back to front
      sorted.length = 0;
      for (const p of swirl) {
        const th = p.th + time * p.w;
        const cx = Math.cos(th) * p.r;
        const cz = Math.sin(th) * p.r; // +1 near the viewer
        const lift = p.h * (0.6 + 0.4 * Math.sin(time * 0.8 + p.ph)) * 120;
        const x = BOWL.cx + cx * BOWL.a * ux + cz * BOWL.b * vx + px;
        const y = BOWL.cy + cx * BOWL.a * uy + cz * BOWL.b * vy - lift + py;
        sorted.push({ z: cz, x, y, s: p.size * (0.75 + (cz + 1) * 0.25), c: p.c, a: 0.55 + (cz + 1) * 0.22 });
      }
      sorted.sort((m, n) => m.z - n.z);

      const drawP = (q: Drawn) => {
        g.globalAlpha = Math.min(1, q.a);
        g.drawImage(sprites[q.c], q.x - q.s / 2, q.y - q.s / 2, q.s, q.s);
      };
      let i = 0;
      for (; i < sorted.length && sorted[i].z < 0.1; i++) drawP(sorted[i]);

      g.restore();
      g.globalAlpha = 1;
      // the particles in front of the letters are drawn on the front canvas
      frontSwirl.length = 0;
      for (; i < sorted.length; i++) frontSwirl.push(sorted[i]);
    };

    const drawFront = () => {
      const g = fctx;
      g.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      g.clearRect(0, 0, IMG_W, IMG_H);
      const px = parallax.current.x * 16;
      const py = parallax.current.y * 12;
      const spin = time * 0.22 + parallax.current.x * 0.25;
      const bpx = parallax.current.x * 6;
      const bpy = parallax.current.y * 6;

      // letters and the particles in front of them: hidden only by the front lip of the head
      g.save();
      g.beginPath();
      g.ellipse(BOWL.cx, BOWL.cy, BOWL.a + 4, BOWL.b + 4, BOWL.angle, 0, Math.PI * 2);
      // plus everything above the long axis of the opening
      const far = 3000;
      // (drawn in the same turning direction as the ellipse, so the two add up)
      g.moveTo(BOWL.cx - ux * far, BOWL.cy - uy * far);
      g.lineTo(BOWL.cx - ux * far - vx * far, BOWL.cy - uy * far - vy * far);
      g.lineTo(BOWL.cx + ux * far - vx * far, BOWL.cy + uy * far - vy * far);
      g.lineTo(BOWL.cx + ux * far, BOWL.cy + uy * far);
      g.closePath();
      g.clip("nonzero");
      {
        const tx = AI_TEXT.x + bpx * 0.5 - TXT_W / 2;
        const ty = AI_TEXT.y + bpy * 0.5 - TXT_H / 2;
        g.drawImage(txtSharp, tx, ty, TXT_W, TXT_H);
        g.globalAlpha = 0.25 + 0.3 * (0.5 + 0.5 * Math.sin(time * 1.6)); // breathing glow
        g.drawImage(txtGlow, tx, ty, TXT_W, TXT_H);
        g.globalAlpha = 1;
      }
      for (const q of frontSwirl) {
        g.globalAlpha = Math.min(1, q.a);
        g.drawImage(sprites[q.c], q.x - q.s / 2, q.y - q.s / 2, q.s, q.s);
      }
      g.globalAlpha = 1;
      g.restore();

      sorted.length = 0;
      for (const p of dome) {
        const phi = p.t * Math.PI * 0.5 * 0.96;
        const th = p.th + spin + p.t * 0.9; // spiral as it rises
        const ring = Math.cos(phi) * p.shell;
        const cx = Math.cos(th) * ring;
        const cz = Math.sin(th) * ring;
        const up = Math.sin(phi) * p.shell;
        const x = BOWL.cx + cx * BOWL.a * 1.02 * ux + cz * BOWL.b * 1.02 * vx + px;
        const y = BOWL.cy + cx * BOWL.a * 1.02 * uy + cz * BOWL.b * 1.02 * vy - up * DOME_H + py;
        // fade in as it leaves the head, fade out near the top
        let a = Math.min(1, p.t / 0.18) * Math.min(1, (1 - p.t) / 0.25);
        if (cz > 0 && p.t < 0.22) a *= p.t / 0.22; // keep the front rim clean
        a *= 0.55 + (cz + 1) * 0.25;
        if (a <= 0.02) continue;
        sorted.push({ z: cz, x, y, s: p.size * (0.7 + (cz + 1) * 0.25), c: p.c, a });
      }
      sorted.sort((m, n) => m.z - n.z);
      for (const q of sorted) {
        g.globalAlpha = Math.min(1, q.a);
        g.drawImage(sprites[q.c], q.x - q.s / 2, q.y - q.s / 2, q.s, q.s);
      }
      g.globalAlpha = 1;
    };

    let headX = NaN, headY = NaN;
    const step = (now: number) => {
      raf = visible && !document.hidden ? requestAnimationFrame(step) : 0;
      if (now - last < FRAME_MS - 2) return; // frame cap
      const dt = Math.min((now - last) / 1000, 0.06);
      last = now;
      time += dt;
      for (const p of dome) {
        p.t += dt * p.speed;
        if (p.t >= 1) {
          p.t -= 1;
          p.th = Math.random() * Math.PI * 2;
        }
      }
      // ease the parallax toward the pointer
      const pr = parallax.current;
      pr.x += (pr.tx - pr.x) * 0.06;
      pr.y += (pr.ty - pr.y) * 0.06;
      // move the head only when the mouse moved (re-drawing the masked photo is costly)
      const hx = Math.round(pr.x * 600) / 1000, hy = Math.round(pr.y * 500) / 1000;
      if (headRef.current && (hx !== headX || hy !== headY)) {
        headX = hx; headY = hy;
        headRef.current.style.transform = `translate(${hx}%, ${hy}%)`;
      }
      drawBack();
      drawFront();
    };

    function start() {
      if (reduceMotion || raf || !started) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);

    // draw one still frame right away; start moving only after the page has loaded
    // and the browser is idle, so the animation never slows the first paint
    resize();
    time = 3;
    drawBack();
    drawFront();
    let idle = 0;
    let started = false;
    let alive = true;
    const begin = () => {
      if (!alive || started || reduceMotion) return;
      started = true;
      start();
    };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const later = () => { idle = ric ? ric(begin, { timeout: 2500 }) : window.setTimeout(begin, 1200); };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    // fonts arrive late: bake the letters again with the real font
    document.fonts?.ready.then(() => { bakeText(); if (!raf) { drawBack(); drawFront(); } });

    return () => {
      cancelAnimationFrame(raf);
      alive = false; // stops a pending idle start
      window.clearTimeout(idle);
      window.removeEventListener("load", later);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    parallax.current.tx = (e.clientX - r.left) / r.width - 0.5;
    parallax.current.ty = (e.clientY - r.top) / r.height - 0.5;
  };
  const onLeave = () => {
    parallax.current.tx = 0;
    parallax.current.ty = 0;
  };

  const headMask = "url(/images/home/ai-head-1520.webp)";
  const bottomFade = "linear-gradient(180deg, #000 72%, transparent 100%)";

  return (
    <div
      ref={boxRef}
      className={`relative select-none ${className}`}
      style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
    >
      {/* soft sea-green light behind the head */}
      <div
        className="pointer-events-none absolute"
        style={{ left: "10%", top: "8%", width: "80%", height: "80%", background: "radial-gradient(circle at 45% 40%, rgba(45,212,191,.22), rgba(13,148,136,.08) 45%, transparent 70%)" }}
      />

      <canvas ref={backRef} className="absolute inset-0 h-full w-full" />

      {/* the head (photo cut-out), with a sea-green tint and a soft bottom edge */}
      <div ref={headRef} className="absolute inset-0" style={{ WebkitMaskImage: bottomFade, maskImage: bottomFade }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home/ai-head-1520.webp"
          srcSet="/images/home/ai-head-1000.webp 1000w, /images/home/ai-head-1520.webp 1520w"
          sizes="(min-width: 1024px) 560px, 90vw"
          alt="AI head made of light with swirling data particles, for AI governance and DPDP Act compliance"
          width={IMG_W}
          height={IMG_H}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full"
          style={{ filter: "brightness(.92) contrast(1.05)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(200deg, rgba(45,212,191,.55), rgba(13,148,136,.25) 45%, rgba(3,16,13,.2))",
            mixBlendMode: "soft-light",
            WebkitMaskImage: headMask,
            maskImage: headMask,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
          }}
        />
      </div>

      <canvas ref={frontRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      <p className="absolute bottom-1 right-2 z-10 text-[10px] text-white/45">
        Photo:{" "}
        <a
          href="https://unsplash.com/@zachmmalin?utm_source=legal_galaxy&utm_medium=referral"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="underline-offset-2 hover:text-white/80 hover:underline"
        >
          Zach M
        </a>{" "}
        /{" "}
        <a
          href="https://unsplash.com/photos/artificial-intelligence-concept-within-a-human-head-7F9PhBM1gFM?utm_source=legal_galaxy&utm_medium=referral"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="underline-offset-2 hover:text-white/80 hover:underline"
        >
          Unsplash
        </a>
        {" "}· animation by Legal Galaxy
      </p>
    </div>
  );
}
