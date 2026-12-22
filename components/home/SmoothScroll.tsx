"use client";

// components/home/SmoothScroll.tsx
// Smooth (eased) mouse-wheel scrolling for the home page, like on premium sites.
// - Only for a mouse or trackpad on desktop; phones keep their own native scrolling.
// - Off for people who prefer reduced motion.
// - Never takes over inside scrollable boxes (menus, modals, tables), with Ctrl (zoom),
//   or while a dialog has locked the page.
// - Keyboard, scrollbar and in-page links keep working: the easing follows them.
// ~1 KB, no library, and it only runs while the page is actually moving.

import { useEffect } from "react";

const EASE = 0.1; // share of the remaining distance covered per 60 fps frame

function scrollsInside(start: EventTarget | null, deltaY: number): boolean {
  let el = start instanceof Element ? start : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = getComputedStyle(el);
    const y = style.overflowY;
    if ((y === "auto" || y === "scroll") && el.scrollHeight > el.clientHeight + 1) {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const root = document.documentElement;
    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let last = 0;
    let running = false;

    const max = () => root.scrollHeight - window.innerHeight;

    const frame = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      const k = 1 - Math.pow(1 - EASE, dt / 16.7);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
      }
      window.scrollTo({ top: current, behavior: "instant" as ScrollBehavior });
      if (running) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // sideways swipes stay native
      if (root.style.overflow === "hidden" || document.body.style.overflow === "hidden") return;
      if (scrollsInside(e.target, e.deltaY)) return;
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 40;
      else if (e.deltaMode === 2) d *= window.innerHeight;
      e.preventDefault();
      if (!running) current = window.scrollY;
      target = Math.max(0, Math.min(max(), (running ? target : window.scrollY) + d));
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    // keyboard, scrollbar drag, links: follow where the page went
    const onScroll = () => {
      if (!running) target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
