
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID } from "@/lib/seo";
import { CONTACT_FAQS } from "./faqs";

export const metadata: Metadata = {
  title: { absolute: "Contact Legal Galaxy | DPDP & AI Governance Experts" },

  description:
    "Talk to Legal Galaxy experts about DPDP Act 2023 compliance, GDPR, DPIAs and AI governance. We reply within 1 business day.",

  keywords: [
    "Contact Legal Galaxy",
    "DPDP Act 2023 Experts",
    "Privacy Governance Consultation",
    "AI Governance Experts",
    "Data Protection Consulting India",
    "DPIA Consultation",
    "GDPR Compliance",
    "Privacy Compliance Experts",
  ],

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Let's Talk Privacy & AI Governance | Legal Galaxy",
    description:
      "Have questions about DPDP compliance, privacy governance or AI regulations? Connect with our experts at Legal Galaxy.",
    url: `${SITE_URL}/contact`,
    siteName: "Legal Galaxy",
    type: "website",
    // preview image comes from app/contact/opengraph-image.tsx
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Legal Galaxy | Privacy & AI Governance",
    description:
      "Connect with our experts for DPDP, GDPR and AI Governance solutions.",
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Legal Galaxy",
  url: `${SITE_URL}/contact`,
  mainEntity: {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Legal Galaxy",
    legalName: "Businezexcellence StartX LLP",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8800138008",
      email: "shilpi.kulshrestha@businezexcellence.com",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "18:00",
      },
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONTACT_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
