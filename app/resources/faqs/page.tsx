import Link from 'next/link';
import { ArrowLeft, MessageCircleQuestion, CalendarCheck, Mail } from 'lucide-react';
import FaqHub, { type ProvisionT } from '@/components/faqs/FaqHub';
import { FAQ_CATEGORIES } from '@/data/faq-hub';
import { ACT_SECTIONS, RULES, LAW_REVIEWED, sectionHref, ruleHref } from '@/data/dpdp-law';
import { ReviewedBy } from '@/components/law/ReviewedBy';

const PROVISIONS: ProvisionT[] = [
  ...ACT_SECTIONS.filter((s) => s.faqs.length > 0).map((s) => ({
    id: `s-${s.n}`,
    kind: 'Section' as const,
    n: s.n,
    title: s.heading,
    href: sectionHref(s.n),
    faqs: s.faqs,
  })),
  ...RULES.filter((r) => r.faqs.length > 0).map((r) => ({
    id: `r-${r.n}`,
    kind: 'Rule' as const,
    n: r.n,
    title: r.heading,
    href: ruleHref(r.n),
    faqs: r.faqs,
  })),
];

export default function FAQsPage() {
  const core = FAQ_CATEGORIES.reduce((n, c) => n + c.faqs.length, 0);
  const byProvision = PROVISIONS.reduce((n, p) => n + p.faqs.length, 0);

  return (
    <main className="relative min-h-screen px-4 pb-16 pt-28 text-white md:pt-32">
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link href="/resources" className="group mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Resources
        </Link>

        <header className="mb-4 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-1 text-[12px] font-medium text-teal-200">
              <MessageCircleQuestion className="h-3.5 w-3.5" aria-hidden="true" />
              DPDP Act 2023 &amp; DPDP Rules 2025
            </p>
            <h1 className="mb-3 text-3xl font-bold md:text-[2.6rem] md:leading-tight">Frequently Asked Questions</h1>
            <p className="max-w-3xl text-[15px] leading-relaxed text-gray-300">
              Clear answers on India&apos;s Digital Personal Data Protection Act and Rules: who they cover, when they
              apply, consent, rights, breaches, children&apos;s data, penalties and appeals. Each answer links to the
              section or rule it comes from.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center sm:min-w-[340px]">
            {[
              [core, 'Key questions'],
              [byProvision, 'By provision'],
              [FAQ_CATEGORIES.length, 'Topics'],
            ].map(([n, l]) => (
              <div key={l} className="rounded-xl bg-white px-3 py-2.5 shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)]">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{l}</dt>
                <dd className="text-xl font-bold text-slate-900">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mb-2 inline-flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg bg-white px-3 py-2 text-[12px] text-slate-600 shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)] [&_a]:font-semibold [&_a]:text-teal-700 [&_a:hover]:text-teal-800 [&_svg]:text-teal-600">
          <span>Last checked against the official texts: <span className="font-semibold text-slate-900">{LAW_REVIEWED}</span></span>
          <ReviewedBy />
        </div>

        <FaqHub categories={FAQ_CATEGORIES} provisions={PROVISIONS} />

        <section className="mt-14 grid gap-4 rounded-2xl border border-white/10 bg-slate-950/55 p-6 backdrop-blur-sm md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="mb-1 text-xl font-semibold">Still have a question?</h2>
            <p className="max-w-2xl text-[14px] text-gray-300">
              These answers are general information, not legal advice. For your organisation&apos;s specific situation,
              speak to our data protection team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-400">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Ask our team
            </Link>
            <Link href="/resources/guidelines" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Official guidelines
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
