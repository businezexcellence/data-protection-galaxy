import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";
import { notFound } from "next/navigation";
import Link from "next/link";
import { countries, getCountryById } from "@/data/countries";
import CountryClient from "./CountryClient";
import { getCountryFaqs } from "@/data/country-faqs";
import { getCountryPhotos, prepareGuide } from "@/data/country-visuals";
import { Flag } from "@/components/ui/Flag";

import { SITE_URL } from "@/lib/constants";

// ✅ SAFE: Prevents build crash if data has undefined entries in future
export function generateStaticParams() {
  return (countries ?? [])
    .filter((c): c is NonNullable<typeof c> => Boolean(c?.id))
    .map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const country = getCountryById(id);

  if (!country) {
    return { title: "Country Not Found" };
  }

  // Law name first (people search "PDPO", "PDPA Singapore"), then the country.
  const title = `${country.lawName}: ${country.name} Data Protection Law`;
  const acronym = country.lawName.match(/\(([A-Z][A-Za-z0-9-]{1,11})\)/)?.[1];
  const seoTitle = fitTitle(
    title,
    acronym ? `${country.name} Data Protection Law (${acronym})` : undefined,
    `${country.name}: ${country.lawName}`,
    `${country.name} Data Protection Law`,
  );
  const description =
    country.overview.length <= 155
      ? country.overview
      : country.overview.slice(0, country.overview.lastIndexOf(" ", 152)).replace(/[,.;:\s]+$/, "") + "…";

  return {
    title: seoTitle,
    description,
    alternates: { canonical: `/country/${id}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/country/${id}`,
      siteName: "Legal Galaxy",
      // The preview image comes from ./opengraph-image.tsx (law name and country).
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const country = getCountryById(id);

  if (!country) notFound();
  
  // FAQs Fetch karo
  const faqs = getCountryFaqs(id);

  // Real photos of the country (hero + photos between guide sections) and
  // the section list for the "On this page" menu. The guide text is unchanged.
  const photos = getCountryPhotos(id);
  const guide = prepareGuide(country.detailedContent, photos?.gallery ?? []);

  const related = (countries ?? [])
    .filter((c) => c?.id && c.id !== id && c.region === country.region)
    .slice(0, 8);

  // Enhanced Country Schema
  const countrySchema = {
    "@context": "https://schema.org",
    "@type": "Country",
    name: country.name,
    description: country.overview,
    url: `${SITE_URL}/country/${id}`,
    additionalProperty: country.topics.map((topic) => ({
      "@type": "PropertyValue",
      name: topic.title,
      value: topic.status,
    })),
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Map", item: `${SITE_URL}/map` },
      { "@type": "ListItem", position: 3, name: country.name, item: `${SITE_URL}/country/${id}` },
    ],
  };

  // FAQ Schema
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  } : null;

  return (
    <>
      {/* Schemas inject karo */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(countrySchema) }}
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

      {/* Client Component ko FAQs pass karo */}
      <CountryClient
        country={{ ...country, detailedContent: undefined }}
        faqs={faqs}
        guideHtml={guide.html || undefined}
        sections={guide.sections}
        hero={photos?.hero ?? null}
      />

      {/* More countries in the same region — internal links help search engines
          discover and rank every country page */}
      {related.length > 0 && (
        <section aria-labelledby="more-countries" className="relative z-10 mx-auto mt-24 max-w-[1328px] px-4 pb-20 sm:px-8 print:hidden">
          <div className="grid grid-cols-1 gap-10 border-t border-cyan-200/15 pt-14 lg:grid-cols-[330px_1fr] lg:gap-16">
            <div>
              <h2 id="more-countries" className="font-[family-name:var(--font-guide-serif)] text-3xl font-semibold leading-tight text-white md:text-4xl">
                More data protection laws in {country.region}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-400">Every country on the map has its own page like this one.</p>
              <p className="mt-4 flex flex-col gap-2 text-[15px]">
                <Link href="/map" className="text-cyan-400 hover:text-cyan-300">All countries on the privacy map →</Link>
                <Link href="/compare" className="text-cyan-400 hover:text-cyan-300">Compare laws with India&apos;s DPDPA →</Link>
                <Link href="/resources/guides/cross-border-data-transfer" className="text-cyan-400 hover:text-cyan-300">
                  Cross-border data transfer guide →
                </Link>
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {related.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/country/${c.id}`}
                    className="flex items-baseline justify-between gap-5 border-b border-cyan-200/15 py-4 transition-colors hover:border-cyan-400/50"
                  >
                    <span className="whitespace-nowrap text-base text-white">
                      <Flag emoji={c.flag} className="mr-2" />
                      {c.name}
                    </span>
                    <span className="text-right text-[13px] leading-5 text-gray-400">{c.lawName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}