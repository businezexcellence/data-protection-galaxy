"use client";

// components/guides/BookReader.tsx
// "Read as a book": the guide opens as a whole book on the screen — two pages side by side
// on wide screens, one page on phones — and the pages turn like paper.
//
// How it works (no libraries):
// - The guide HTML flows into CSS columns; each column is exactly one page.
// - The open spread is shown by sliding that flow sideways (transform only).
// - For a page turn, the old page(s) are cloned onto a "leaf" that rotates around the spine,
//   with the new page printed on its back. The clones exist only for the ~0.7 s of the turn.

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { BookOpen, ChevronLeft, ChevronRight, List, X } from "lucide-react";

interface BookReaderProps {
  title: string;
  html: string;
  onClose: () => void;
}

interface Layout {
  spread: boolean; // two pages side by side
  pageW: number;
  pageH: number;
  padX: number;
  padTop: number;
  padBottom: number;
  textW: number;
  textH: number;
  gap: number; // space between the text of two neighbouring pages
  step: number; // textW + gap: distance from one page to the next in the flow
  font: number;
}

const TURN_MS = 720;

function computeLayout(vw: number, vh: number): Layout {
  const spread = vw >= 980;
  const bar = 64; // top and bottom control bars
  const availH = Math.max(420, vh - bar * 2 - 16);
  let pageW: number;
  let pageH: number;
  if (spread) {
    const availW = vw - 150; // room for the side arrows
    pageW = Math.min(Math.round(availH / 1.38), Math.floor(availW / 2), 620);
    pageH = Math.min(availH, Math.round(pageW * 1.5));
  } else {
    pageW = Math.min(vw - 20, 560);
    pageH = availH;
  }
  const padX = Math.round(Math.min(48, Math.max(20, pageW * 0.085)));
  const padTop = 50;
  const padBottom = 46;
  const textW = pageW - padX * 2;
  const textH = pageH - padTop - padBottom;
  const gap = padX * 2;
  const font = Math.min(16.5, Math.max(14.5, pageW / 34));
  return { spread, pageW, pageH, padX, padTop, padBottom, textW, textH, gap, step: textW + gap, font };
}

export default function BookReader({ title, html, onClose }: BookReaderProps) {
  const [layout, setLayout] = useState<Layout | null>(null);
  const [page, setPage] = useState(0); // first page of the open spread (0-based)
  const [pages, setPages] = useState(1);
  const [chapters, setChapters] = useState<{ title: string; page: number }[]>([]);
  const [showToc, setShowToc] = useState(false);
  const flowRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const turning = useRef(false);
  const htmlObj = useRef({ __html: html });

  // ---------- layout ----------
  useEffect(() => {
    const fit = () => setLayout(computeLayout(window.innerWidth, window.innerHeight));
    fit();
    let t = 0;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(fit, 150);
    };
    window.addEventListener("resize", onResize);
    // lock the page behind the book
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t);
      document.documentElement.style.overflow = prev;
    };
  }, []);

  const per = layout?.spread ? 2 : 1;

  // position of an element inside the flow, as a page number
  const pageOfEl = useCallback(
    (el: Element): number => {
      const flow = flowRef.current;
      if (!flow || !layout) return 0;
      const x = el.getBoundingClientRect().left - flow.getBoundingClientRect().left;
      return Math.max(0, Math.floor((x + 2) / layout.step));
    },
    [layout]
  );

  // count pages and find where each chapter starts
  useLayoutEffect(() => {
    const flow = flowRef.current;
    if (!flow || !layout) return;
    const measure = () => {
      const n = Math.max(1, Math.round((flow.scrollWidth + layout.gap) / layout.step));
      setPages(n);
      const list: { title: string; page: number }[] = [];
      flow.querySelectorAll(":scope > h2").forEach((h) => {
        list.push({ title: h.textContent?.trim() || "Chapter", page: pageOfEl(h) });
      });
      setChapters(list);
      setPage((p) => Math.min(p - (p % (layout.spread ? 2 : 1)), Math.max(0, n - 1)));
    };
    measure();
    // web fonts change the text length; measure again once they are in
    document.fonts?.ready.then(measure).catch(() => {});
  }, [layout, pageOfEl]);

  const spreadStart = (p: number) => (layout?.spread ? p - (p % 2) : p);

  // ---------- page turn ----------
  const makeClone = useCallback(
    (p: number): HTMLElement | null => {
      const flow = flowRef.current;
      if (!flow || !layout) return null;
      const box = document.createElement("div");
      box.className = "lg-reader__clip";
      box.style.cssText = `left:${layout.padX}px;top:${layout.padTop}px;width:${layout.textW}px;height:${layout.textH}px;`;
      const c = flow.cloneNode(true) as HTMLElement;
      c.removeAttribute("id");
      c.style.transform = `translate3d(${-p * layout.step}px,0,0)`;
      c.style.transition = "none";
      box.appendChild(c);
      return box;
    },
    [layout]
  );

  const decorate = (face: HTMLElement, p: number, side: "left" | "right") => {
    // running head and page number, as on the real pages
    if (p < 0 || p >= pages) return;
    if (layout) face.style.setProperty("--pad", `${layout.padX}px`);
    const head = document.createElement("div");
    head.className = `lg-reader__head lg-reader__head--${side}`;
    head.textContent = side === "left" && layout?.spread ? title : chapterTitle(p);
    const num = document.createElement("div");
    num.className = "lg-reader__num";
    num.textContent = String(p + 1);
    face.append(head, num);
  };

  const chapterTitle = (p: number) => {
    let t = title;
    for (const c of chapters) if (c.page <= p) t = c.title;
    return t;
  };

  const turnTo = useCallback(
    (target: number) => {
      if (!layout || turning.current) return;
      const to = Math.max(0, Math.min(spreadStart(target), spreadStart(pages - 1)));
      if (to === page) return;
      const book = bookRef.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const forward = to > page;
      if (!book || reduce || Math.abs(to - page) > per * 6) {
        // big jumps (contents, links) and reduced motion: open straight at the page
        setPage(to);
        return;
      }
      turning.current = true;
      const { pageW, pageH, spread } = layout;
      const leaf = document.createElement("div");
      leaf.className = `lg-reader__leaf ${forward ? "lg-reader__leaf--fwd" : "lg-reader__leaf--back"}`;
      const front = document.createElement("div");
      front.className = "lg-reader__face lg-reader__face--front";
      const back = document.createElement("div");
      back.className = "lg-reader__face lg-reader__face--back";
      leaf.append(front, back);
      const extras: HTMLElement[] = [leaf];

      if (spread) {
        // right page turns over to the left (forward) or left page back to the right
        const left = forward ? pageW : 0;
        leaf.style.cssText = `left:${left}px;top:0;width:${pageW}px;height:${pageH}px;`;
        const oldTurning = forward ? page + 1 : page;
        const newShown = forward ? to : to + 1;
        const a = makeClone(oldTurning);
        const b = makeClone(newShown);
        if (a) front.appendChild(a);
        if (b) back.appendChild(b);
        decorate(front, oldTurning, forward ? "right" : "left");
        decorate(back, newShown, forward ? "left" : "right");
        // the page on the other side stays as it was until the leaf lands on it
        const hold = document.createElement("div");
        hold.className = "lg-reader__hold";
        hold.style.cssText = `left:${forward ? 0 : pageW}px;top:0;width:${pageW}px;height:${pageH}px;`;
        const holdPage = forward ? page : page + 1;
        const h = makeClone(holdPage);
        if (h) hold.appendChild(h);
        decorate(hold, holdPage, forward ? "left" : "right");
        extras.push(hold);
        book.appendChild(hold);
        book.appendChild(leaf);
        setPage(to);
        window.setTimeout(() => hold.remove(), TURN_MS * 0.5);
      } else {
        leaf.style.cssText = `left:0;top:0;width:${pageW}px;height:${pageH}px;`;
        if (forward) {
          const a = makeClone(page);
          if (a) front.appendChild(a);
          decorate(front, page, "left");
          book.appendChild(leaf);
          setPage(to);
        } else {
          // the previous page comes back over from the left
          leaf.classList.add("lg-reader__leaf--in");
          const a = makeClone(to);
          if (a) front.appendChild(a);
          decorate(front, to, "left");
          book.appendChild(leaf);
          window.setTimeout(() => setPage(to), TURN_MS - 40);
        }
      }
      window.setTimeout(() => {
        extras.forEach((e) => e.remove());
        turning.current = false;
      }, TURN_MS + 30);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layout, page, pages, per, makeClone, chapters, title]
  );

  const next = () => turnTo(page + per);
  const prev = () => turnTo(page - per);

  // keyboard: arrows turn, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") turnTo(page + per);
      else if (e.key === "ArrowLeft" || e.key === "PageUp") turnTo(page - per);
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, per, turnTo, onClose]);

  // swipe on touch screens
  const touch = useRef<{ x: number; y: number } | null>(null);

  // links inside the book: #anchors open the right page
  const onBookClick = (e: ReactMouseEvent) => {
    const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
    if (!a || !flowRef.current) return;
    const id = a.getAttribute("href")!.slice(1);
    const el = id ? flowRef.current.querySelector(`[id="${CSS.escape(id)}"]`) : null;
    if (!el) return;
    e.preventDefault();
    turnTo(pageOfEl(el));
  };

  const L = layout;
  const lastStart = spreadStart(pages - 1);
  const rightPage = page + 1;

  return (
    <div className="lg-reader" role="dialog" aria-modal="true" aria-label={`${title} — book view`}>
      {/* top bar */}
      <div className="lg-reader__bar">
        <span className="flex min-w-0 items-center gap-2 text-[13px] font-semibold text-white">
          <BookOpen className="h-4 w-4 shrink-0 text-emerald-300" />
          <span className="truncate">{title}</span>
        </span>
        <span className="ml-auto flex items-center gap-2">
          <div className="relative">
            <button type="button" onClick={() => setShowToc((v) => !v)} aria-expanded={showToc} className="lg-reader__btn">
              <List className="h-4 w-4" /> Contents
            </button>
            {showToc && (
              <ol className="lg-reader__toc">
                {chapters.map((c, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => {
                        setShowToc(false);
                        turnTo(c.page);
                      }}
                    >
                      <span>{c.title}</span>
                      <span className="tabular-nums text-gray-400">{c.page + 1}</span>
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <button type="button" onClick={onClose} className="lg-reader__btn" aria-label="Close the book">
            <X className="h-4 w-4" /> <span className="hidden sm:inline">Close book</span>
          </button>
        </span>
      </div>

      {/* the book */}
      <div className="lg-reader__stage">
        <button type="button" onClick={prev} disabled={page === 0} className="lg-reader__arrow lg-reader__arrow--prev" aria-label="Previous page">
          <ChevronLeft className="h-6 w-6" />
        </button>

        {L && (
          <div
            ref={bookRef}
            className={`lg-reader__book lg-ink ${L.spread ? "is-spread" : "is-single"}`}
            style={{ width: L.pageW * per, height: L.pageH, ["--lg-font" as string]: `${L.font}px`, ["--lg-text-h" as string]: `${L.textH}px` }}
            onClick={onBookClick}
            onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
            onTouchEnd={(e) => {
              const s = touch.current;
              touch.current = null;
              if (!s) return;
              const dx = e.changedTouches[0].clientX - s.x;
              const dy = e.changedTouches[0].clientY - s.y;
              if (Math.abs(dx) > 60 && Math.abs(dy) < 60) (dx < 0 ? next : prev)();
            }}
          >
            {/* page backgrounds */}
            <div className="lg-reader__page lg-reader__page--left" style={{ width: L.pageW }} />
            {L.spread && <div className="lg-reader__page lg-reader__page--right" style={{ left: L.pageW, width: L.pageW }} />}
            {L.spread && <div className="lg-reader__spine" style={{ left: L.pageW }} aria-hidden="true" />}

            {/* the text, flowing from page to page */}
            <div
              className="lg-reader__clip"
              style={{ left: L.padX, top: L.padTop, width: L.spread ? L.textW * 2 + L.gap : L.textW, height: L.textH }}
            >
              <div
                ref={flowRef}
                className="lg-reader__flow lg-article"
                style={{ height: L.textH, width: L.textW, columnWidth: L.textW, columnGap: L.gap, transform: `translate3d(${-page * L.step}px,0,0)` }}
                dangerouslySetInnerHTML={htmlObj.current}
              />
            </div>

            {/* running heads and page numbers */}
            <div className="lg-reader__head lg-reader__head--left" style={{ left: L.padX, width: L.textW }}>
              {L.spread ? title : chapterTitle(page)}
            </div>
            <div className="lg-reader__num" style={{ left: 0, width: L.pageW }}>{page + 1}</div>
            {L.spread && rightPage < pages && (
              <>
                <div className="lg-reader__head lg-reader__head--right" style={{ left: L.pageW + L.padX, width: L.textW }}>
                  {chapterTitle(rightPage)}
                </div>
                <div className="lg-reader__num" style={{ left: L.pageW, width: L.pageW }}>{rightPage + 1}</div>
              </>
            )}

            {/* page corner: click to turn */}
            {page < lastStart && (
              <button type="button" onClick={next} className="lg-reader__corner" aria-label="Turn the page" />
            )}
          </div>
        )}

        <button type="button" onClick={next} disabled={page >= lastStart} className="lg-reader__arrow lg-reader__arrow--next" aria-label="Next page">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* bottom bar */}
      <div className="lg-reader__bar lg-reader__bar--bottom">
        <button type="button" onClick={prev} disabled={page === 0} className="lg-reader__btn">
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>
        <span className="text-[13px] tabular-nums text-gray-300">
          {L?.spread && rightPage < pages ? `Pages ${page + 1}–${rightPage + 1}` : `Page ${page + 1}`} of {pages}
        </span>
        <button type="button" onClick={next} disabled={page >= lastStart} className="lg-reader__btn lg-reader__btn--primary">
          Turn page <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
