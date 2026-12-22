import type { Metadata } from "next";
import { HUB_FAQS } from "@/data/faq-hub";
import { DPDP_ACT_SCHEMA, REVIEWER_REF } from "@/lib/seo";

export const metadata: Metadata = {
  title: "DPDP Act FAQs — DPDP Act 2023 and Rules 2025 Explained",
  description:
  "Clear answers on the DPDP Act 2023 and DPDP Rules 2025: enforcement dates, consent, notice, rights, breach reporting in 72 hours, children's data, penalties up to ₹250 crore and appeals.",
  alternates: {
    canonical: "/resources/faqs",
  },
  openGraph: {
    title: "Frequently Asked Questions — DPDP Act 2023 | Legal Galaxy",
    description:
  "Clear answers on the DPDP Act 2023 and DPDP Rules 2025: enforcement dates, consent, notice, rights, breach reporting in 72 hours, children's data, penalties up to ₹250 crore and appeals.",
    url: "/resources/faqs",
    type: "website",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "DPDP Act 2023 FAQs — Legal Galaxy" }],
  },
};

// ===== FAQPage JSON-LD Schema =====
// Built from the same data the page shows (data/faq-hub.ts), so the schema can
// never say something different from the visible answers.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  about: DPDP_ACT_SCHEMA,
  reviewedBy: REVIEWER_REF,
  mainEntity: HUB_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FAQsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}
