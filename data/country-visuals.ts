// data/country-visuals.ts
// Real photos for each /country/[id] page. Kept separate from countries.ts so
// the country text and data are never touched when photos are added.
//
// Every photo is free to use under the Unsplash License (no Unsplash+ / Getty
// premium images). Photos are shown straight from images.unsplash.com, as
// Unsplash asks, and each one credits its photographer with a link.

export interface CountryPhoto {
  /** images.unsplash.com URL without size parameters */
  src: string;
  alt: string;
  /** Short caption shown under the photo, e.g. "Merlion Park, Singapore" */
  caption: string;
  photographer: string;
  /** Unsplash profile, e.g. https://unsplash.com/@cirala_sky */
  photographerUrl: string;
  /** The photo's page on Unsplash */
  photoPage: string;
}

export interface CountryPhotoSet {
  /** Wide photo under the page header */
  hero: CountryPhoto;
  /** Photos placed between the sections of the Detailed Guide */
  gallery: CountryPhoto[];
}

const UTM = "utm_source=legal_galaxy&utm_medium=referral";

export const countryPhotos: Record<string, CountryPhotoSet> = {
  singapore: {
    hero: {
      src: "https://images.unsplash.com/photo-1519915778969-73265ac7e9b3",
      alt: "Singapore city skyline seen from Craig Road",
      caption: "Singapore skyline from Craig Road",
      photographer: "Alaric Sim",
      photographerUrl: "https://unsplash.com/@cirala_sky",
      photoPage: "https://unsplash.com/photos/JyZu9QC24YA",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1565967511849-76a60a516170",
        alt: "The Merlion statue lit up at night in front of Marina Bay Sands",
        caption: "The Merlion at Merlion Park, Marina Bay",
        photographer: "Joshua Ang",
        photographerUrl: "https://unsplash.com/@jangus231",
        photoPage: "https://unsplash.com/photos/Gf_KqXHU-PY",
      },
      {
        src: "https://images.unsplash.com/photo-1628221680019-f28a2716e727",
        alt: "Aerial view of Marina Bay Sands and the city at blue hour",
        caption: "Marina Bay Sands at blue hour",
        photographer: "Keming Tan",
        photographerUrl: "https://unsplash.com/@kemingt",
        photoPage: "https://unsplash.com/photos/hGgM1F_Mq6g",
      },
      {
        src: "https://images.unsplash.com/photo-1496939503932-f773e550e796",
        alt: "The Supertrees at Gardens by the Bay lit up at night",
        caption: "Supertree Grove, Gardens by the Bay",
        photographer: "Mike Enerio",
        photographerUrl: "https://unsplash.com/@mikeenerio",
        photoPage: "https://unsplash.com/photos/FkD-bmfMgtw",
      },
      {
        src: "https://images.unsplash.com/photo-1516003432997-8521a1afdf11",
        alt: "Chinatown street in Singapore with lanterns lit after sunset",
        caption: "Chinatown, Singapore",
        photographer: "Carson Arias",
        photographerUrl: "https://unsplash.com/@carsonarias",
        photoPage: "https://unsplash.com/photos/tbxGfdmbnkY",
      },
      {
        src: "https://images.unsplash.com/photo-1640073763915-183e30b4a0e4",
        alt: "The HSBC Rain Vortex indoor waterfall at Jewel Changi Airport",
        caption: "Rain Vortex, Jewel Changi Airport",
        photographer: "j.",
        photographerUrl: "https://unsplash.com/@ja_heic",
        photoPage: "https://unsplash.com/photos/S2IT77ubhuM",
      },
    ],
  },
};

export function getCountryPhotos(id: string): CountryPhotoSet | null {
  return countryPhotos[id] ?? null;
}

export function photoSrc(photo: CountryPhoto, width: number): string {
  return `${photo.src}?w=${width}&q=80&auto=format&fit=crop`;
}

export function withUtm(url: string): string {
  return `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function figureHtml(photo: CountryPhoto, index = 0): string {
  const side = index % 2 === 0 ? "right" : "left";
  const sizes = [800, 1200, 1600];
  const srcset = sizes.map((w) => `${esc(photoSrc(photo, w))} ${w}w`).join(", ");
  return (
    `<figure class="country-photo country-photo--${side}">` +
    `<img src="${esc(photoSrc(photo, 1200))}" srcset="${srcset}" sizes="(max-width: 640px) 100vw, 380px" ` +
    `alt="${esc(photo.alt)}" width="1200" height="900" loading="lazy" decoding="async" />` +
    `<figcaption><span class="country-photo__name">${esc(photo.caption)}</span>` +
    `<span>Photo by <a href="${esc(withUtm(photo.photographerUrl))}" target="_blank" rel="noopener noreferrer nofollow">${esc(photo.photographer)}</a>` +
    ` on <a href="${esc(withUtm(photo.photoPage))}" target="_blank" rel="noopener noreferrer nofollow">Unsplash</a></span>` +
    `</figcaption></figure>`
  );
}

/**
 * Places the gallery photos inside the Detailed Guide, spread evenly across the
 * sections. Each photo goes right after a section heading and floats beside
 * the text, alternating right and left. The guide text itself is not changed.
 */
export function addPhotosToGuide(html: string, photos: CountryPhoto[]): string {
  if (!html || photos.length === 0) return html;
  const ends: number[] = [];
  const re = /<\/h2>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) ends.push(m.index + m[0].length);

  // Not enough headings: put the photos after the guide.
  if (ends.length < 2) return html + photos.map((p, i) => figureHtml(p, i)).join("");

  const n = Math.min(photos.length, ends.length - 1);
  const inserts = new Map<number, string>();
  for (let k = 0; k < n; k++) {
    const h = Math.max(1, Math.round(((k + 1) * ends.length) / (n + 1)));
    const at = ends[Math.min(h, ends.length - 1)];
    inserts.set(at, (inserts.get(at) ?? "") + figureHtml(photos[k], k));
  }
  let out = "";
  let last = 0;
  for (const at of [...inserts.keys()].sort((a, b) => a - b)) {
    out += html.slice(last, at) + inserts.get(at);
    last = at;
  }
  out += html.slice(last);
  // Any photos that did not get a slot go at the end.
  return out + photos.slice(n).map((p, i) => figureHtml(p, n + i)).join("");
}

export interface PreparedGuide {
  html: string;
  sections: { id: string; title: string }[];
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&[a-z]+;/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Adds an id to every <h2> of the Detailed Guide (for the "On this page" menu)
 * and places the photos between sections. Only markup is added; the guide
 * text is not changed.
 */
export function prepareGuide(html: string | undefined, photos: CountryPhoto[] = []): PreparedGuide {
  if (!html) return { html: "", sections: [] };
  const sections: { id: string; title: string }[] = [];
  const used = new Set<string>();
  const withIds = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (whole, attrs: string | undefined, inner: string) => {
    if (attrs && /\sid=/.test(attrs)) return whole;
    const title = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    let id = slugify(title) || `section-${sections.length + 1}`;
    while (used.has(id)) id = `${id}-${sections.length + 1}`;
    used.add(id);
    sections.push({ id, title });
    return `<h2 id="${id}"${attrs ?? ""}>${inner}</h2>`;
  });
  return { html: addPhotosToGuide(withIds, photos), sections };
}
