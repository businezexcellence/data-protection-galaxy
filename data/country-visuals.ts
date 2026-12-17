// data/country-visuals.ts
// Pictures shown on each /country/[id] page. Kept separate from countries.ts so
// the country text and data are never touched when pictures are added.
//
// - photo: a free photo from Unsplash (Unsplash License, not Unsplash+), shown
//   straight from images.unsplash.com with the photographer credited.
// - infographics: four 1200x675 WebP cards in /public/images/countries/<id>/,
//   generated from the data in countries.ts.

export interface CountryPhoto {
  /** images.unsplash.com URL without size parameters */
  src: string;
  alt: string;
  photographer: string;
  /** Unsplash profile, e.g. https://unsplash.com/@cirala_sky */
  photographerUrl: string;
  /** The photo's page on Unsplash */
  photoPage: string;
}

const UTM = "utm_source=legal_galaxy&utm_medium=referral";

export const countryPhotos: Record<string, CountryPhoto> = {
  singapore: {
    src: "https://images.unsplash.com/photo-1519915778969-73265ac7e9b3",
    alt: "Singapore city skyline seen from Craig Road",
    photographer: "Alaric Sim",
    photographerUrl: "https://unsplash.com/@cirala_sky",
    photoPage: "https://unsplash.com/photos/JyZu9QC24YA",
  },
};

/** Countries that have the four generated infographics in /public. */
const countriesWithInfographics = new Set<string>(["singapore"]);

export type InfographicKind = "glance" | "topics" | "india" | "checklist";

export interface CountryInfographic {
  kind: InfographicKind;
  src: string;
  alt: string;
  caption: string;
}

export function getCountryPhoto(id: string): CountryPhoto | null {
  return countryPhotos[id] ?? null;
}

export function photoSrc(photo: CountryPhoto, width: number): string {
  return `${photo.src}?w=${width}&q=80&auto=format&fit=crop`;
}

export function withUtm(url: string): string {
  return `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
}

export function getCountryInfographics(id: string, name: string, lawName: string): CountryInfographic[] {
  if (!countriesWithInfographics.has(id)) return [];
  const base = `/images/countries/${id}`;
  return [
    {
      kind: "glance",
      src: `${base}/glance.webp`,
      alt: `${name} data protection law at a glance: ${lawName}, regulator, region, protection level and topic counts`,
      caption: "Law at a glance",
    },
    {
      kind: "topics",
      src: `${base}/topics.webp`,
      alt: `Topics covered by ${name}'s data protection law, marked addressed, partial or not addressed`,
      caption: "Topic coverage",
    },
    {
      kind: "india",
      src: `${base}/india.webp`,
      alt: `${name}'s ${lawName} compared with India's Digital Personal Data Protection Act, 2023`,
      caption: `${name} vs India's DPDP Act`,
    },
    {
      kind: "checklist",
      src: `${base}/checklist.webp`,
      alt: `Checklist for Indian businesses dealing with personal data from ${name}`,
      caption: "Checklist for Indian businesses",
    },
  ];
}
