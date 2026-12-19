// components/guides/BookCover.tsx
// A guide shown as a hardback book: cloth cover, spine, page block and foil title.
// Pure CSS (styles in app/resources/guides/guide-book.css), no client JavaScript.

import type { CSSProperties } from "react";
import { getGuideCover } from "@/data/guide-covers";

interface BookCoverProps {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  /** Position in the series, shown as "No. 01" */
  number: number;
  size?: "shelf" | "hero";
  /** Render the cover title as an h3 (shelf) or keep it decorative (guide page has its own h1) */
  titleAs?: "h3" | "div";
  priority?: boolean;
}

export function BookCover({ slug, title, category, readTime, number, size = "shelf", titleAs = "div", priority = false }: BookCoverProps) {
  const c = getGuideCover(slug);
  const style = { "--c1": c.from, "--c2": c.to, "--foil": c.foil } as CSSProperties;
  const Title = titleAs;
  const hero = size === "hero";

  return (
    <div className={`lg-book ${hero ? "lg-book--hero" : "lg-book--shelf"}`} style={style} aria-hidden={titleAs === "div" ? true : undefined}>
      <div className="lg-book__pages" aria-hidden="true" />
      <div className="lg-book__cover">
        <span className="lg-book__spine" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/insight-planets/${c.planet}-${hero ? 600 : 240}.webp`}
          alt=""
          width={hero ? 600 : 240}
          height={hero ? 600 : 240}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="lg-book__planet"
        />
        <div className="lg-book__top">
          <span>Legal Galaxy</span>
          <span>No. {String(number).padStart(2, "0")}</span>
        </div>
        <span className="lg-book__rule" aria-hidden="true" />
        <Title className="lg-book__title">{title}</Title>
        <p className="lg-book__cat">{category}</p>
        <div className="lg-book__foot">
          <span>Privacy Guide</span>
          <span>{readTime}</span>
        </div>
      </div>
    </div>
  );
}
