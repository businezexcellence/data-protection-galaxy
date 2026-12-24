import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID } from "@/lib/seo";


export const metadata: Metadata = {
  title: "Official Forms & DPDP Templates",
description:
  "Official data protection and cyber security forms and portals in India (DPBI, CERT-In, RBI, SEBI, IRDAI, cyber crime) plus free DPDP model templates.",  keywords: [
    "DPDP Act forms",
    "Privacy notice template India",
    "Consent form DPDPA",
    "DPIA template",
    "Data breach notification form",
    "Data subject rights form",
    "CERT-In incident reporting form",
    "Consent Manager registration",
    "RBI Ombudsman complaint",
  ],
  alternates: {
    canonical: "/resources/forms",
  },
  openGraph: {
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Legal Galaxy" }],
    type: "website",
    title: "Forms & Templates — Official Forms and DPDP Model Templates | Legal Galaxy",
    description:
  "Official data protection and cyber security forms and portals in India (DPBI, CERT-In, RBI, SEBI, IRDAI, cyber crime) plus free DPDP model templates.",
    url: "/resources/forms",
    siteName: "Legal Galaxy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forms & Templates — Official Forms and DPDP Model Templates | Legal Galaxy",
    description:
  "Official data protection and cyber security forms and portals in India (DPBI, CERT-In, RBI, SEBI, IRDAI, cyber crime) plus free DPDP model templates.",
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Forms & Templates — DPDP Act Compliance",
  description:
  "Official data protection and cyber security forms and portals in India (DPBI, CERT-In, RBI, SEBI, IRDAI, cyber crime) plus free DPDP model templates.",
  url: `${SITE_URL}/resources/forms`,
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
    name: "DPDP Act 2023 Compliance Forms",
  },
};

export default function FormsLayout({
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
