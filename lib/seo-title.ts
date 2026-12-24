// lib/seo-title.ts
// Picks the first title candidate that fits Google's ~60-character display limit.
// The layout template adds " | Legal Galaxy"; when that would make a title too long,
// the candidate is returned as an absolute title without the suffix.
import type { Metadata } from "next";

const SUFFIX = " | Legal Galaxy";
const MAX = 60;

export function fitTitle(...candidates: (string | undefined | null)[]): NonNullable<Metadata["title"]> {
  const list = candidates.filter((c): c is string => !!c && c.trim().length > 0).map((c) => c.trim());
  for (const c of list) {
    if ((c + SUFFIX).length <= MAX) return c;
    if (c.length <= MAX) return { absolute: c };
  }
  const shortest = list.reduce((a, b) => (b.length < a.length ? b : a), list[0] ?? "Legal Galaxy");
  return { absolute: shortest };
}

export function titleText(t: NonNullable<Metadata["title"]>): string {
  if (typeof t === "string") return t;
  if ("absolute" in t && t.absolute) return t.absolute;
  return "";
}
