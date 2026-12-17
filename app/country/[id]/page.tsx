import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { countries, getCountryById } from "@/data/countries";
import CountryClient from "./CountryClient";
import { getCountryFaqs } from "@/data/country-faqs";
import { getCountryPhotos, addPhotosToGuide } from "@/data/country-visuals";
import CountryPhoto from "@/components/country/CountryPhoto";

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
  const description =
    country.overview.length <= 155
      ? country.overview
      : country.overview.slice(0, country.overview.lastIndexOf(" ", 152)).replace(/[,.;:\s]+$/, "") + "…";

  return {
    title,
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

  // Real photos of the country: one under the header, the rest placed between
  // the sections of the Detailed Guide (the guide text itself is unchanged).
  const photos = getCountryPhotos(id);
  const countryWithPhotos =
    photos && country.detailedContent
      ? { ...country, detailedContent: addPhotosToGuide(country.detailedContent, photos.gallery) }
      : country;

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
        country={countryWithPhotos}
        faqs={faqs}
        photo={photos ? <CountryPhoto photo={photos.hero} /> : null}
      />

      {/* More countries in the same region — internal links help search engines
          discover and rank every country page */}
      {related.length > 0 && (
        <section aria-labelledby="more-countries" className="relative z-10 mx-auto max-w-6xl px-4 pb-20">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-6 sm:p-8">
            <h2 id="more-countries" className="text-xl font-bold text-white">
              More data protection laws in {country.region}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/country/${c.id}`}
                    className="flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
                  >
                    <span className="text-sm font-semibold text-white">
                      <span aria-hidden="true">{c.flag} </span>
                      {c.name}
                    </span>
                    <span className="mt-1 text-xs leading-5 text-gray-400">{c.lawName}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <Link href="/map" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                All countries on the privacy map
              </Link>
              <Link href="/compare" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                Compare laws with India&apos;s DPDPA
              </Link>
              <Link
                href="/resources/guides/cross-border-data-transfer"
                className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
              >
                Cross-border data transfer guide
              </Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}