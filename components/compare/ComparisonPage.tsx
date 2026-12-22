import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, ListChecks, BookOpen, Scale, ExternalLink, Equal, GitCompare } from 'lucide-react';
import type { Comparison, Diff } from '@/data/comparisons/types';
import { ReviewedBy } from '@/components/law/ReviewedBy';
import { LAW_REVIEWED } from '@/data/dpdp-law';

const DIFF: Record<Diff, { label: string; cls: string }> = {
  same: { label: 'Same', cls: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30' },
  similar: { label: 'Similar', cls: 'bg-sky-400/15 text-sky-200 ring-sky-400/30' },
  different: { label: 'Different', cls: 'bg-amber-400/15 text-amber-200 ring-amber-400/30' },
};

const glass = 'rounded-2xl border border-white/10 bg-slate-950/55 backdrop-blur-sm';

export default function ComparisonPage({ c }: { c: Comparison }) {
  const allRows = c.groups.flatMap((g) => g.rows);
  const differentCount = allRows.filter((r) => r.diff === 'different').length;

  return (
    <main className="relative min-h-screen px-4 pb-16 pt-28 text-white md:pt-32">
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link href="/compare" className="group mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Comparisons
        </Link>

        {/* Hero */}
        <header className="mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 font-medium text-cyan-200">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" /> In-depth comparison
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-gray-300">
              🇮🇳 India <span className="text-gray-500">vs</span> {c.other.flag} {c.other.jurisdiction}
            </span>
          </div>
          <h1 className="mb-3 text-3xl font-bold md:text-5xl md:leading-tight">{c.h1}</h1>
          <p className="max-w-3xl text-[16px] leading-relaxed text-gray-300">{c.intro}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-gray-400">
            <span>Checked against the official texts: {LAW_REVIEWED}</span>
            <ReviewedBy />
          </div>
        </header>

        {/* Law cards */}
        <div className="mb-6 grid gap-3 md:grid-cols-2">
          {[
            { flag: '🇮🇳', short: 'DPDP Act', name: 'Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025', inForce: 'Phased: Board from Nov 2025, Consent Managers from Nov 2026, most duties from May 2027', regulator: 'Data Protection Board of India', accent: 'border-l-cyan-400' },
            { flag: c.other.flag, short: c.other.short, name: c.other.name, inForce: c.other.inForce, regulator: c.other.regulator, accent: 'border-l-violet-400' },
          ].map((l) => (
            <div key={l.short} className={`${glass} border-l-4 ${l.accent} p-5`}>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-gray-400">
                <span aria-hidden="true" className="mr-1.5 text-lg">{l.flag}</span>{l.short}
              </p>
              <h2 className="mt-1 text-[17px] font-semibold leading-snug text-white">{l.name}</h2>
              <dl className="mt-3 space-y-1.5 text-[13px]">
                <div className="flex gap-2"><dt className="w-20 shrink-0 text-gray-500">In force</dt><dd className="text-gray-200">{l.inForce}</dd></div>
                <div className="flex gap-2"><dt className="w-20 shrink-0 text-gray-500">Regulator</dt><dd className="text-gray-200">{l.regulator}</dd></div>
              </dl>
            </div>
          ))}
        </div>

        {/* Bottom line + stats */}
        <section aria-labelledby="bottom-line" className={`${glass} mb-10 grid gap-6 p-5 md:p-6 lg:grid-cols-[1.3fr_1fr]`}>
          <div>
            <h2 id="bottom-line" className="mb-3 text-xl font-semibold">The bottom line</h2>
            <ul className="space-y-2.5">
              {c.verdict.map((v) => (
                <li key={v} className="flex gap-2.5 text-[14px] leading-relaxed text-gray-200">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {c.stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-[11px] uppercase tracking-wide text-gray-400">{s.label}</p>
                <p className="mt-1 text-[15px] font-bold text-cyan-200">🇮🇳 {s.dpdp}</p>
                <p className="text-[15px] font-bold text-violet-200">{c.other.flag} {s.other}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contents */}
        <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2 text-[13px]">
          {[
            ['#detailed', 'Detailed comparison'],
            ['#differences', 'Key differences'],
            ['#similarities', 'Similarities'],
            ['#checklist', 'Action checklist'],
            ['#faqs', 'Quick answers'],
            ['#sources', 'Sources'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-gray-200 hover:bg-white/10">
              {label}
            </a>
          ))}
        </nav>

        {/* Detailed comparison */}
        <section id="detailed" aria-labelledby="detailed-h" className="group mb-12 scroll-mt-28">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="detailed-h" className="text-2xl font-bold">Detailed comparison</h2>
              <p className="text-[14px] text-gray-400">
                {allRows.length} topics compared · {differentCount} key differences
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[13px] text-gray-200">
              <input type="checkbox" className="h-4 w-4 accent-cyan-500" />
              Show differences only
            </label>
          </div>

          <div className="space-y-5">
            {c.groups.map((g) => (
              <div key={g.id} className={`${glass} overflow-hidden ${g.rows.every((r) => r.diff !== 'different') ? 'group-has-[input:checked]:hidden' : ''}`}>
                <h3 className="border-b border-white/10 bg-white/5 px-4 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-gray-300">{g.title}</h3>
                <div className="md:overflow-x-auto">
                  <table className="w-full text-left text-[13px] max-md:block">
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Topic</th>
                        <th scope="col">DPDP Act (India)</th>
                        <th scope="col">{c.other.short}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 max-md:block">
                      {g.rows.map((r) => (
                        <tr key={r.topic} className={`align-top hover:bg-white/[0.03] max-md:block max-md:px-4 max-md:py-3 ${r.diff !== 'different' ? 'group-has-[input:checked]:hidden' : ''}`}>
                          <th scope="row" className="w-[22%] px-4 py-3 font-semibold text-white max-md:block max-md:w-full max-md:p-0 max-md:pb-2">
                            {r.topic}
                            <span className={`mt-1.5 block w-fit rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ${DIFF[r.diff].cls}`}>
                              {DIFF[r.diff].label}
                            </span>
                          </th>
                          <td className="w-[39%] border-l border-white/5 px-4 py-3 text-gray-100 max-md:block max-md:w-full max-md:border-0 max-md:border-l-2 max-md:border-cyan-400/40 max-md:py-1.5 max-md:pl-3 max-md:pr-0">
                            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-cyan-300/80">🇮🇳 DPDP Act</span>
                            {r.dpdp}
                            {r.dpdpRef && (
                              <Link href={r.dpdpRef.href} className="ml-1.5 whitespace-nowrap text-[11px] font-medium text-cyan-300 underline-offset-2 hover:underline">
                                {r.dpdpRef.label}
                              </Link>
                            )}
                          </td>
                          <td className="w-[39%] border-l border-white/5 px-4 py-3 text-gray-300 max-md:mt-2 max-md:block max-md:w-full max-md:border-0 max-md:border-l-2 max-md:border-violet-400/40 max-md:py-1.5 max-md:pl-3 max-md:pr-0">
                            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-violet-300/80">{c.other.flag} {c.other.short}</span>
                            {r.other}
                            {r.otherRef && <span className="ml-1.5 whitespace-nowrap text-[11px] text-gray-500">{r.otherRef}</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key differences */}
        <section id="differences" aria-labelledby="diff-h" className="mb-12 scroll-mt-28">
          <h2 id="diff-h" className="mb-4 flex items-center gap-2 text-2xl font-bold">
            <GitCompare className="h-6 w-6 text-amber-300" aria-hidden="true" /> Key differences that matter
          </h2>
          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {c.keyDifferences.map((d, i) => (
              <article key={d.title} className={`${glass} p-5`}>
                <p className="mb-2 text-[12px] font-semibold text-amber-300">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mb-1.5 text-[16px] font-semibold text-white">{d.title}</h3>
                <p className="text-[13px] leading-relaxed text-gray-300">{d.body}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mb-12 grid gap-5 lg:grid-cols-2">
          {/* Similarities */}
          <section id="similarities" aria-labelledby="sim-h" className={`${glass} scroll-mt-28 p-5 md:p-6`}>
            <h2 id="sim-h" className="mb-3 flex items-center gap-2 text-xl font-bold">
              <Equal className="h-5 w-5 text-emerald-300" aria-hidden="true" /> Where they agree
            </h2>
            <ul className="space-y-2">
              {c.similarities.map((s) => (
                <li key={s} className="flex gap-2.5 text-[14px] leading-relaxed text-gray-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </section>

          {/* Checklist */}
          <section id="checklist" aria-labelledby="check-h" className={`${glass} scroll-mt-28 border-cyan-400/25 p-5 md:p-6`}>
            <h2 id="check-h" className="mb-3 flex items-center gap-2 text-xl font-bold">
              <ListChecks className="h-5 w-5 text-cyan-300" aria-hidden="true" /> {c.checklist.title}
            </h2>
            <ol className="space-y-2">
              {c.checklist.items.map((s, i) => (
                <li key={s} className="flex gap-2.5 text-[14px] leading-relaxed text-gray-200">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-[11px] font-bold text-cyan-200">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Quick answers */}
        <section id="faqs" aria-labelledby="faq-h" className="mb-12 scroll-mt-28">
          <h2 id="faq-h" className="mb-4 text-2xl font-bold">Quick Answers</h2>
          <div className="space-y-2.5">
            {c.faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className={`${glass} group/faq`}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[15px] font-semibold text-white">{f.q}</h3>
                  <span className="mt-0.5 text-cyan-300 transition-transform group-open/faq:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-4 text-[14px] leading-relaxed text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Sources + related */}
        <div className="mb-12 grid gap-5 lg:grid-cols-2">
          <section id="sources" aria-labelledby="src-h" className={`${glass} scroll-mt-28 p-5`}>
            <h2 id="src-h" className="mb-3 text-lg font-semibold">Official sources</h2>
            <ul className="space-y-2 text-[13px]">
              {c.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-cyan-300 hover:text-cyan-200">
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href={`/country/${c.other.countryId}`} className="inline-flex items-start gap-1.5 text-cyan-300 hover:text-cyan-200">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {c.other.jurisdiction} — Legal Galaxy country profile
                </Link>
              </li>
            </ul>
            <p className="mt-3 flex gap-1.5 text-[12px] text-gray-500">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              General information, not legal advice. Article numbers refer to the {c.other.short}.
            </p>
          </section>
          <section aria-labelledby="rel-h" className={`${glass} p-5`}>
            <h2 id="rel-h" className="mb-3 text-lg font-semibold">Keep reading</h2>
            <ul className="space-y-2 text-[13px]">
              {c.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group/rl inline-flex items-center gap-1.5 text-gray-200 hover:text-white">
                    <ArrowRight className="h-3.5 w-3.5 text-cyan-300 transition-transform group-hover/rl:translate-x-0.5" aria-hidden="true" />
                    {r.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/compare" className="group/rl inline-flex items-center gap-1.5 text-gray-200 hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  All comparisons and the country comparison tool
                </Link>
              </li>
            </ul>
          </section>
        </div>

        {/* CTA */}
        <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">{c.cta.title}</h2>
          <p className="mb-6 text-gray-300">{c.cta.body}</p>
          <Link href="/contact" className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-black transition-transform hover:scale-105">
            Talk to an Expert →
          </Link>
        </div>
      </div>
    </main>
  );
}
