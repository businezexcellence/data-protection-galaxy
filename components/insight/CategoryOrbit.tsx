"use client";

// components/insight/CategoryOrbit.tsx
// Scroll animation for the /insight page: an orbit carousel.
// Each insight category is a planet circling a star on a tilted orbit. While the
// visitor scrolls, the screen stays pinned and the whole system turns, bringing
// one category planet after another to the front, where it grows to full size
// next to its card (count + latest articles + a button that filters the list).
// Planets behind the star pass behind it.
//
// Built for speed: only transform and opacity change, one passive scroll
// listener, at most one update per frame and only while the section is on
// screen. The planet pictures are our own renders, served at the size the
// screen needs (srcset 600 / 1000 / 1600 px, so they stay sharp when zoomed).

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type OrbitStop = {
  id: string;
  label: string;
  planet: string; // file stem in /images/insight-planets
  count: number;
  latest: { title: string; slug: string; date: string }[];
};

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const TAU = Math.PI * 2;

export function planetSrc(stem: string) {
  return {
    src: `/images/insight-planets/${stem}-1000.webp`,
    srcSet: `/images/insight-planets/${stem}-600.webp 600w, /images/insight-planets/${stem}-1000.webp 1000w, /images/insight-planets/${stem}-1600.webp 1600w`,
  };
}

export default function CategoryOrbit({ stops, onPick }: { stops: OrbitStop[]; onPick: (id: string) => void }) {
  const N = stops.length;
  const sectionRef = useRef<HTMLElement>(null);
  const planetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGEllipseElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlain(true);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0, active = false, lastCounter = -1, lastSize = "";

    const update = () => {
      raf = 0;
      const vw = window.innerWidth, vh = window.innerHeight;
      const mobile = vw < 768;
      const r = section.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh));
      const s = p * (N - 1); // which category is at the front (fractional)

      // orbit geometry (px): centre, radii
      const cx = mobile ? vw * 0.5 : vw * 0.68;
      const cy = mobile ? vh * 0.36 : vh * 0.5;
      const a = mobile ? vw * 0.42 : Math.min(vw * 0.24, 440); // desktop: stays clear of the card on the left
      const b = a * (mobile ? 0.42 : 0.36);
      const base = Math.min(vh * (mobile ? 0.3 : 0.5), mobile ? 260 : 460); // planet size at the front
      const size = `${vw}x${vh}`;
      if (size !== lastSize && pathRef.current) {
        lastSize = size;
        const e = pathRef.current;
        e.setAttribute("cx", cx.toFixed(1));
        e.setAttribute("cy", cy.toFixed(1));
        e.setAttribute("rx", a.toFixed(1));
        e.setAttribute("ry", b.toFixed(1));
        // planet box size changes only with the window size (no re-layout while scrolling)
        planetRefs.current.forEach((el) => {
          if (el) el.style.width = el.style.height = `${base}px`;
        });
      }

      for (let i = 0; i < N; i++) {
        const el = planetRefs.current[i];
        if (!el) continue;
        // angle: the active one sits at the front (bottom of the ellipse, PI/2)
        const th = Math.PI / 2 + (i - s) * (TAU / N);
        const x = cx + a * Math.cos(th);
        const y = cy + b * Math.sin(th);
        const depth = Math.sin(th); // 1 = front, -1 = back
        const k = (depth + 1) / 2;
        const scale = 0.16 + 0.84 * Math.pow(k, 2.2);
        el.style.transform = `translate3d(${(x - base / 2).toFixed(1)}px, ${(y - base / 2).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.35 + 0.65 * k).toFixed(3);
        el.style.zIndex = String(depth > 0 ? 20 + Math.round(depth * 10) : 5 + Math.round((depth + 1) * 4));

        const card = cardRefs.current[i];
        if (card) {
          const d = Math.abs(i - s);
          const o = clamp(1 - d * 2.4);
          card.style.opacity = o.toFixed(3);
          card.style.transform = `translate3d(0, ${((i - s) * 40).toFixed(1)}px, 0)`;
          card.style.visibility = o > 0.01 ? "visible" : "hidden";
          card.style.pointerEvents = o > 0.6 ? "auto" : "none";
        }
      }
      const cur = Math.round(clamp(s, 0, N - 1));
      if (cur !== lastCounter && counterRef.current) {
        lastCounter = cur;
        counterRef.current.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      section.toggleAttribute("data-offscreen", !active);
      if (active) onScroll();
    }, { rootMargin: "200px 0px" });
    io.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    active = true;
    update();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [N]);

  const Card = ({ st, i }: { st: OrbitStop; i: number }) => (
    <div className="max-w-md">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-fuchsia-300/70" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-fuchsia-200/90">
          {String(i + 1).padStart(2, "0")} · {st.count} {st.count === 1 ? "insight" : "insights"}
        </span>
      </div>
      <h3 className="mt-4 text-4xl font-bold leading-[1.02] tracking-tight text-white drop-shadow-lg lg:text-6xl">{st.label}</h3>
      <ul className="mt-6 space-y-3">
        {st.latest.map((a) => (
          <li key={a.slug}>
            <Link href={`/insight/${a.slug}`} className="group block rounded-xl border border-white/10 bg-black/30 px-4 py-3 transition-colors hover:border-fuchsia-300/40 hover:bg-black/45">
              <span className="line-clamp-2 text-sm font-medium text-gray-100 group-hover:text-white md:text-base">{a.title}</span>
              <span className="mt-1 block text-xs text-gray-400">{a.date}</span>
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onPick(st.id)}
        className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-6 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:brightness-110"
      >
        Show {st.label} insights <span aria-hidden="true">→</span>
      </button>
    </div>
  );

  if (plain) {
    return (
      <section aria-label="Insight categories" className="px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          {stops.map((st, i) => (
            <div key={st.id} className="flex flex-col gap-6 sm:flex-row sm:items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...planetSrc(st.planet)} sizes="160px" alt="" width={160} height={160} loading="lazy" className="h-40 w-40 shrink-0" />
              <Card st={st} i={i} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} aria-label="Insight categories" className="relative" style={{ height: `${Math.round(N * 70 + 40)}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* the orbit path */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <ellipse ref={pathRef} fill="none" stroke="rgba(240,171,252,.22)" strokeDasharray="2 7" />
        </svg>

        {/* the star in the middle */}
        <div className="pointer-events-none absolute left-1/2 top-[36%] z-[12] w-[30vw] max-w-[180px] -translate-x-1/2 -translate-y-1/2 md:left-[68%] md:top-1/2 md:w-[20vw] md:max-w-[300px]">
          <div className="lg-sun-pulse">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...planetSrc("fire")} sizes="(min-width: 768px) 22vw, 30vw" alt="" width={1000} height={1000} loading="lazy" decoding="async" className="lg-sun-spin h-auto w-full" />
          </div>
        </div>

        {/* the category planets */}
        {stops.map((st, i) => (
          <div
            key={st.id}
            ref={(el) => {
              planetRefs.current[i] = el;
            }}
            className="pointer-events-none absolute left-0 top-0 will-change-transform"
            style={{ width: 300, height: 300, opacity: 0 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...planetSrc(st.planet)} sizes="(min-width: 768px) 46vh, 30vh" alt="" width={1000} height={1000} loading="lazy" decoding="async" className="h-full w-full" />
          </div>
        ))}

        {/* the card of the category at the front */}
        {stops.map((st, i) => (
          <div
            key={st.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute inset-x-0 bottom-[6svh] z-40 px-6 will-change-transform md:top-[120px] md:bottom-[4svh] md:left-[6%] md:right-auto md:flex md:w-[36%] md:items-center md:px-0"
            style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
          >
            <Card st={st} i={i} />
          </div>
        ))}

        <div className="pointer-events-none absolute left-1/2 top-[84px] z-40 -translate-x-1/2 md:top-[104px]">
          <span ref={counterRef} className="font-mono text-xs tracking-[0.3em] text-white/60">
            01 / {String(N).padStart(2, "0")}
          </span>
        </div>
        <div className="pointer-events-none absolute right-5 top-1/2 z-40 h-40 w-px -translate-y-1/2 bg-white/15 md:right-8">
          <div ref={barRef} className="h-full w-full origin-top bg-gradient-to-b from-fuchsia-300 to-cyan-300" style={{ transform: "scaleY(0)" }} />
        </div>
      </div>
    </section>
  );
}
