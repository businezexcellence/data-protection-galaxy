'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X, ChevronDown, BookOpen } from 'lucide-react';

export type HubRefT = { label: string; href: string };
export type HubFaqT = { q: string; a: string; refs?: HubRefT[] };
export type HubCategoryT = { id: string; title: string; blurb: string; faqs: HubFaqT[] };
export type ProvisionT = { id: string; kind: 'Section' | 'Rule'; n: number; title: string; href: string; faqs: HubFaqT[] };

type Props = { categories: HubCategoryT[]; provisions: ProvisionT[] };

function FaqItem({ f, defaultOpen = false }: { f: HubFaqT; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group rounded-xl border border-white bg-white shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)] transition-shadow open:ring-2 open:ring-teal-400/60 hover:shadow-[0_8px_26px_-6px_rgba(20,184,166,.45)]">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-3.5 text-left [&::-webkit-details-marker]:hidden">
        <h3 className="text-[15px] font-semibold leading-snug text-slate-900">{f.q}</h3>
        <ChevronDown className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 group-open:text-teal-600" aria-hidden="true" />
      </summary>
      <div className="mx-4 border-t border-slate-200 pb-4 pt-3">
        <p className="text-[14px] leading-relaxed text-slate-700">{f.a}</p>
        {f.refs && f.refs.length > 0 && (
          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[12px]">
            <BookOpen className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-slate-500">Read:</span>
            {f.refs.map((r) => (
              <Link key={r.href + r.label} href={r.href} className="rounded-md border border-teal-600/30 bg-teal-50 px-1.5 py-0.5 font-medium text-teal-700 hover:bg-teal-100">
                {r.label}
              </Link>
            ))}
          </p>
        )}
      </div>
    </details>
  );
}

export default function FaqHub({ categories, provisions }: Props) {
  const [q, setQ] = useState('');
  const topRef = useRef<HTMLDivElement>(null);
  const update = (v: string) => {
    setQ(v);
    // keep the search box and its results in view when typing from further down the page
    const el = topRef.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > y) window.scrollTo({ top: y });
    }
  };
  const needle = q.trim().toLowerCase();

  const total = categories.reduce((n, c) => n + c.faqs.length, 0) + provisions.reduce((n, p) => n + p.faqs.length, 0);

  const results = useMemo(() => {
    if (needle.length < 2) return null;
    const words = needle.split(/\s+/).filter(Boolean);
    const match = (f: HubFaqT) => {
      const t = (f.q + ' ' + f.a).toLowerCase();
      return words.every((w) => t.includes(w));
    };
    const out: { f: HubFaqT; where: string }[] = [];
    for (const c of categories) for (const f of c.faqs) if (match(f)) out.push({ f, where: c.title });
    for (const p of provisions)
      for (const f of p.faqs) if (match(f)) out.push({ f: { ...f, refs: [{ label: `${p.kind} ${p.n}`, href: p.href }] }, where: `${p.kind} ${p.n}` });
    return out;
  }, [needle, categories, provisions]);

  const sections = provisions.filter((p) => p.kind === 'Section');
  const rules = provisions.filter((p) => p.kind === 'Rule');

  return (
    <div>
      {/* Search */}
      <div ref={topRef} aria-hidden="true" />
      <div className="sticky top-[88px] z-20 -mx-4 mb-6 px-4 py-2 md:top-[92px]">
        <label className="relative block rounded-xl border border-white bg-white shadow-[0_6px_24px_-6px_rgba(0,0,0,.55)]">
          <span className="sr-only">Search all FAQs</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-600" />
          <input
            value={q}
            onChange={(e) => update(e.target.value)}
            placeholder={`Search ${total} answers — e.g. breach 72 hours, children, penalty, consent manager`}
            className="h-12 w-full rounded-xl bg-transparent pl-12 pr-10 text-[15px] font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-500 caret-teal-600 outline-none focus:ring-2 focus:ring-teal-500"
          />
          {q && (
            <button type="button" onClick={() => update('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-900">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      {results ? (
        <section aria-live="polite" aria-label="Search results">
          <p className="mb-3 text-[14px] text-gray-400">
            <span className="font-semibold text-white">{results.length}</span> {results.length === 1 ? 'answer' : 'answers'} for “{q.trim()}”
          </p>
          {results.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-[14px] text-slate-700">
              No answer matches. Try fewer words, or{' '}
              <Link href="/contact" className="text-teal-300 underline underline-offset-2">ask our team</Link>.
            </div>
          ) : (
            <div className="space-y-2.5">
              {results.map(({ f, where }, i) => (
                <div key={where + f.q + i}>
                  <p className="mb-1 text-[11px] uppercase tracking-wide text-gray-500">{where}</p>
                  <FaqItem f={f} defaultOpen={results.length <= 3} />
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* Topic nav */}
          <nav aria-label="FAQ topics" className="min-w-0 lg:sticky lg:top-[170px] lg:self-start">
            <p className="mb-2 hidden text-[11px] font-semibold uppercase tracking-wider text-gray-500 lg:block">Topics</p>
            <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-col lg:gap-0.5 lg:overflow-visible">
              {categories.map((c) => (
                <li key={c.id} className="shrink-0">
                  <a href={`#${c.id}`} className="flex items-center justify-between gap-3 whitespace-nowrap lg:whitespace-normal rounded-lg border border-white/10 bg-slate-950/50 px-3 py-1.5 text-[13px] text-gray-300 hover:bg-white/10 hover:text-white lg:border-transparent lg:bg-transparent">
                    {c.title}
                    <span className="text-[11px] text-gray-500">{c.faqs.length}</span>
                  </a>
                </li>
              ))}
              <li className="shrink-0 lg:mt-2 lg:border-t lg:border-white/10 lg:pt-2">
                <a href="#by-provision" className="flex items-center justify-between gap-3 whitespace-nowrap lg:whitespace-normal rounded-lg border border-white/10 bg-slate-950/50 px-3 py-1.5 text-[13px] text-teal-200 hover:bg-white/10 lg:border-transparent lg:bg-transparent">
                  By section &amp; rule
                  <span className="text-[11px] text-gray-500">{provisions.reduce((n, p) => n + p.faqs.length, 0)}</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className="min-w-0 space-y-10">
            {categories.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="scroll-mt-44">
                <h2 id={`${c.id}-h`} className="text-xl font-semibold text-white md:text-2xl">{c.title}</h2>
                <p className="mb-3 text-[14px] text-gray-400">{c.blurb}</p>
                <div className="space-y-2.5">
                  {c.faqs.map((f) => (
                    <FaqItem key={f.q} f={f} />
                  ))}
                </div>
              </section>
            ))}

            <section id="by-provision" aria-labelledby="by-provision-h" className="scroll-mt-44">
              <h2 id="by-provision-h" className="text-xl font-semibold text-white md:text-2xl">FAQs by section and rule</h2>
              <p className="mb-4 text-[14px] text-gray-400">
                Questions answered on each section of the DPDP Act, 2023 and each rule of the DPDP Rules, 2025. Open a
                provision to see its questions, or go to its page for the full explanation.
              </p>
              {[['DPDP Act, 2023', sections] as const, ['DPDP Rules, 2025', rules] as const].map(([label, list]) => (
                <div key={label} className="mb-6">
                  <h3 className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-teal-200/80">{label}</h3>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    {list.map((p) => (
                      <details key={p.id} className="group rounded-xl border border-white bg-white shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)] open:md:col-span-2 open:ring-2 open:ring-teal-400/60">
                        <summary className="flex cursor-pointer list-none items-center gap-3 px-3.5 py-2.5 [&::-webkit-details-marker]:hidden">
                          <span className="inline-flex h-7 min-w-11 items-center justify-center rounded-md bg-teal-600 px-1.5 text-[11px] font-semibold text-white">
                            {p.kind === 'Section' ? 'S.' : 'R.'} {p.n}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-slate-900">{p.title}</span>
                          <span className="text-[11px] font-medium text-slate-500">{p.faqs.length}</span>
                          <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <div className="space-y-3 border-t border-slate-200 px-4 py-3">
                          {p.faqs.map((f) => (
                            <div key={f.q}>
                              <h4 className="text-[14px] font-semibold text-slate-900">{f.q}</h4>
                              <p className="mt-1 text-[13px] leading-relaxed text-slate-700">{f.a}</p>
                            </div>
                          ))}
                          <Link href={p.href} className="inline-block text-[13px] font-semibold text-teal-700 hover:text-teal-800">
                            Read {p.kind} {p.n} in full →
                          </Link>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
