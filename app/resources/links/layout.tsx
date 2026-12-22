import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID } from "@/lib/seo";
import { EXTERNAL_LINKS } from "@/data/external-links";


export const metadata: Metadata = {
  title: "External Links — Data Protection Laws & Resources",
  description:
    "Checked links to official data protection sources: DPDP Act and Rules in the Gazette of India, MeitY, Data Protection Board, RBI, SEBI, GDPR, EU AI Act, ICO, EDPB and more.",
  keywords: [
    "Data protection laws",
    "GDPR official",
    "MeitY DPDP",
    "Data Protection Board India",
    "CCPA privacy law",
    "ICO UK data protection",
    "EDPB resources",
  ],
  alternates: {
    canonical: "/resources/links",
  },
  openGraph: {
    type: "website",
    title: "External Links — Data Protection Laws | Legal Galaxy",
    description:
  "Curated links to official data protection authorities and laws worldwide — MeitY, Data Protection Board, GDPR, CCPA, ICO, EDPB and UNCTAD resources.",
    url: "/resources/links",
    siteName: "Legal Galaxy",
  },
  twitter: {
    card: "summary_large_image",
    title: "External Links — Data Protection Laws | Legal Galaxy",
    description:
  "Curated links to official data protection authorities and laws worldwide — MeitY, Data Protection Board, GDPR, CCPA, ICO, EDPB and UNCTAD resources.",
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "External Links — Data Protection Laws & Resources",
  description:
  "Curated links to official data protection authorities and laws worldwide — MeitY, Data Protection Board, GDPR, CCPA, ICO, EDPB and UNCTAD resources.",
  url: `${SITE_URL}/resources/links`,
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
  about: {
    "@type": "Thing",
    name: "Data Protection Laws Directory",
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: EXTERNAL_LINKS.length,
    itemListElement: EXTERNAL_LINKS.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: l.title,
      url: l.url,
    })),
  },
};

export default function LinksLayout({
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
