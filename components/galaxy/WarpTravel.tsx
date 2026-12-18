"use client";

// components/galaxy/WarpTravel.tsx
// "Space travel" when a planet is clicked on the /galaxy page.
//
// startWarp() is called from a planet link. The overlay then:
//   1. darkens space and fires a hyperspace jump: stars stretch into streaks
//      that rush out from the chosen planet, faster and faster
//   2. flies the camera to the planet: it slides to the centre and grows
//      until it fills the screen, its glow flooding the view
//   3. opens the topic page (prefetched at the start, so it is ready)
// Ctrl/Cmd/Shift/middle clicks keep the normal browser behaviour (new tab etc.).
// Visitors who ask for reduced motion go straight to the page.

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import Planet, { PLANET_SPECS, type PlanetKind } from "@/components/galaxy/Planet";

export interface WarpTarget {
  path: string;
  name: string;
  kind: PlanetKind;
  /** planet centre and diameter on screen, in CSS pixels */
  x: number;
  y: number;
  size: number;
}

const EVENT = "lg-warp";
const DURATION = 1500; // ms until the page opens

/** Use as a link's onClick: runs the warp instead of a plain page change. */
export function warpOnClick(e: MouseEvent<HTMLElement>, target: Omit<WarpTarget, "x" | "y" | "size">, planetEl: HTMLElement | null) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (typeof window === "undefined" || !(window as unknown as { __lgWarpReady?: boolean }).__lgWarpReady) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = (planetEl ?? e.currentTarget).getBoundingClientRect();
  e.preventDefault();
  window.dispatchEvent(
    new CustomEvent<WarpTarget>(EVENT, {
      detail: { ...target, x: r.left + r.width / 2, y: r.top + r.height / 2, size: Math.max(24, r.width) },
    }),
  );
}

export default function WarpOverlay() {
  const router = useRouter();
  // keep the router in a ref so a re-render never restarts the jump
  const routerRef = useRef(router);
  routerRef.current = router;
  const [target, setTarget] = useState<WarpTarget | null>(null);
  const [go, setGo] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // listen for planet clicks
  useEffect(() => {
    const w = window as unknown as { __lgWarpReady?: boolean };
    w.__lgWarpReady = true;
    const onWarp = (e: Event) => {
      const t = (e as CustomEvent<WarpTarget>).detail;
      routerRef.current.prefetch(t.path);
      setGo(false);
      setTarget(t);
    };
    window.addEventListener(EVENT, onWarp);
    return () => {
      w.__lgWarpReady = false;
      window.removeEventListener(EVENT, onWarp);
    };
  }, []);

  // run the jump
  useEffect(() => {
    if (!target) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const diag = Math.hypot(W, H);
    const [ar, ag, ab] = PLANET_SPECS[target.kind].atm;

    const stars = Array.from({ length: W < 640 ? 260 : 520 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: Math.random() * diag * 0.6 + 4,
      w: 0.6 + Math.random() * 1.6,
      hue: Math.random(),
    }));

    // start the camera move on the next frame so the CSS transition runs
    const kick = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)));

    const start = performance.now();
    let raf = 0;
    let lastR: number[] = stars.map((s) => s.r);
    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      const ease = p * p;
      // the vanishing point travels from the planet to the screen centre
      const ox = target.x + (W / 2 - target.x) * Math.min(1, p * 1.6);
      const oy = target.y + (H / 2 - target.y) * Math.min(1, p * 1.6);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = `rgba(2,8,10,${(0.35 + 0.4 * p).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
      const speed = 0.4 + 9 * ease;
      ctx.lineCap = "round";
      stars.forEach((s, i) => {
        const prev = lastR[i];
        s.r *= 1 + speed * 0.016 * 2.2;
        if (s.r > diag) {
          s.r = 4 + Math.random() * 40;
          lastR[i] = s.r;
          return;
        }
        const cos = Math.cos(s.a), sin = Math.sin(s.a);
        const alpha = Math.min(1, (s.r / diag) * 3) * (0.5 + 0.5 * p);
        ctx.strokeStyle = s.hue < 0.55 ? `rgba(220,255,250,${alpha.toFixed(3)})` : `rgba(${ar},${ag},${ab},${alpha.toFixed(3)})`;
        ctx.lineWidth = s.w * (0.6 + p * 1.4);
        ctx.beginPath();
        ctx.moveTo(ox + cos * prev, oy + sin * prev);
        ctx.lineTo(ox + cos * s.r, oy + sin * s.r);
        ctx.stroke();
        lastR[i] = s.r;
      });
      // the planet's light floods the view near the end
      if (p > 0.6) {
        const k = (p - 0.6) / 0.4;
        const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, diag * 0.6);
        g.addColorStop(0, `rgba(${ar},${ag},${ab},${(0.9 * k).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(${ar},${ag},${ab},${(0.35 * k).toFixed(3)})`);
        g.addColorStop(1, `rgba(3,16,13,${(0.6 * k).toFixed(3)})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      if (p < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        routerRef.current.push(target.path);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(kick);
      lastR = [];
    };
  }, [target]);

  // leave the overlay if the visitor comes back (e.g. browser back button)
  useEffect(() => {
    const onShow = () => setTarget(null);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  if (!target) return null;

  const W = typeof window !== "undefined" ? window.innerWidth : 1200;
  const H = typeof window !== "undefined" ? window.innerHeight : 800;
  const scale = (Math.hypot(W, H) * 1.3) / target.size;

  return (
    <div className="fixed inset-0 z-[200] cursor-wait" role="status" aria-live="polite">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* the planet flying toward the camera */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: target.x - target.size / 2,
          top: target.y - target.size / 2,
          width: target.size,
          height: target.size,
          transform: go ? `translate(${W / 2 - target.x}px, ${H / 2 - target.y}px) scale(${scale})` : "none",
          opacity: go ? 0 : 1,
          transition: `transform ${DURATION}ms cubic-bezier(.7,0,.85,.4), opacity ${DURATION * 0.35}ms ease-in ${DURATION * 0.62}ms`,
        }}
      >
        <Planet kind={target.kind} size={`${target.size}px`} />
      </div>
      <div className="absolute inset-x-0 bottom-[12%] text-center">
        <p className="inline-block rounded-full border border-white/15 bg-black/50 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
          Travelling to <span className="font-semibold text-cyan-200">{target.name}</span>…
        </p>
      </div>
    </div>
  );
}
