// app/compare/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Scale, ArrowRight, Map as MapIcon, BookOpen } from "lucide-react";
import CountryCompare, { type CompareCountry } from "@/components/compare/CountryCompare";
import { countries } from "@/data/countries";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { ORG_REF } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Compare Global Data Protection Laws",
  description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws: consent, penalties and data subject rights side by side.",
  alternates: { canonical: "/compare" },
  openGraph: {
    type: "website",
    title: "Compare Global Data Protection Laws | Legal Galaxy",
    description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws: consent, penalties and data subject rights side by side.",
    url: "/compare",
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Compare Global Data Protection Laws" }],
  },
  twitter: { card: "summary_large_image", title: "Compare Global Data Protection Laws", description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws: consent, penalties and data subject rights side by side.", images: ["/images/og-cover.jpg"] },
};

// Summary rows for the at-a-glance table (keep facts short and checked).
const AT_A_GLANCE: string[][] = [
  ["In force", "Act 2023; DPDP Rules 2025 apply in phases to May 2027", "Since 25 May 2018", "CCPA 2020; CPRA amendments from 2023", "Since 1 November 2021"],
  ["Main legal ground", "Consent or listed legitimate uses", "Six lawful bases, incl. legitimate interests", "Notice and opt-out (opt-in for minors under 16)", "Consent, plus other listed bases"],
  ["Children", "Under 18; verifiable parental consent", "Under 16 for online services (Member States may lower to 13)", "Opt-in for sale or sharing under 16", "Under 14: guardian consent; treated as sensitive"],
  ["Breach reporting", "Every breach to the Board and affected people; detailed report in 72 hours", "Regulator within 72 hours if risk; people if high risk", "State breach-notification law applies", "Notify regulator and individuals promptly"],
  ["Cross-border transfers", "Allowed unless the country is restricted", "Restricted unless adequacy, SCCs, BCRs or derogation", "No transfer restriction", "Security assessment, standard contract or certification"],
  ["Maximum penalty", "₹250 crore per instance", "€20 million or 4% of worldwide turnover", "US$2,663 / US$7,988 per violation (from 2025)", "RMB 50 million or 5% of prior-year turnover"],
];

const comparisons = [
  {
    title: "DPDPA vs GDPR",
    desc: "Compare India's DPDP Act 2023 with the EU's GDPR. Understand differences in scope, consent, rights, and penalties.",
    href: "/compare/dpdpa-vs-gdpr",
    tag: "Most Popular"
  },
  {
    title: "DPDPA vs CCPA / CPRA",
    desc: "Compare India's DPDP Act with California's consumer privacy law.",
    href: "/compare/dpdpa-vs-ccpa",
    tag: "US Laws"
  },
  {
    title: "DPDPA vs PIPL (China)",
    desc: "Compare India's data protection law with China's strict data localisation framework.",
    href: "/compare/dpdpa-vs-pipl",
    tag: "Asia"
  }
];

// Slim country list for the comparison tool (keeps the big profiles out of the browser bundle).
const COMPARE_COUNTRIES: CompareCountry[] = countries
  .map((c) => ({
    id: c.id,
    name: c.name,
    flag: c.flag,
    lawName: c.lawName,
    authority: c.authority,
    region: c.region,
    level: c.level,
    overview: "",
    topics: c.topics.map((t) => ({ title: t.title, status: t.status })),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const TOPIC_ORDER = [
  "Data Protection Authority",
  "Consent Requirements",
  "Data Subject Rights",
  "Children's Data",
  "Breach Notification",
  "Cross-Border Transfer",
  "Data Localisation",
  "DPO Requirements",
  "Penalties & Enforcement",
  "AI & Automated Decisions",
  "Cookie/Tracking",
  "Sector-Specific Rules",
  "Government Data",
  "Significant Data Fiduciary",
];

const card = "border border-white/10 bg-slate-950/55 backdrop-blur-sm";

const hubSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Compare Global Data Protection Laws",
  url: `${SITE_URL}/compare`,
  description: "Compare India's DPDP Act 2023 with GDPR, CCPA and other global privacy laws.",
  publisher: ORG_REF,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: comparisons.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${SITE_URL}${c.href}`,
    })),
  },
};

export default function CompareHubPage() {
  return (
    <main className="relative min-h-screen px-4 pb-16 pt-28 text-white md:pt-32">
      <JsonLd data={hubSchema} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link href="/" className="group mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <header className="mb-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-[12px] font-medium text-cyan-200">
              <Scale className="h-3.5 w-3.5" /> Global Comparisons
            </div>
            <h1 className="mb-3 text-3xl font-bold md:text-[2.6rem] md:leading-tight">Compare Privacy Laws</h1>
            <p className="max-w-3xl text-[15px] leading-relaxed text-gray-300">
              Understand the key differences between India&apos;s DPDP Act and other global data protection frameworks.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center sm:min-w-[340px]">
            {[
              [comparisons.length, "In-depth guides"],
              [COMPARE_COUNTRIES.length, "Countries"],
              [TOPIC_ORDER.length, "Topics"],
            ].map(([n, l]) => (
              <div key={l} className={`rounded-xl px-3 py-2.5 ${card}`}>
                <dt className="text-[11px] uppercase tracking-wide text-gray-400">{l}</dt>
                <dd className="text-xl font-bold text-white">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* In-depth comparisons */}
        <section aria-labelledby="in-depth" className="mb-14">
          <h2 id="in-depth" className="mb-1 text-xl font-semibold md:text-2xl">In-depth comparisons</h2>
          <p className="mb-4 text-[14px] text-gray-300">Side-by-side analysis of the DPDP Act against three major laws.</p>
          <div className="grid gap-3.5 md:grid-cols-3">
            {comparisons.map((comp) => (
              <Link
                key={comp.href}
                href={comp.href}
                className={`group flex flex-col rounded-xl p-5 transition-colors hover:border-cyan-400/40 hover:bg-slate-900/70 ${card}`}
              >
                <span className="mb-3 inline-block self-start rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200 ring-1 ring-cyan-400/30">
                  {comp.tag}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-200">{comp.title}</h3>
                <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-gray-300">{comp.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-cyan-300">
                  Read comparison <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* At-a-glance comparison: gives the hub real content and a quotable summary */}
        <section aria-labelledby="at-a-glance" className="mb-14">
          <h2 id="at-a-glance" className="text-xl font-semibold md:text-2xl">The four laws at a glance</h2>
          <p className="mt-1 text-[14px] text-gray-300">
            A short summary. Open each comparison for the detail, or read the{" "}
            <Link href="/resources/guides/gdpr-vs-dpdpa" className="font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200">GDPR vs DPDPA guide</Link>
            {" "}and the{" "}
            <Link href="/resources/guides/ccpa-cpra-overview" className="font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200">CCPA/CPRA overview</Link>.
          </p>
          <div className={`mt-4 overflow-x-auto rounded-2xl ${card}`}>
            <table className="w-full min-w-[760px] text-left text-[13px] text-gray-300">
              <thead className="bg-white/5 text-gray-100">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Topic</th>
                  <th scope="col" className="bg-cyan-400/10 px-4 py-3 font-semibold text-cyan-200">India — DPDP Act 2023</th>
                  <th scope="col" className="px-4 py-3 font-semibold">EU — GDPR</th>
                  <th scope="col" className="px-4 py-3 font-semibold">California — CCPA/CPRA</th>
                  <th scope="col" className="px-4 py-3 font-semibold">China — PIPL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {AT_A_GLANCE.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="px-4 py-3 align-top font-semibold text-white">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className={`px-4 py-3 align-top ${i === 0 ? "bg-cyan-400/[0.06] text-white" : ""}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Country comparison tool */}
        <section aria-labelledby="any-country" className="mb-12">
          <h2 id="any-country" className="text-xl font-semibold md:text-2xl">Compare any countries</h2>
          <p className="mb-4 mt-1 text-[14px] text-gray-300">
            Pick up to four of 90 countries and see which data protection topics each framework covers.
          </p>
          <CountryCompare countries={COMPARE_COUNTRIES} topicOrder={TOPIC_ORDER} />
        </section>

        <section className={`grid gap-4 rounded-2xl p-6 md:grid-cols-[1fr_auto] md:items-center ${card}`}>
          <div>
            <h2 className="mb-1 text-lg font-semibold">Looking for another country?</h2>
            <p className="text-[14px] text-gray-300">
              Explore <Link href="/map" className="font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-200">90+ countries on the privacy map</Link>, or see how each country scores on our <Link href="/scorecard" className="font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-200">Scoreboard</Link>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/map" className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-400">
              <MapIcon className="h-4 w-4" aria-hidden="true" /> Privacy map
            </Link>
            <Link href="/resources/guides/gdpr-vs-dpdpa" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> GDPR vs DPDPA guide
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
