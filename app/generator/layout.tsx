import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { ORG_REF } from "@/lib/seo";

const DESCRIPTION =
  "Generate privacy policies, consent notices, DPAs and AI governance documents instantly. 15 free templates for DPDP Act 2023 and AI compliance.";

export const metadata: Metadata = {
  title: "Free Privacy Policy & DPDP Document Generator",
  description: DESCRIPTION,
  alternates: { canonical: "/generator" },
  openGraph: {
    type: "website",
    title: "Free Privacy Policy & DPDP Document Generator | Legal Galaxy",
    description: DESCRIPTION,
    url: "/generator",
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Legal Galaxy document generator" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Legal Galaxy Document Generator",
  url: `${SITE_URL}/generator`,
  description: DESCRIPTION,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (web browser)",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: ORG_REF,
};

export default function GeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
