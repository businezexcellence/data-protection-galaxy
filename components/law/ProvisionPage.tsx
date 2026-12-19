// components/law/ProvisionPage.tsx
// Shared server-rendered layout for one DPDP Act section or one DPDP Rule.
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, FileText, Scale } from "lucide-react";
import "@/app/resources/guides/guide-article.css";
import { ReviewedBy } from "@/components/law/ReviewedBy";
import { faqSection, sourcesSection } from "@/data/guide-content/html";
import type { LawFaq, LawLink } from "@/data/dpdp-law";

export interface ProvisionFact {
  label: string;
  value: React.ReactNode;
}

export interface ProvisionNavItem {
  href: string;
  label: string;
}

interface Props {
  crumbs: { href?: string; label: string }[];
  eyebrow: string;
  h1: string;
  lead: string;
  facts: ProvisionFact[];
  /** e.g. "section 8" or "Rule 7" */
  provisionRef: string;
  text: string[];
  officialLabel: string;
  officialUrl: string;
  meaning: string;
  extraHtml?: string;
  related: { href: string; label: string; note?: string }[];
  faqs: LawFaq[];
  links?: LawLink[];
  sources: { title: string; publisher: string; url: string }[];
  prev?: ProvisionNavItem;
  next?: ProvisionNavItem;
  reviewed: string;
}

// "(1)(a) text" -> "<strong>(1)(a)</strong> text"
const LABEL = /^((?:\([0-9a-z]+\))+(?:[–-](?:\([0-9a-z]+\))+)?)\s+/;
const clauseHtml = (t: string) => {
  const m = LABEL.exec(t);
  return m ? `<strong>${m[1]}</strong> ${t.slice(m[0].length)}` : t;
};

export function ProvisionPage(p: Props) {
  const body = `
<h2 id="what-it-says">What ${p.provisionRef} says</h2>
<ol class="lg-clauses">${p.text.map((t) => `<li>${clauseHtml(t)}</li>`).join("")}</ol>
<p class="lg-source-note">This is a plain-English summary of each sub-section, not the official wording. Read the <a href="${p.officialUrl}" target="_blank" rel="noopener noreferrer">${p.officialLabel}</a> for the authoritative text.</p>
<h2 id="what-it-means">What it means in practice</h2>
${p.meaning}
${p.extraHtml ?? ""}
${faqSection(p.faqs)}
${sourcesSection(p.sources)}`;

  return (
    <main className="min-h-screen text-white px-4 relative pt-28 md:pt-32 pb-16">
      <div className="max-w-4xl mx-auto relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {p.crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-gray-300">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-cyan-300 mb-5">
          <Scale className="w-4 h-4" aria-hidden="true" />
          {p.eyebrow}
        </p>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">{p.h1}</h1>
        <p className="text-lg text-gray-200 leading-relaxed mb-6">{p.lead}</p>

        <aside
          aria-label="Key facts"
          className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-4 mb-4"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300">Key facts</p>
          <dl className="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-gray-400">{f.label}</dt>
                <dd className="text-gray-100 leading-6">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400 mb-10">
          <FileText className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span>Official text:</span>
          <a
            href={p.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
          >
            {p.officialLabel}
          </a>
          <span aria-hidden="true">·</span>
          <Calendar className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span>Last reviewed {p.reviewed}</span>
          <span aria-hidden="true">·</span>
          <ReviewedBy />
        </p>

        <article className="lg-guide lg-article" dangerouslySetInnerHTML={{ __html: body }} />

        {p.related.length > 0 && (
          <section aria-labelledby="related-provisions" className="mt-12">
            <h2 id="related-provisions" className="text-xl font-semibold text-white mb-4">
              Related provisions
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="block h-full rounded-xl border border-white/15 bg-white/5 p-4 hover:bg-white/10 transition-colors"
                  >
                    <span className="block text-sm font-semibold text-cyan-300">{r.label}</span>
                    {r.note && <span className="mt-1 block text-sm text-gray-300">{r.note}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {p.links && p.links.length > 0 && (
          <section aria-labelledby="further-reading" className="mt-10">
            <h2 id="further-reading" className="text-xl font-semibold text-white mb-4">
              Further reading on Legal Galaxy
            </h2>
            <ul className="space-y-2">
              {p.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(p.prev || p.next) && (
          <nav aria-label="Previous and next" className="mt-12 grid gap-3 sm:grid-cols-2">
            {p.prev ? (
              <Link
                href={p.prev.href}
                className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <span className="text-sm text-gray-200">{p.prev.label}</span>
              </Link>
            ) : (
              <span />
            )}
            {p.next && (
              <Link
                href={p.next.href}
                className="group flex items-center justify-end gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-right hover:bg-white/10 transition-colors"
              >
                <span className="text-sm text-gray-200">{p.next.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-cyan-300" aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}

        <p className="text-xs text-gray-500 text-center mt-12 max-w-2xl mx-auto leading-relaxed">
          <strong>Disclaimer:</strong> This page explains the law for general information. It is not legal advice and
          does not replace the official text. For advice on your situation, consult a qualified legal professional.
        </p>
      </div>
    </main>
  );
}
