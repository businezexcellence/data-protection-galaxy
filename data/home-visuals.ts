// data/home-visuals.ts
// Photos for the home page. Kept separate from the page text so no copy is
// touched when photos change. All photos are free under the Unsplash License
// (no Unsplash+ / Getty premium images) and are credited with a link.
// Photos with people show Indian professionals and Indian workplaces (Dec 2026).

import type { CountryPhoto } from "@/data/country-visuals";

export type HomePhoto = CountryPhoto;

const UTM = "utm_source=legal_galaxy&utm_medium=referral";

function unsplash(
  id: string,
  alt: string,
  photographer: string,
  username: string,
  photoPage: string,
): HomePhoto {
  return {
    src: `https://images.unsplash.com/${id}`,
    alt,
    caption: alt,
    photographer,
    photographerUrl: `https://unsplash.com/@${username}`,
    photoPage,
  };
}

export const homePhotos = {
  // ===== Sections =====
  quickAnswers: unsplash(
    "photo-1577962917302-cd874c4e31d2",
    "An Indian team in a meeting room, listening to a colleague present",
    "Smartworks Coworking",
    "smartworkscoworking",
    "https://unsplash.com/photos/men-and-women-having-a-meeting-cW4lLTavU80",
  ),
  generator: unsplash(
    "photo-1683107695974-98a9fddb249a",
    "A woman writing notes at a desk next to her laptop",
    "Sweet Life",
    "sweetlifediabetes",
    "https://unsplash.com/photos/a-woman-sitting-at-a-table-with-a-laptop-TJTw4djEhGg",
  ),
  bookDemo: unsplash(
    "photo-1770626899426-baed57609a30",
    "An Indian professional at her office desk with a laptop",
    "Skytech Aviation",
    "skytechaviation0",
    "https://unsplash.com/photos/a-woman-sits-at-a-desk-with-a-laptop-JFD4nvAn0X4",
  ),
  whyLegalGalaxy: unsplash(
    "photo-1522071901873-411886a10004",
    "A young Indian team working together on laptops",
    "Annie Spratt",
    "anniespratt",
    "https://unsplash.com/photos/selective-focus-photography-of-woman-and-man-using-macbook-pro-on-table-dWYU3i-mqEo",
  ),
  certification: unsplash(
    "photo-1551731409-43eb3e517a1a",
    "A woman speaking to an audience at a training session",
    "Wonderlane",
    "wonderlane",
    "https://unsplash.com/photos/woman-holding-microphone-w1s5H_3Zn48",
  ),
  about: unsplash(
    "photo-1521737711867-e3b97375f902",
    "Colleagues in an Indian startup office working on laptops",
    "Annie Spratt",
    "anniespratt",
    "https://unsplash.com/photos/men-sitting-in-front-of-their-laptop-computer-MChSQHxGZrQ",
  ),

  // ===== Explore the Galaxy cards =====
  explorePrivacy: unsplash(
    "photo-1633265486064-086b219458ec",
    "A golden padlock on a keyboard",
    "Towfiqu barbhuiya",
    "towfiqu999999",
    "https://unsplash.com/photos/a-golden-padlock-sitting-on-top-of-a-keyboard-FnA5pAzqhMM",
  ),
  exploreAi: unsplash(
    "photo-1697577418970-95d99b5a55cf",
    "3D render of AI and GPU processors",
    "Igor Omilaev",
    "omilaev",
    "https://unsplash.com/photos/a-computer-chip-with-the-letter-a-on-top-of-it-eGGFZ5X2LnA",
  ),
  exploreTrust: unsplash(
    "photo-1660601017553-6a7d2684fb9e",
    "Two businessmen in suits shaking hands",
    "Cristian Espinosa",
    "cristianesph_",
    "https://unsplash.com/photos/two-men-in-suits-shaking-hands-ucn9SQx3Evg",
  ),
} satisfies Record<string, HomePhoto>;

// ===== Photos for the insight, guide and case study cards =====
// The home page shows the newest items, which change over time, so each card
// gets a photo by its topic (category, industry or title words), not by slug.

const cardPools: Record<string, HomePhoto[]> = {
  business: [
    unsplash("photo-1775113586139-b583cc93517f", "A speaker addressing an audience from a podium", "Ratul Puri", "ratulpuri",
      "https://unsplash.com/photos/a-man-speaking-at-a-podium-during-an-event-XEIiUU60Wcw"),
    unsplash("photo-1778692258270-bc0e80e975c0", "A smiling Indian professional in a suit jacket", "Kamal Dharma Teja Dasari", "dharma632",
      "https://unsplash.com/photos/a-smiling-man-wearing-glasses-and-a-suit-jacket-zXR0fNWHDDQ"),
    unsplash("photo-1577962917302-cd874c4e31d2", "An Indian team in a meeting room, listening to a colleague present", "Smartworks Coworking", "smartworkscoworking",
      "https://unsplash.com/photos/men-and-women-having-a-meeting-cW4lLTavU80"),
  ],
  tech: [
    unsplash("photo-1681164315430-6159b2361615", "A developer writing code at his desk", "Ofspace LLC", "ofspace",
      "https://unsplash.com/photos/a-man-sitting-at-a-desk-using-a-computer-5CFy4V-7WzU"),
    unsplash("photo-1681164315051-add1906a9b07", "A tech team working on laptops around a table", "Ofspace LLC", "ofspace",
      "https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-with-laptops-TSqG5q3zRQs"),
  ],
  india: [
    unsplash("photo-1760872646289-5da7cb893dd4", "Rashtrapati Bhavan, New Delhi", "Zoshua Colah", "zoshuacolah",
      "https://unsplash.com/photos/rashtrapati-bhavan-indias-presidential-palace-lRDBtGx_c9A"),
    unsplash("photo-1735369931115-ff2085893415", "Jantar Mantar, New Delhi", "Prashant", "prashantbrahmbhatt",
      "https://unsplash.com/photos/a-red-building-with-a-clock-on-the-side-of-it-IiYNopa7-yA"),
  ],
  europe: [
    unsplash("photo-1594810205183-18a8b0ce6c13", "A row of European Union flags", "Guillaume Périgois", "guillaumeperigois",
      "https://unsplash.com/photos/row-of-european-union-flags-0NRkVddA2fw"),
    unsplash("photo-1762325426611-c7a51b65c0ff", "European Union flag on a modern building", "Natalie Dunn", "nataliesphotography",
      "https://unsplash.com/photos/european-union-flag-on-modern-building-facade-jXoIwvg9HM8"),
  ],
  security: [
    unsplash("photo-1614064641938-3bbee52942c7", "A red padlock on a computer keyboard", "FlyD", "flyd2069",
      "https://unsplash.com/photos/red-padlock-on-black-computer-keyboard-mT7lXZPjk7U"),
    unsplash("photo-1768839722988-91767bb82b10", "A padlock and keys on a computer keyboard", "Sasun Bughdaryan", "sasun1990",
      "https://unsplash.com/photos/padlock-and-keys-resting-on-a-computer-keyboard-cX8kNl8X0Ys"),
  ],
  ai: [
    unsplash("photo-1697577418970-95d99b5a55cf", "3D render of AI and GPU processors", "Igor Omilaev", "omilaev",
      "https://unsplash.com/photos/a-computer-chip-with-the-letter-a-on-top-of-it-eGGFZ5X2LnA"),
  ],
  health: [
    unsplash("photo-1778151270757-f3793f65e2de", "A hospital room with beds and medical equipment", "Irshad Pathan", "alrighthospital",
      "https://unsplash.com/photos/hospital-room-with-three-beds-and-medical-equipment-cTH0dAHdqtQ"),
  ],
  commerce: [
    unsplash("photo-1658480023495-dc8cae9e781e", "A man holding a phone and a payment card", "JAFFAR SATHICK", "jaffarsathick786",
      "https://unsplash.com/photos/a-man-holding-a-phone-iPLu7FZicFI"),
  ],
  phone: [
    unsplash("photo-1656236607879-cd489955e17b", "A woman using a tablet outdoors", "SUSHMITA NAG", "susnag",
      "https://unsplash.com/photos/a-person-holding-a-book-3NtMpcAkwQc"),
  ],
};

/** Which pool fits a card: title words first, then its category or industry */
function poolFor(title: string, tag: string): string {
  const t = title.toLowerCase();
  const c = tag.toLowerCase();
  if (/\bai\b|artificial intelligence|automation|machine learning/.test(t) || c.startsWith("ai")) return "ai";
  if (/health|hospital|medical|clinic/.test(t) || c.includes("health")) return "health";
  if (/commerce|shopping|retail|marketplace/.test(t) || c.includes("commerce")) return "commerce";
  if (/breach|security|cyber|incident/.test(t)) return "security";
  if (/gdpr|\beu\b|europe|cross-border|transfer/.test(t) || /gdpr|eu law|international|cross-border|comparative/.test(c)) return "europe";
  if (/saas|startup|software|technology|app\b/.test(t) || c.includes("technology")) return "tech";
  if (/rights|consent|data principal/.test(t) || c.includes("data rights")) return "phone";
  if (/dpdp|india|it act|spdi/.test(t) || /dpdp|indian law/.test(c)) return "india";
  return "business";
}

const FALLBACK_ORDER = ["business", "tech", "india", "security", "europe", "phone", "ai", "health", "commerce"];

/**
 * One photo per card, matched to its topic. Cards in the same row never get
 * the same photo: when a pool runs out, the next unused photo is taken.
 */
export function pickCardPhotos(items: { title: string; tag: string }[]): HomePhoto[] {
  const used = new Set<string>();
  return items.map(({ title, tag }) => {
    const order = [poolFor(title, tag), ...FALLBACK_ORDER];
    for (const name of order) {
      const photo = cardPools[name].find((p) => !used.has(p.src));
      if (photo) {
        used.add(photo.src);
        return photo;
      }
    }
    return cardPools.business[0];
  });
}

export function homePhotoSrc(photo: HomePhoto, width: number): string {
  if (!photo.src.startsWith("https://images.unsplash.com/")) return photo.src;
  return `${photo.src}?w=${width}&q=60&auto=format&fit=crop`;
}

export function homeWithUtm(url: string): string {
  if (!url.startsWith("https://unsplash.com/")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
}
