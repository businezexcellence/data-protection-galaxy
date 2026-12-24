import type { Metadata } from "next";
import { countries } from "@/data/countries";

import Link from "next/link";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Data Protection Laws Map: ${countries.length}+ Countries`,
  description: `Compare data protection laws across ${countries.length}+ countries on an interactive map: GDPR, DPDP Act 2023, CCPA, PIPL and more.`,
  alternates: {
    canonical: `${SITE_URL}/map`,
  },
  openGraph: {
    title: "Global Data Protection Laws Map",
    description: "Interactive map of data protection and privacy laws worldwide. Compare compliance levels across 90+ countries.",
    url: `${SITE_URL}/map`,
    siteName: "Legal Galaxy",
    images: [{ url: `${SITE_URL}/images/og-cover.jpg`, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Data Protection Laws Map",
    description: "Interactive map of data protection laws worldwide.",
    images: [`${SITE_URL}/images/og-cover.jpg`],
  },
};

export default function MapLayout({ children }: { children: React.ReactNode }) {
  const regions = Array.from(new Set(countries.map((c) => c.region))).sort();

  // ✅ Collection Page Schema (Helps Google understand the directory)
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Global Data Protection Laws Map",
    description: `Directory of privacy regulations across ${countries.length}+ countries.`,
    url: `${SITE_URL}/map`,
    isPartOf: {
      "@type": "WebSite",
      name: "Legal Galaxy",
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "List of Global Data Protection Laws",
      numberOfItems: countries.length,
      itemListElement: countries.map((country, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/country/${country.id}`,
        name: `${country.name} — ${country.lawName}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      {children}

      {/* Plain list of every country page: always in the HTML, so search engines and
          people without WebGL can reach all country guides. */}
      <section aria-labelledby="all-countries" className="relative z-10 mx-auto max-w-[1400px] px-4 pb-20">
        <div className="rounded-2xl border border-white/10 bg-black/40 p-6 sm:p-8">
          <h2 id="all-countries" className="text-xl font-bold text-white">
            Browse all {countries.length} countries by region
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region) => (
              <div key={region}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">{region}</h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {countries
                    .filter((c) => c.region === region)
                    .map((c) => (
                      <li key={c.id}>
                        <Link href={`/country/${c.id}`} className="text-gray-300 hover:text-cyan-300 transition-colors">
                          {c.name} <span className="text-gray-500">— {c.lawName}</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
