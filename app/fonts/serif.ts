// app/fonts/serif.ts
// Source Serif 4 (SIL Open Font License, see SourceSerif4-OFL.txt), self-hosted so the
// build no longer depends on fetching it from Google Fonts. Used by guides and country pages.
import localFont from "next/font/local";

export const guideSerif = localFont({
  src: [
    { path: "./source-serif-4-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./source-serif-4-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./source-serif-4-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-guide-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
