"use client";

// components/galaxy/SpaceHero.tsx
// The /galaxy hero background, built for speed:
//
// 1. Every visitor first gets a still picture of the 3D star system
//    (public/images/galaxy/space-*.webp, ~10-25 KB, rendered from SpaceScene),
//    with a real link on each planet. It shows at once and costs nothing to run.
// 2. Only on a desktop/laptop with a mouse, enough CPU cores and no data-saver,
//    and only after the page has fully loaded and the browser is idle, the live
//    WebGL scene (SpaceScene, its own small JS file) is loaded and fades in over
//    the picture. If the device can't run it smoothly, it switches itself off
//    and the picture stays.
// Phones never download or run the 3D scene.

import Link from "next/link";
import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import type { SceneBody } from "@/components/galaxy/SpaceScene";
import { POSTER_SPOTS } from "@/data/galaxy-scene";

type SceneProps = {
  bodies: SceneBody[];
  className?: string;
  onTravelStart?: () => void;
  onReady?: () => void;
  onGiveUp?: () => void;
};

function canRun3D() {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(any-pointer: fine)").matches) return false; // phones / tablets: picture only
  if (window.innerWidth < 1024) return false;
  if ((nav.hardwareConcurrency || 4) < 4) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$|^3g$/.test(nav.connection.effectiveType)) return false;
  return true;
}

export default function SpaceHero({ bodies, onTravelStart }: { bodies: SceneBody[]; onTravelStart?: () => void }) {
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!canRun3D()) return;
    let cancelled = false;
    let idle = 0;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const load = () => {
      import("@/components/galaxy/SpaceScene").then((m) => {
        if (!cancelled) setScene(() => m.default as ComponentType<SceneProps>);
      });
    };
    const afterLoad = () => {
      idle = w.requestIdleCallback ? w.requestIdleCallback(load, { timeout: 3000 }) : window.setTimeout(load, 1500);
    };
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", afterLoad);
      if (w.cancelIdleCallback) w.cancelIdleCallback(idle);
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#03100d] [container-type:size]">
      {/* ---- still picture + planet links (everyone) ---- */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 aspect-[390/844] w-[max(100cqw,46.21cqh)] min-[700px]:aspect-video min-[700px]:w-[max(100cqw,177.78cqh)] transition-opacity duration-700 ${live ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        aria-hidden={live || undefined}
      >
        <picture>
          <source
            media="(max-width: 699px)"
            srcSet="/images/galaxy/space-mobile-500.webp 500w, /images/galaxy/space-mobile-780.webp 780w"
            sizes="100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/galaxy/space-1700.webp"
            srcSet="/images/galaxy/space-1280.webp 1280w, /images/galaxy/space-1700.webp 1700w, /images/galaxy/space-2400.webp 2400w"
            sizes="100vw"
            alt="A star system: the DPDP Act as the sun, with each topic as a planet around it"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full select-none"
          />
        </picture>
        {bodies.map((b) => {
          const s = POSTER_SPOTS[b.id];
          if (!s) return null;
          const style = {
            "--dx": `${s.d.x}%`,
            "--dy": `${s.d.y}%`,
            "--dd": `${s.d.d}%`,
            "--mx": `${s.m?.x ?? 0}%`,
            "--my": `${s.m?.y ?? 0}%`,
            "--md": `${s.m?.d ?? 0}%`,
          } as CSSProperties;
          return (
            <Link
              key={b.id}
              href={b.path}
              tabIndex={live ? -1 : undefined}
              aria-label={b.name}
              title={b.name}
              style={style}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 aspect-square rounded-full outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 left-[var(--mx)] top-[var(--my)] w-[max(var(--md),40px)] min-[700px]:left-[var(--dx)] min-[700px]:top-[var(--dy)] min-[700px]:w-[max(var(--dd),40px)] ${s.m ? "" : "max-[699px]:hidden"}`}
            >
              <span className="pointer-events-none absolute left-1/2 top-full mt-1 max-[699px]:hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] text-white/85 transition-colors group-hover:border-cyan-300/70 group-hover:text-white group-focus-visible:border-cyan-300/70 sm:text-xs">
                {b.name}
              </span>
            </Link>
          );
        })}
      </div>

      {/* ---- live 3D scene (capable desktops only, loaded after the page) ---- */}
      {Scene && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <Scene
            bodies={bodies}
            onTravelStart={onTravelStart}
            onReady={() => setLive(true)}
            onGiveUp={() => {
              setLive(false);
              setScene(null);
            }}
          />
        </div>
      )}
    </div>
  );
}
