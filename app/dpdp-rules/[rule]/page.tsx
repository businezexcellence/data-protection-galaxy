// app/dpdp-rules/[rule]/page.tsx
// One page per rule of the Digital Personal Data Protection Rules, 2025.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProvisionPage } from "@/components/law/ProvisionPage";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID, DPDP_ACT_SCHEMA, OFFICIAL_SOURCES, REVIEWER_REF } from "@/lib/seo";
import { SRC } from "@/data/guide-content/sources";
import {
  LAW_REVIEWED,
  LAW_REVIEWED_ISO,
  PHASE_LABEL,
  RULES,
  getRule,
  ruleByNumber,
  ruleHref,
  ruleSlug,
  ruleTitle,
  sectionByNumber,
  sectionHref,
} from "@/data/dpdp-law";

interface PageProps {
  params: Promise<{ rule: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return RULES.map((r) => ({ rule: ruleSlug(r.n) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { rule } = await params;
  const r = getRule(rule);
  if (!r) return { title: "Rule not found", robots: { index: false } };
  const title = ruleTitle(r);
  const url = `${SITE_URL}${ruleHref(r.n)}`;
  return {
    title: { absolute: title },
    description: r.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: r.summary,
      url,
      siteName: "Legal Galaxy",
      locale: "en_IN",
      modifiedTime: LAW_REVIEWED_ISO,
    },
    twitter: { card: "summary_large_image", title, description: r.summary },
  };
}

export default async function RulePage({ params }: PageProps) {
  const { rule } = await params;
  const r = getRule(rule);
  if (!r) notFound();

  const url = `${SITE_URL}${ruleHref(r.n)}`;
  const prev = ruleByNumber(r.n - 1);
  const next = ruleByNumber(r.n + 1);
  const title = ruleTitle(r);
  const sections = r.sections.map((n) => sectionByNumber(n)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const facts = [
    { label: "Status", value: PHASE_LABEL[r.phase] },
    {
      label: sections.length > 1 ? "Sections of the Act it carries out" : "Section of the Act it carries out",
      value: (
        <>
          {sections.map((s, i) => (
            <span key={s.n}>
              {i > 0 && ", "}
              <Link href={sectionHref(s.n)} className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                Section {s.n}
              </Link>
            </span>
          ))}
        </>
      ),
    },
    { label: "Notified as", value: "Digital Personal Data Protection Rules, 2025 — G.S.R. 846(E), 13 November 2025" },
  ];

  const related = [
    ...sections.map((s) => ({ href: sectionHref(s.n), label: `Section ${s.n} — ${s.heading}`, note: s.summary })),
    ...RULES.filter((x) => x.n !== r.n && x.sections.some((n) => r.sections.includes(n)))
      .slice(0, 4)
      .map((x) => ({ href: ruleHref(x.n), label: `Rule ${x.n} — ${x.heading}`, note: x.summary })),
  ];

  const extraHtml = r.schedule ? `<h2 id="schedule">The Schedule that goes with Rule ${r.n}</h2>${r.schedule}` : "";
  const sources = [SRC.dpdpRules, SRC.dpdpAct];

  const legislation = {
    "@type": "Legislation",
    "@id": `${url}#legislation`,
    name: `Rule ${r.n}, Digital Personal Data Protection Rules, 2025 — ${r.heading}`,
    legislationIdentifier: `G.S.R. 846(E), rule ${r.n}`,
    legislationType: "Rules",
    legislationJurisdiction: { "@type": "Country", name: "India" },
    legislationDate: "2025-11-13",
    isBasedOn: DPDP_ACT_SCHEMA,
    url: OFFICIAL_SOURCES.rules.url,
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: r.summary,
    about: legislation,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    dateModified: LAW_REVIEWED_ISO,
    inLanguage: "en-IN",
    image: `${url}/opengraph-image`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url, reviewedBy: REVIEWER_REF },
    citation: sources.map((x) => ({ "@type": "CreativeWork", name: x.title, url: x.url })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: r.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "DPDP Rules 2025", item: `${SITE_URL}/dpdp-rules` },
      { "@type": "ListItem", position: 3, name: `Rule ${r.n}`, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={faq} />
      <JsonLd data={breadcrumb} />
      <ProvisionPage
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/dpdp-rules", label: "DPDP Rules 2025" },
          { label: `Rule ${r.n}` },
        ]}
        eyebrow="DPDP Rules 2025"
        h1={`Rule ${r.n}: ${r.heading}`}
        lead={r.summary}
        facts={facts}
        provisionRef={`Rule ${r.n}`}
        text={r.text}
        officialLabel={OFFICIAL_SOURCES.rules.label}
        officialUrl={OFFICIAL_SOURCES.rules.url}
        meaning={r.meaning}
        extraHtml={extraHtml}
        related={related}
        faqs={r.faqs}
        links={r.links}
        sources={sources}
        prev={prev ? { href: ruleHref(prev.n), label: `Rule ${prev.n}: ${prev.heading}` } : undefined}
        next={next ? { href: ruleHref(next.n), label: `Rule ${next.n}: ${next.heading}` } : undefined}
        reviewed={LAW_REVIEWED}
      />
    </>
  );
}
