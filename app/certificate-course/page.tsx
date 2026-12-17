import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import CourseHomeClient, { type CourseModuleSummary } from "./CourseHomeClient";
import { fullModulesData, examData } from "@/data/modules";

import { SITE_URL } from "@/lib/constants";
import { ORG_ID, authorId } from "@/lib/seo";
const DESCRIPTION =
  "Free 20-module DPDP Act 2023 course with lessons, quizzes and a certificate of completion. Learn India's data protection law at your own pace.";

export const metadata: Metadata = {
  title: "Free DPDP Act Course with Certificate (20 Modules)",
  description: DESCRIPTION,
  keywords: [
    "DPDPA course",
    "DPDP Act certification",
    "Privacy certification India",
    "Data protection course",
    "free privacy course",
  ],
  authors: [{ name: "Shilpi Kulshrestha" }],
  alternates: { canonical: "/certificate-course" },
  openGraph: {
    type: "website",
    title: "Free DPDP Act Course with Certificate (20 Modules)",
    description: DESCRIPTION,
    url: `${SITE_URL}/certificate-course`,
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [
      { url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "DPDPA Master Course" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free DPDP Act Course with Certificate (20 Modules)",
    description: DESCRIPTION,
    images: ["/images/og-cover.jpg"],
  },
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "DPDPA 2023 Master Course",
  description: DESCRIPTION,
  provider: { "@type": "Organization", "@id": ORG_ID, name: "Legal Galaxy", sameAs: SITE_URL },
  educationalLevel: "Professional",
  inLanguage: "en",
  offers: {
    "@type": "Offer",
    category: "Free",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Online",
  },
  author: {
    "@type": "Person",
    "@id": authorId("shilpi-kulshrestha"),
    name: "Shilpi Kulshrestha",
    url: `${SITE_URL}/authors/shilpi-kulshrestha`,
  },
};

// Only the fields the course home shows are sent to the browser, not the full lesson text.
const moduleSummaries: CourseModuleSummary[] = fullModulesData.map((m) => ({
  id: m.id,
  title: m.title,
  description: m.description,
  duration: m.duration,
  icon: m.icon,
  ...(m.isNew ? { isNew: true } : {}),
  chapters: m.chapters.map((c) => ({ id: c.id, lessons: c.lessons.map((l) => ({ id: l.id })) })),
}));

export default function CertificateCoursePage() {
  return (
    <>
      <JsonLd data={courseSchema} />
      <CourseHomeClient modules={moduleSummaries} examData={examData} />
    </>
  );
}