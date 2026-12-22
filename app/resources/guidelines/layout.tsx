import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID } from "@/lib/seo";
import { AUTHORITY_MAP, OFFICIAL_DOCS } from "@/data/guidelines";

const TITLE = "Guidelines & Circulars — DPDP Act, CERT-In, RBI, SEBI, IRDAI";
const DESCRIPTION =
  "Official guidelines, circulars, rules and notifications on data protection, cyber security and AI in India: DPDP Act and Rules, CERT-In Directions, RBI, SEBI, IRDAI, DoT and ABDM — with links to the official sources.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "DPDP Rules 2025 notification",
    "DPDP Act guidelines",
    "Data Protection Board of India",
    "CERT-In directions 2022",
    "SEBI CSCRF circular",
    "IRDAI cyber security guidelines",
    "RBI data localisation circular",
    "India AI Governance Guidelines",
  ],
  alternates: { canonical: "/resources/guidelines" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/resources/guidelines",
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Guidelines & Circulars",
  description: DESCRIPTION,
  url: `${SITE_URL}/resources/guidelines`,
  isPartOf: {
    "@type": "WebSite",
    name: "Legal Galaxy",
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Legal Galaxy",
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo.png`,
    },
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: OFFICIAL_DOCS.length,
    itemListElement: OFFICIAL_DOCS.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: d.title,
        url: d.url,
        datePublished: d.date,
        ...(d.ref ? { identifier: d.ref } : {}),
        publisher: {
          "@type": "GovernmentOrganization",
          name: AUTHORITY_MAP[d.authority].name,
        },
      },
    })),
  },
};

export default function GuidelinesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      {children}
    </>
  );
}
