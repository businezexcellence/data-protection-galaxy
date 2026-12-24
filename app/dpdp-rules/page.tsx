// app/dpdp-rules/page.tsx
// Hub for the DPDP Rules, 2025: commencement, every rule, and the section-to-rule map.
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Calendar } from "lucide-react";
import "@/app/resources/guides/guide-article.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { RuleList } from "@/components/law/LawIndex";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID, OFFICIAL_SOURCES } from "@/lib/seo";
import { faqSection } from "@/data/guide-content/html";
import {
  ACT_SECTIONS,
  LAW_REVIEWED,
  LAW_REVIEWED_ISO,
  PHASE_SHORT,
  RULES,
  ruleHref,
  rulesForSection,
  sectionHref,
} from "@/data/dpdp-law";

const URL = `${SITE_URL}/dpdp-rules`;
const TITLE = "DPDP Rules 2025: All 23 Rules Explained, With Dates and Section Mapping";
const DESCRIPTION =
  "Every DPDP Rule 2025 explained in plain English: commencement dates, which section of the DPDP Act each rule carries out, and the Schedules.";

export const metadata: Metadata = {
  title: "DPDP Rules 2025: All 23 Rules Explained",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "DPDP Rules 2025 explained" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/og-cover.jpg"] },
};

const FAQS = [
  {
    q: "What are the DPDP Rules 2025?",
    a: "The Digital Personal Data Protection Rules, 2025 are the 23 rules made by the Central Government under section 40 of the DPDP Act and notified on 13 November 2025 (G.S.R. 846(E)). They set the detail for notices, security, breach reporting, children's data, Significant Data Fiduciaries, rights requests, transfers and the Data Protection Board.",
  },
  {
    q: "When do the DPDP Rules come into force?",
    a: "Rules 1, 2 and 17–21 from 13 November 2025; Rule 4 (Consent Managers) one year later, in November 2026; and Rules 3, 5–16, 22 and 23 eighteen months later, in May 2027.",
  },
  {
    q: "How many Schedules do the DPDP Rules have?",
    a: "Seven: Consent Manager conditions (First), standards for State and research processing (Second), erasure periods for large platforms (Third), children's data exemptions (Fourth), Board members' pay (Fifth), Board staff terms (Sixth), and purposes for calling for information (Seventh).",
  },
  {
    q: "Which DPDP Rule covers data breach notification?",
    a: "Rule 7. It requires notice to each affected person and to the Board without delay, and a detailed report to the Board within 72 hours.",
  },
];

const PHASES = [
  ["13 November 2025", "Rules 1, 2, 17–21", "Title, definitions, and setting up the Data Protection Board"],
  ["November 2026", "Rule 4", "Registration and obligations of Consent Managers"],
  ["May 2027", "Rules 3, 5–16, 22, 23", "Notice, security, breach intimation, erasure, children, SDFs, rights, transfers, research, appeals, calls for information"],
];

export default function DpdpRulesHub() {
  const mapped = ACT_SECTIONS.map((s) => ({ s, rules: rulesForSection(s.n) })).filter(
    (x) => x.rules.length > 0 && x.s.n !== 40
  );

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: TITLE,
    description: DESCRIPTION,
    url: URL,
    dateModified: LAW_REVIEWED_ISO,
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: RULES.length,
      itemListElement: RULES.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `Rule ${r.n}: ${r.heading}`,
        url: `${SITE_URL}${ruleHref(r.n)}`,
      })),
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "DPDP Rules 2025", item: URL },
    ],
  };

  const th = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-300";
  const td = "px-4 py-3 align-top text-sm text-gray-200";

  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={faq} />
      <JsonLd data={breadcrumb} />
      <main className="min-h-screen text-white px-4 relative pt-28 md:pt-32 pb-16">
        <div className="max-w-5xl mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="text-gray-300">DPDP Rules 2025</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5">DPDP Rules 2025, rule by rule</h1>
          <p className="text-lg text-gray-200 leading-relaxed mb-4 max-w-3xl">
            The Digital Personal Data Protection Rules, 2025 contain 23 rules and 7 Schedules. They were notified on 13
            November 2025 and start in three phases, with most duties applying from May 2027. Each rule below has its own
            page with a plain-English summary, what it means in practice and FAQs.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400 mb-10">
            <FileText className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            <span>Official text:</span>
            <a href={OFFICIAL_SOURCES.rules.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
              {OFFICIAL_SOURCES.rules.label}
            </a>
            <span aria-hidden="true">·</span>
            <Calendar className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            <span>Last reviewed {LAW_REVIEWED}</span>
          </p>

          <section aria-labelledby="dates" className="mb-14">
            <h2 id="dates" className="text-2xl font-bold mb-4">When each rule starts</h2>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[560px]">
                <thead className="bg-white/5">
                  <tr><th className={th}>From</th><th className={th}>Rules</th><th className={th}>Covers</th></tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {PHASES.map(([d, r, c]) => (
                    <tr key={d}><td className={`${td} font-semibold text-white`}>{d}</td><td className={td}>{r}</td><td className={td}>{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="all-rules" className="mb-14">
            <h2 id="all-rules" className="text-2xl font-bold mb-4">All 23 rules</h2>
            <RuleList />
          </section>

          <section aria-labelledby="mapping" id="section-mapping" className="mb-14 scroll-mt-28">
            <h2 id="mapping" className="text-2xl font-bold mb-2">Which rule applies to which section</h2>
            <p className="text-gray-300 mb-4">
              Sections of the DPDP Act that are carried out by one or more DPDP Rules. Section 40, the rule-making power,
              underlies all of them.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[640px]">
                <thead className="bg-white/5">
                  <tr><th className={th}>Section of the Act</th><th className={th}>DPDP Rule(s)</th><th className={th}>Starts</th></tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {mapped.map(({ s, rules }) => (
                    <tr key={s.n}>
                      <td className={td}>
                        <Link href={sectionHref(s.n)} className="text-cyan-400 underline-offset-2 hover:underline">
                          Section {s.n}
                        </Link>{" "}
                        — {s.heading}
                      </td>
                      <td className={td}>
                        {rules.map((r, i) => (
                          <span key={r.n}>
                            {i > 0 && ", "}
                            <Link href={ruleHref(r.n)} className="text-cyan-400 underline-offset-2 hover:underline">
                              Rule {r.n}
                            </Link>
                          </span>
                        ))}
                      </td>
                      <td className={td}>{PHASE_SHORT[s.phase]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <article
            className="lg-guide lg-article"
            dangerouslySetInnerHTML={{ __html: faqSection(FAQS) }}
          />

          <p className="mt-10 text-sm text-gray-300">
            Read the Act itself section by section on the{" "}
            <Link href="/provisions#all-sections" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
              DPDP Act provisions page
            </Link>
            , or check your readiness with the{" "}
            <Link href="/scorecard" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
              DPDPA readiness assessment
            </Link>
            .
          </p>
        </div>
      </main>
    </>
  );
}
