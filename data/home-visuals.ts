// data/home-visuals.ts
// Photos for the home page. Kept separate from the page text so no copy is
// touched when photos change. All photos are free under the Unsplash License
// (no Unsplash+ / Getty premium images) and are credited with a link.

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
  // ===== Hero mosaic =====
  heroIndiaGate: unsplash(
    "photo-1596601133894-f5acb46b3732",
    "India Gate in New Delhi at night",
    "Rachit Chaudhary",
    "rachitchaudhary",
    "https://unsplash.com/photos/white-concrete-arch-during-night-time-4TPjD2ic3qI",
  ),
  heroPhone: unsplash(
    "photo-1671418285905-acc08f6c4b59",
    "A person holding a smartphone",
    "Josh Withers",
    "joshwithers",
    "https://unsplash.com/photos/a-person-holding-a-cell-phone-in-their-hand-P4Re6GIzp9Q",
  ),
  heroDataCentre: unsplash(
    "photo-1558494949-ef010cbdcc31",
    "Network cables in a server rack",
    "Taylor Vick",
    "tvick",
    "https://unsplash.com/photos/cable-network-M5tzZtFCOfs",
  ),

  // ===== Sections =====
  quickAnswers: unsplash(
    "photo-1517048676732-d65bc937f952",
    "A team reviewing documents together at a table",
    "Dylan Gillis",
    "mainermedia",
    "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-while-holding-pens-during-daytime-KdeqA3aTnBY",
  ),
  generator: unsplash(
    "photo-1454165804606-c3d57bc86b40",
    "Working on documents next to a laptop",
    "Scott Graham",
    "amstram",
    "https://unsplash.com/photos/person-holding-pencil-near-laptop-computer-5fNmWej4tAA",
  ),
  bookDemo: unsplash(
    "photo-1758519288298-f0ceff4ccaa1",
    "Two professionals talking in a modern office",
    "Vitaly Gariev",
    "silverkblack",
    "https://unsplash.com/photos/two-businessmen-talking-in-a-modern-office-setting-OAD0JlMy0zo",
  ),
  whyLegalGalaxy: unsplash(
    "photo-1758518731457-5ef826b75b3b",
    "Four professionals in a meeting discussing ideas",
    "Vitaly Gariev",
    "silverkblack",
    "https://unsplash.com/photos/four-business-professionals-in-a-meeting-discussing-ideas-oWp_brmeBdQ",
  ),
  certification: unsplash(
    "photo-1596247290824-e9f12b8c574f",
    "A student researching online on a laptop",
    "Michael S",
    "michael_sturgeon",
    "https://unsplash.com/photos/woman-in-purple-shirt-using-black-laptop-computer-naeJ0lmTdIg",
  ),
  about: unsplash(
    "photo-1522071820081-009f0129c71c",
    "A group of people working together on laptops",
    "Annie Spratt",
    "anniespratt",
    "https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg",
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
    "photo-1521791136064-7986c2920216",
    "Two people shaking hands",
    "Cytonn Photography",
    "cytonn_photography",
    "https://unsplash.com/photos/two-people-shaking-hands-n95VMLxqM2I",
  ),
} satisfies Record<string, HomePhoto>;

// ===== Photos for the insight, guide and case study cards =====
// The home page shows the newest items, which change over time, so each card
// gets a photo by its topic (category, industry or title words), not by slug.

const cardPools: Record<string, HomePhoto[]> = {
  business: [
    unsplash("photo-1758518730083-4c12527b6742", "Business professionals in a boardroom meeting", "Vitaly Gariev", "silverkblack",
      "https://unsplash.com/photos/business-professionals-collaborating-in-a-modern-office-meeting-7Nu4atuZN1U"),
    unsplash("photo-1758519289074-9de36003622b", "Two professionals discussing charts on a laptop", "Vitaly Gariev", "silverkblack",
      "https://unsplash.com/photos/two-businessmen-discussing-charts-on-a-laptop-OZnnv0FCA6Y"),
    unsplash("photo-1542744173-8e7e53415bb0", "A presentation to a team around a table with laptops", "Campaign Creators", "campaign_creators",
      "https://unsplash.com/photos/man-standing-in-front-of-people-sitting-beside-table-with-laptop-computers-gMsnXqILjp4"),
  ],
  tech: [
    unsplash("photo-1517245386807-bb43f82c33c4", "A meeting around a laptop", "Headway", "headwayio",
      "https://unsplash.com/photos/person-gesturing-during-meeting-with-laptop-5QgIuuBxKwM"),
    unsplash("photo-1573164574572-cb89e39749b4", "A team working on laptops at a wooden table", "Christina @ wocintechchat.com", "wocintechchat",
      "https://unsplash.com/photos/group-of-people-sitting-beside-rectangular-wooden-table-with-laptops-faEfWCdOKIg"),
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
    unsplash("photo-1758524943857-de2839355a93", "Shopping online with a phone and a card", "Vitaly Gariev", "silverkblack",
      "https://unsplash.com/photos/man-using-phone-and-credit-card-for-online-shopping--eDezVQ52ps"),
  ],
  phone: [
    unsplash("photo-1671418285905-acc08f6c4b59", "A person holding a smartphone", "Josh Withers", "joshwithers",
      "https://unsplash.com/photos/a-person-holding-a-cell-phone-in-their-hand-P4Re6GIzp9Q"),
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
  return `${photo.src}?w=${width}&q=80&auto=format&fit=crop`;
}

export function homeWithUtm(url: string): string {
  if (!url.startsWith("https://unsplash.com/")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
}
