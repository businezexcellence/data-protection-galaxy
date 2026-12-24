import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  caseStudiesData,
  getCaseStudyBySlug,
  getRelatedCaseStudies,
} from "@/data/case-studies";
import CaseStudyClient from "./CaseStudyClient";

import { SITE_URL } from "@/lib/constants";
import { ORG_ID } from "@/lib/seo";

/** "15 Jul 2026" -> "2026-07-15" for schema and Open Graph. */
function toIsoDate(d?: string): string | undefined {
  if (!d) return undefined;
  const t = new Date(d);
  if (Number.isNaN(t.getTime())) return undefined;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}

export function generateStaticParams() {
  return caseStudiesData.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return { title: "Case Study Not Found" };
  }

  const metaDescription =
    caseStudy.description.length <= 160
      ? caseStudy.description
      : caseStudy.description.slice(0, caseStudy.description.lastIndexOf(" ", 157)).replace(/[,.;:\s]+$/, "") + "…";

  return {
    title: caseStudy.title,
    description: metaDescription,
    alternates: { canonical: `/resources/case-studies/${slug}` },
        openGraph: {
      type: "article",
      title: caseStudy.title,
      description: metaDescription,
      url: `/resources/case-studies/${slug}`,
      publishedTime: toIsoDate(caseStudy.date),
      modifiedTime: toIsoDate(caseStudy.updated ?? caseStudy.date),
      authors: ["Businezexcellence StartX LLP"],
      // The preview image comes from ./opengraph-image.tsx (title of this case study).
    },
    twitter: {
      card: "summary_large_image",
      title: caseStudy.title,
      description: metaDescription,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) notFound();

  const relatedCaseStudies = getRelatedCaseStudies(slug);

  // Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: caseStudy.title,
    description: caseStudy.description,
    author: {
      "@type": "Organization",
      name: "Team Businezexcellence StartX LLP",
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
    datePublished: toIsoDate(caseStudy.date),
    dateModified: toIsoDate(caseStudy.updated ?? caseStudy.date),
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/resources/case-studies/${slug}`,
    },
    image: `${SITE_URL}/resources/case-studies/${slug}/opengraph-image`,
    articleSection: caseStudy.category,
    keywords: caseStudy.tags.join(", "),
    ...(caseStudy.sources?.length
      ? {
          citation: caseStudy.sources.map((s) => ({
            "@type": "CreativeWork",
            name: s.title,
            url: s.url,
            publisher: { "@type": "Organization", name: s.publisher },
          })),
        }
      : {}),
  };

  // FAQ Schema (questions are shown on the page)
  const faqSchema = caseStudy.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: caseStudy.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: `${SITE_URL}/resources`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Case Studies",
        item: `${SITE_URL}/resources/case-studies`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: caseStudy.title,
        item: `${SITE_URL}/resources/case-studies/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <CaseStudyClient
        caseStudy={caseStudy}
        relatedCaseStudies={relatedCaseStudies}
      />
    </>
  );
}