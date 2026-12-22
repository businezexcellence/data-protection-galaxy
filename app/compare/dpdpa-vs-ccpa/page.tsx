// app/compare/dpdpa-vs-ccpa/page.tsx
import type { Metadata } from "next";
import ComparisonPage from "@/components/compare/ComparisonPage";
import { DPDPA_VS_CCPA as C } from "@/data/comparisons/ccpa";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID, REVIEWER_REF } from "@/lib/seo";
import { LAW_REVIEWED_ISO } from "@/data/dpdp-law";

export const metadata: Metadata = {
  title: "DPDPA vs CCPA (CPRA): Key Differences Explained",
  description: "DPDP Act 2023 vs California's CCPA/CPRA: opt-in consent vs opt-out, consumer rights, penalties and business obligations compared.",
  alternates: { canonical: "/compare/dpdpa-vs-ccpa" },
  openGraph: {
    type: "website",
    title: "DPDPA vs CCPA (CPRA): Key Differences Explained | Legal Galaxy",
    description: "DPDP Act 2023 vs California's CCPA/CPRA: opt-in consent vs opt-out, consumer rights, penalties and business obligations compared.",
    url: "/compare/dpdpa-vs-ccpa",
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "DPDPA vs CCPA (CPRA): Key Differences Explained" }],
  },
  twitter: { card: "summary_large_image", title: "DPDPA vs CCPA (CPRA): Key Differences Explained", description: "DPDP Act 2023 vs California's CCPA/CPRA: opt-in consent vs opt-out, consumer rights, penalties and business obligations compared.", images: ["/images/og-cover.jpg"] },
};

export default function DpdpaVsCcpaPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: C.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: C.h1,
    description: C.intro,
    url: `${SITE_URL}/compare/${C.slug}`,
    dateModified: LAW_REVIEWED_ISO,
    publisher: { "@id": ORG_ID },
    reviewedBy: REVIEWER_REF,
    about: [
      { "@type": "Legislation", name: "Digital Personal Data Protection Act, 2023" },
      { "@type": "Legislation", name: C.other.name },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <ComparisonPage c={C} />
    </>
  );
}
