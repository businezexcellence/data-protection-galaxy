// app/dpdpa-act/[section]/page.tsx
// One page per section of the Digital Personal Data Protection Act, 2023.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProvisionPage } from "@/components/law/ProvisionPage";
import { SITE_URL } from "@/lib/constants";
import { ORG_ID, DPDP_ACT_SCHEMA, OFFICIAL_SOURCES, REVIEWER_REF } from "@/lib/seo";
import { SRC } from "@/data/guide-content/sources";
import {
  ACT_SECTIONS,
  LAW_REVIEWED,
  LAW_REVIEWED_ISO,
  PHASE_LABEL,
  chapterOf,
  getSection,
  ruleHref,
  rulesForSection,
  sectionByNumber,
  sectionHref,
  sectionSlug,
  sectionTitle,
} from "@/data/dpdp-law";

interface PageProps {
  params: Promise<{ section: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ACT_SECTIONS.map((s) => ({ section: sectionSlug(s.n) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section } = await params;
  const s = getSection(section);
  if (!s) return { title: "Section not found", robots: { index: false } };
  const title = sectionTitle(s);
  const url = `${SITE_URL}${sectionHref(s.n)}`;
  return {
    title: { absolute: title },
    description: s.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: s.summary,
      url,
      siteName: "Legal Galaxy",
      locale: "en_IN",
      modifiedTime: LAW_REVIEWED_ISO,
    },
    twitter: { card: "summary_large_image", title, description: s.summary },
  };
}

export default async function SectionPage({ params }: PageProps) {
  const { section } = await params;
  const s = getSection(section);
  if (!s) notFound();

  const ch = chapterOf(s.n);
  const url = `${SITE_URL}${sectionHref(s.n)}`;
  const rules = rulesForSection(s.n);
  const prev = sectionByNumber(s.n - 1);
  const next = sectionByNumber(s.n + 1);
  const title = sectionTitle(s);

  const facts = [
    { label: "Status", value: PHASE_LABEL[s.phase] + (s.phaseNote ? `. ${s.phaseNote}` : "") },
    { label: "Chapter", value: `Chapter ${ch.roman} — ${ch.title} (sections ${ch.sections[0]}–${ch.sections[1]})` },
    ...(rules.length
      ? [
          {
            label: rules.length > 1 ? "DPDP Rules that apply" : "DPDP Rule that applies",
            value: (
              <>
                {rules.map((r, i) => (
                  <span key={r.n}>
                    {i > 0 && ", "}
                    <Link href={ruleHref(r.n)} className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                      Rule {r.n}
                    </Link>
                  </span>
                ))}
              </>
            ),
          },
        ]
      : []),
    ...(s.penalty ? [{ label: "Penalty", value: s.penalty }] : []),
    ...(s.gdpr ? [{ label: "Nearest GDPR provision", value: s.gdpr }] : []),
  ];

  const related = [
    ...rules.slice(0, 6).map((r) => ({ href: ruleHref(r.n), label: `Rule ${r.n} — ${r.heading}`, note: r.summary })),
    ...(s.related ?? [])
      .map((n) => sectionByNumber(n))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .map((x) => ({ href: sectionHref(x.n), label: `Section ${x.n} — ${x.heading}`, note: x.summary })),
  ];

  const sources = [SRC.dpdpAct, ...(rules.length ? [SRC.dpdpRules] : []), ...(s.gdpr ? [SRC.gdpr] : [])];

  const legislation = {
    "@type": "Legislation",
    "@id": `${url}#legislation`,
    name: `Section ${s.n}, Digital Personal Data Protection Act, 2023 — ${s.heading}`,
    legislationIdentifier: `Act No. 22 of 2023, section ${s.n}`,
    legislationJurisdiction: { "@type": "Country", name: "India" },
    isPartOf: DPDP_ACT_SCHEMA,
    url: OFFICIAL_SOURCES.act.url,
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: s.summary,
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
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "DPDP Act provisions", item: `${SITE_URL}/provisions` },
      { "@type": "ListItem", position: 3, name: `Section ${s.n}`, item: url },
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
          { href: "/provisions", label: "DPDP Act provisions" },
          { label: `Section ${s.n}` },
        ]}
        eyebrow={`DPDP Act 2023 · Chapter ${ch.roman}: ${ch.title}`}
        h1={`Section ${s.n}: ${s.heading}`}
        lead={s.summary}
        facts={facts}
        provisionRef={`section ${s.n}`}
        text={s.text}
        officialLabel={OFFICIAL_SOURCES.act.label}
        officialUrl={OFFICIAL_SOURCES.act.url}
        meaning={s.meaning}
        related={related}
        faqs={s.faqs}
        links={s.links}
        sources={sources}
        prev={prev ? { href: sectionHref(prev.n), label: `Section ${prev.n}: ${prev.heading}` } : undefined}
        next={next ? { href: sectionHref(next.n), label: `Section ${next.n}: ${next.heading}` } : undefined}
        reviewed={LAW_REVIEWED}
      />
    </>
  );
}
