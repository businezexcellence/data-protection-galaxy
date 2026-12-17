// data/scorecard-visuals.ts
// Photos for the /scorecard page. All are free under the Unsplash License
// (no Unsplash+ / Getty premium images) and are credited with a link.

import type { CountryPhoto } from "@/data/country-visuals";

export const scorecardPhotos = {
  /** Wide photo behind the heading while the questions are answered */
  hero: {
    src: "https://images.unsplash.com/photo-1768055105012-4c53791b2877",
    alt: "A hand checking off items on a checklist",
    caption: "Checking off a checklist",
    photographer: "Jakub Żerdzicki",
    photographerUrl: "https://unsplash.com/@jakubzerdzicki",
    photoPage: "https://unsplash.com/photos/hand-checking-off-items-on-a-to-do-list-fXlL5I0IvK0",
  },
  /** Wide photo behind the result heading */
  result: {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    alt: "Charts and scores on a laptop screen",
    caption: "Charts on a laptop screen",
    photographer: "Luke Chesser",
    photographerUrl: "https://unsplash.com/@lukechesser",
    photoPage: "https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00",
  },
  /** Photo at the top of "About this DPDPA readiness assessment" */
  about: {
    src: "https://images.unsplash.com/photo-1759661937582-0ccd5dacf20f",
    alt: "Checking off a list on a tablet with a stylus",
    caption: "Checking off a list on a tablet",
    photographer: "Jakub Żerdzicki",
    photographerUrl: "https://unsplash.com/@jakubzerdzicki",
    photoPage: "https://unsplash.com/photos/person-using-stylus-on-tablet-to-check-off-to-do-list-IWAiMMBVY9E",
  },
} satisfies Record<string, CountryPhoto>;
