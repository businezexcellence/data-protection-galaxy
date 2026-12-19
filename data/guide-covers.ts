// data/guide-covers.ts
// Book-cover look for each guide (used on the guides shelf and on the guide page).
// The planet artwork is the site's own render in /public/images/insight-planets.

export interface GuideCover {
  /** Cover cloth colours, darkest last */
  from: string;
  to: string;
  /** Foil colour for the title rules and small caps */
  foil: string;
  /** Planet artwork on the cover */
  planet: "magenta" | "neon" | "ocean" | "coral" | "ice" | "metal" | "mint" | "magma" | "fire";
}

const COVERS: Record<string, GuideCover> = {
  "dpdpa-2023-complete-guide": { from: "#0f3d3a", to: "#05201e", foil: "#e9c46a", planet: "fire" },
  "gdpr-essentials-indian-companies": { from: "#1c2f6b", to: "#0b1433", foil: "#c9d6ff", planet: "neon" },
  "ccpa-cpra-overview": { from: "#1f4d2e", to: "#0a2414", foil: "#d9f99d", planet: "mint" },
  "gdpr-vs-dpdpa": { from: "#5a1d3c", to: "#2a0a1c", foil: "#f9c6dd", planet: "magenta" },
  "cross-border-data-transfer": { from: "#0c4a6e", to: "#06233a", foil: "#a5f3fc", planet: "ocean" },
  "dpia-guide": { from: "#334155", to: "#111827", foil: "#e0f2fe", planet: "ice" },
  "dpo-handbook": { from: "#4a3418", to: "#211607", foil: "#f5d9a8", planet: "metal" },
};

const FALLBACK: GuideCover = { from: "#0f3d3a", to: "#05201e", foil: "#e9c46a", planet: "ocean" };

export const getGuideCover = (slug: string): GuideCover => COVERS[slug] ?? FALLBACK;
