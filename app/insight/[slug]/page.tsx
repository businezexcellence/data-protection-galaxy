import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getInsightBySlug, getRelatedInsights ,insightsData  } from '@/data/insights';
import { defaultAuthor, getAuthorByName } from '@/data/authors';
import { JsonLd } from '@/components/seo/JsonLd';
import { InsightDetailClient } from './InsightDetailClient';
import { getCourseLessons } from '@/data/course-links';

import { SITE_URL } from '@/lib/constants';
import { ORG_ID, authorId, REVIEWER_REF } from "@/lib/seo";


interface PageProps {
  params: Promise<{ slug: string }>;
}


export async function generateStaticParams() {
  return insightsData.map((insight) => ({
    slug: insight.slug,
  }));
}

// "22 Jul 2026" -> "2026-07-22" (schema ko ISO date chahiye)
const toISO = (value?: string) => {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
};

const truncate = (s: string, max = 155) =>
  s.length <= max ? s : s.slice(0, s.lastIndexOf(' ', max)).replace(/[,.;:\s]+$/, '') + '…';

// ===== SEO: DYNAMIC METADATA =====
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    return {
      title: 'Insight Not Found',
      description: 'The insight you are looking for does not exist.',
      robots: { index: false },
    };
  }

  const description = truncate(insight.excerpt);
  const seoTitle = insight.seoTitle ?? insight.title;
  const iso = toISO(insight.date);

  return {
    title: seoTitle,
    description,
    keywords: [insight.category, 'DPDP Act', 'Data Protection India', 'Privacy Law'],
    authors: [{ name: insight.author }],
    alternates: { canonical: `${SITE_URL}/insight/${insight.slug}` },
    openGraph: {
      type: 'article',
      title: seoTitle,
      description,
      url: `/insight/${insight.slug}`,
      publishedTime: iso,
      authors: [insight.author],
      siteName: 'Legal Galaxy',
      locale: 'en_IN',
      // The preview image comes from ./opengraph-image.tsx (title of this insight).
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
    },
  };
}

// ===== PAGE (Server Component) =====
export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) notFound();

  // Related cards use only title, category, date and slug; drop the article text from the client payload.
  const relatedInsights = getRelatedInsights(slug).map((r) => ({ ...r, content: "" }));
  const courseLessons = getCourseLessons(slug, 'insight');
  const url = `${SITE_URL}/insight/${insight.slug}`;
  const iso = toISO(insight.date);

  // Author with a profile page -> Person linked to that page; editorial team -> Organization
  const isShilpi = /shilpi/i.test(insight.author);
  const profile = getAuthorByName(insight.author);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: insight.title,
    description: truncate(insight.excerpt),
    author: isShilpi
      ? { '@type': 'Person', "@id": authorId("shilpi-kulshrestha"), name: defaultAuthor.name, url: `${SITE_URL}/authors/${defaultAuthor.id}` }
      : /editorial team/i.test(insight.author)
        ? { '@type': 'Organization', '@id': ORG_ID, name: 'Legal Galaxy' }
        : profile
          ? { '@type': 'Person', '@id': authorId(profile.id), name: profile.name, url: `${SITE_URL}/authors/${profile.id}`, worksFor: { '@id': ORG_ID } }
          : { '@type': 'Person', name: insight.author.trim(), worksFor: { '@id': ORG_ID } },
    publisher: {
      '@type': 'Organization',
      "@id": ORG_ID,
      name: 'Legal Galaxy',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` },
    },
    ...(iso ? { datePublished: iso, dateModified: toISO(insight.updated) ?? iso } : {}),
    articleSection: insight.category,
    inLanguage: 'en-IN',
    image: `${url}/opengraph-image`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url, ...(isShilpi ? {} : { reviewedBy: REVIEWER_REF }) },
    ...(insight.sources?.length
      ? {
          citation: insight.sources.map((s) => ({
            '@type': 'CreativeWork',
            name: s.title,
            url: s.url,
            publisher: { '@type': 'Organization', name: s.publisher },
          })),
        }
      : {}),
  };

  const faqSchema = insight.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: insight.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insight` },
      { '@type': 'ListItem', position: 3, name: insight.title, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <InsightDetailClient insight={insight} relatedInsights={relatedInsights} courseLessons={courseLessons} />
    </>
  );
}