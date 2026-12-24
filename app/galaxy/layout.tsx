import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";


const TITLE = "DPDP Act Topics: Rights, Duties & Penalties";
const DESCRIPTION =
  "Explore DPDP Act 2023 topics: Data Principal rights, fiduciary obligations, lawful processing, the Data Protection Board, penalties and cross-border transfers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/galaxy",
  },
  openGraph: {
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Legal Galaxy" }],
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/galaxy`,
    type: "website",
  },
};

// The topic pages linked from the galaxy (same order as on the page)
const TOPICS = [
  { name: "Rights of Data Principals", path: "/rights" },
  { name: "Obligations of Data Fiduciaries", path: "/obligations" },
  { name: "Lawful Processing of Data", path: "/lawful-processing" },
  { name: "Data Protection Board", path: "/board" },
  { name: "Penalties & Offences", path: "/penalties" },
  { name: "Cross Border Transfer", path: "/cross-border" },
  { name: "Resources", path: "/resources" },
  { name: "Key Provisions Overview", path: "/provisions" },
];

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Galaxy Explorer — DPDP Act 2023 Topics",
  description: DESCRIPTION,
  url: `${SITE_URL}/galaxy`,
  inLanguage: "en-IN",
  isPartOf: {
    "@type": "WebSite",
    name: "Legal Galaxy",
    url: SITE_URL,
  },
  about: {
    "@type": "Legislation",
    name: "Digital Personal Data Protection Act, 2023",
    legislationJurisdiction: "IN",
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: TOPICS.length,
    itemListElement: TOPICS.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: `${SITE_URL}${t.path}`,
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Galaxy Explorer", item: `${SITE_URL}/galaxy` },
  ],
};

export default function GalaxyLayout({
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
