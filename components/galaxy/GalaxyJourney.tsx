"use client";

// components/galaxy/GalaxyJourney.tsx
// Scroll journey for the /galaxy page: the screen stays pinned while the visitor
// scrolls, and the camera flies into the star system and past each topic planet,
// one after another (planet comes in from deep space, stops beside its topic
// text, then rushes past the camera).
//
// Built for speed (our own code and our own images, no libraries):
//  - only transform and opacity change, so the browser moves layers on the
//    graphics card and never re-lays out or re-paints the page while scrolling
//  - one passive scroll listener, at most one update per frame, and only while
//    the journey is on screen; nothing runs when the visitor is not scrolling
//  - every planet picture (~35 KB) is only requested when its turn is close
//  - visitors who ask for reduced motion get a plain list instead

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type JourneyStop = {
  id: string;
  name: string;
  path: string;
  category: string;
  description: string;
  /** picture in /images/planets/big/<kind>.webp */
  kind: string;
};

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

export default function GalaxyJourney({ stops }: { stops: JourneyStop[] }) {
  const N = stops.length;
  const sectionRef = useRef<HTMLElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const starRefs = useRef<(HTMLDivElement | null)[]>([]);
  const planetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlain(true);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    let active = false;
    let lastCounter = -1;
    const loaded = new Set<number>();

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const mobile = vw < 768;
      const r = section.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh)); // 0..1 through the journey

      // s: where the camera is along the route (stop i is reached at s = i)
      const INTRO = 0.7;
      const s = p * (N - 1 + INTRO + 0.6) - INTRO;

      // the star system from the hero: we fly into it, it grows and fades
      const k = smooth((s + INTRO) / INTRO);
      if (posterRef.current) {
        posterRef.current.style.transform = `scale(${(1 + k * 0.7).toFixed(3)})`;
      }
      // two star layers zooming toward the camera, crossfading: endless flight
      starRefs.current.forEach((el, j) => {
        if (!el) return;
        const f = (((s + INTRO) * 0.55 + j * 0.5) % 1 + 1) % 1;
        el.style.transform = `scale(${(0.6 + f * 1.9).toFixed(3)})`;
        el.style.opacity = (Math.sin(Math.PI * f) * 0.9).toFixed(3);
      });
      if (hintRef.current) hintRef.current.style.opacity = (1 - clamp(p * 12)).toFixed(3);

      for (let i = 0; i < N; i++) {
        const t = s - i; // < 0: still ahead; 0: here; > 0: passed
        const planet = planetRefs.current[i];
        const text = textRefs.current[i];
        if (!planet || !text) continue;

        // load the picture a little before it is needed
        if (t > -2.2 && !loaded.has(i)) {
          const img = imgRefs.current[i];
          if (img && img.dataset.src) {
            if (img.dataset.srcset) img.srcset = img.dataset.srcset;
            img.src = img.dataset.src;
            loaded.add(i);
          }
        }

        const side = mobile ? 0 : i % 2 === 0 ? -1 : 1;
        if (t < -1.3 || t > 1.1) {
          planet.style.opacity = "0";
          planet.style.visibility = "hidden";
          text.style.opacity = "0";
          text.style.visibility = "hidden";
          text.style.pointerEvents = "none";
          continue;
        }
        planet.style.visibility = "visible";
        text.style.visibility = "visible";

        let scale: number, x: number, y: number, op: number;
        if (t <= 0) {
          // coming in from the centre of the view (far away) to its place
          const a = smooth((t + 1.3) / 1.1); // reaches 1 at t = -0.2 and rests
          scale = 0.08 + a * 0.92;
          x = side * a * (vw * 0.2);
          y = mobile ? -a * vh * 0.14 : 0;
          // appears only once the previous topic text has faded (no overlap)
          op = clamp((t + 0.72) / 0.3);
        } else {
          // rushing past the camera
          const b = clamp((t - 0.2) / 0.9);
          const e = b * b;
          scale = 1 + e * 3.2;
          x = side * (vw * 0.2 + e * vw * 0.55) + (mobile ? 0 : 0);
          y = mobile ? -vh * 0.14 - e * vh * 0.5 : 0;
          op = 1 - clamp((t - 0.55) / 0.5);
        }
        planet.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        planet.style.opacity = op.toFixed(3);

        const to = clamp(1 - Math.abs(t + 0.05) * 3.2);
        text.style.opacity = to.toFixed(3);
        text.style.transform = `translate3d(0, ${(-(t + 0.05) * 70).toFixed(1)}px, 0)`;
        text.style.pointerEvents = to > 0.6 ? "auto" : "none";
      }

      const cur = Math.round(clamp(s, 0, N - 1));
      if (cur !== lastCounter && counterRef.current) {
        lastCounter = cur;
        counterRef.current.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        if (active) onScroll();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    active = true;
    update();
    active = false;

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [N]);

  // ---- reduced motion: a plain list, nothing moves ----
  if (plain) {
    return (
      <section aria-label="Journey through the topics" className="relative px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-10">
          {stops.map((st, i) => (
            <div key={st.id} className="flex flex-col items-center gap-6 md:flex-row md:even:flex-row-reverse">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/planets/big/${st.kind}.webp`} alt="" width={560} height={560} loading="lazy" className="h-56 w-56" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">
                  {String(i + 1).padStart(2, "0")} · {st.category}
                </p>
                <h3 className="mt-2 text-3xl font-semibold text-white">{st.name}</h3>
                <p className="mt-3 text-gray-300">{st.description}</p>
                <Link href={st.path} className="mt-4 inline-flex text-cyan-300 hover:underline">
                  Explore →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Journey through the topics"
      className="relative"
      style={{ height: `${Math.round((N + 1.3) * 75)}svh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* the site's own space background (same picture and shade as the fixed page
            background, so the journey starts seamlessly), which we fly into */}
        <div ref={posterRef} className="absolute inset-0 overflow-hidden will-change-transform" style={{ transformOrigin: "50% 50%" }}>
          <div className="site-bg__photo absolute inset-0" />
          <div className="site-bg__shade absolute inset-0" />
        </div>
        {/* stars rushing toward the camera */}
        {["/images/galaxy/stars-a.webp", "/images/galaxy/stars-b.webp"].map((src, j) => (
          <div
            key={src}
            ref={(el) => {
              starRefs.current[j] = el;
            }}
            className="pointer-events-none absolute -inset-1/2 opacity-0 will-change-transform"
            style={{ backgroundImage: `url(${src})`, backgroundSize: j ? "380px" : "512px" }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(2,10,9,.4) 100%)" }} />

        {/* the topic planets */}
        {stops.map((st, i) => (
          <div key={st.id} className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              ref={(el) => {
                planetRefs.current[i] = el;
              }}
              className="w-[min(78vw,46vh)] md:w-[min(48vw,68vh)] aspect-square opacity-0 will-change-transform"
              style={{ visibility: "hidden" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                data-src={`/images/planets/big/${st.kind}.webp`}
                data-srcset={`/images/planets/big/${st.kind}-520.webp 520w, /images/planets/big/${st.kind}.webp 900w`}
                sizes="(min-width: 768px) 48vw, 78vw"
                alt=""
                width={900}
                height={900}
                decoding="async"
                className="h-full w-full"
              />
            </div>
          </div>
        ))}

        {/* the topic text beside each planet */}
        {stops.map((st, i) => (
          <div
            key={st.id}
            ref={(el) => {
              textRefs.current[i] = el;
            }}
            className={`absolute inset-x-0 bottom-[9svh] px-6 opacity-0 will-change-transform md:top-0 md:bottom-0 md:flex md:items-center md:px-0 ${
              i % 2 === 0 ? "md:left-[52%] md:right-[6%]" : "md:left-[6%] md:right-[52%]"
            }`}
            style={{ visibility: "hidden", pointerEvents: "none" }}
          >
            <div className="relative mx-auto max-w-md text-center md:mx-0 md:text-left">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none font-mono text-[5.5rem] font-bold leading-none text-transparent md:-left-3 md:-top-20 md:translate-x-0 md:text-[9rem]"
                style={{ WebkitTextStroke: "1px rgba(94,234,212,.28)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative flex items-center justify-center gap-3 md:justify-start">
                <span className="h-px w-8 bg-cyan-300/60" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-200/90">{st.category}</p>
              </div>
              <h3 className="relative mt-4 text-3xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-lg md:text-6xl">{st.name}</h3>
              <p className="relative mt-5 text-base text-gray-200 drop-shadow md:text-lg">{st.description}</p>
              <Link
                href={st.path}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-6 text-sm font-medium text-cyan-100 transition-colors hover:bg-cyan-300/20"
              >
                Explore <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        ))}

        {/* progress */}
        <div className="pointer-events-none absolute left-1/2 top-[88px] -translate-x-1/2 text-center md:top-[104px]">
          <span ref={counterRef} className="font-mono text-xs tracking-[0.3em] text-white/60">
            01 / {String(N).padStart(2, "0")}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
          <div ref={barRef} className="h-full origin-left bg-gradient-to-r from-cyan-300 to-emerald-300" style={{ transform: "scaleX(0)" }} />
        </div>
        <div ref={hintRef} />
      </div>
    </section>
  );
}
