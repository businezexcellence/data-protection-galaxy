'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, CircleDashed, MinusCircle, Plus, X, ArrowRight, Search } from 'lucide-react';

export type CompareCountry = {
  id: string;
  name: string;
  flag: string;
  lawName: string;
  authority: string;
  region: string;
  level: string;
  overview: string;
  topics: { title: string; status: 'Addressed' | 'Partial' | 'None' }[];
};

const STATUS = {
  Addressed: { label: 'Addressed', cls: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30', Icon: CheckCircle2 },
  Partial: { label: 'Partial', cls: 'bg-amber-400/15 text-amber-200 ring-amber-400/30', Icon: CircleDashed },
  None: { label: 'Not addressed', cls: 'bg-white/5 text-gray-400 ring-white/15', Icon: MinusCircle },
} as const;

const LEVEL_CLS: Record<string, string> = {
  Comprehensive: 'bg-emerald-600 text-white',
  Substantial: 'bg-teal-600 text-white',
  Moderate: 'bg-amber-500 text-white',
  Limited: 'bg-orange-500 text-white',
  None: 'bg-slate-500 text-white',
};

const MAX = 4;

export default function CountryCompare({ countries, topicOrder }: { countries: CompareCountry[]; topicOrder: string[] }) {
  const byId = useMemo(() => Object.fromEntries(countries.map((c) => [c.id, c])), [countries]);
  const [picked, setPicked] = useState<string[]>(['india', 'eu', 'uk', 'singapore'].filter((id) => byId[id]));
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState('');
  const [diffOnly, setDiffOnly] = useState(false);

  const sel = picked.map((id) => byId[id]).filter(Boolean);
  const options = countries
    .filter((c) => !picked.includes(c.id))
    .filter((c) => !q.trim() || (c.name + ' ' + c.lawName + ' ' + c.region).toLowerCase().includes(q.trim().toLowerCase()));

  const statusOf = (c: CompareCountry, t: string) => c.topics.find((x) => x.title === t)?.status ?? 'None';
  const rows = topicOrder.filter((t) => !diffOnly || new Set(sel.map((c) => statusOf(c, t))).size > 1);

  const add = (id: string) => {
    setPicked((p) => (p.length >= MAX ? p : [...p, id]));
    setAdding(false);
    setQ('');
  };
  const remove = (id: string) => setPicked((p) => p.filter((x) => x !== id));

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-white backdrop-blur-sm md:p-6">
      {/* chosen countries */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {sel.map((c) => (
          <span key={c.id} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 py-1 pl-2.5 pr-1 text-[13px] font-medium">
            <span aria-hidden="true">{c.flag}</span> {c.name}
            <button type="button" onClick={() => remove(c.id)} aria-label={`Remove ${c.name}`} className="rounded-full p-1 text-gray-400 hover:bg-white/15 hover:text-white">
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        ))}
        {picked.length < MAX ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setAdding((a) => !a)}
              aria-expanded={adding}
              className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-cyan-400"
            >
              <Plus className="h-3.5 w-3.5" /> Add country
            </button>
            {adding && (
              <div className="absolute left-0 top-full z-30 mt-2 w-72 rounded-xl border border-white/15 bg-[#0b1220] p-2 shadow-2xl shadow-black/60">
                <label className="relative mb-2 block">
                  <span className="sr-only">Search countries</span>
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <input
                    autoFocus
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search 90 countries…"
                    className="h-9 w-full rounded-lg border border-white/15 bg-white/5 pl-8 pr-2 text-[13px] text-white placeholder:text-gray-500 outline-none focus:border-cyan-400"
                  />
                </label>
                <ul className="max-h-64 overflow-auto" role="listbox" aria-label="Countries">
                  {options.map((c) => (
                    <li key={c.id}>
                      <button type="button" onClick={() => add(c.id)} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-white/10">
                        <span aria-hidden="true">{c.flag}</span>
                        <span className="flex-1 font-medium text-gray-100">{c.name}</span>
                        <span className="text-[11px] text-gray-500">{c.region}</span>
                      </button>
                    </li>
                  ))}
                  {options.length === 0 && <li className="px-2 py-2 text-[13px] text-gray-400">No match</li>}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <span className="text-[12px] text-gray-400">Up to {MAX} countries at a time</span>
        )}
        <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-[13px] text-gray-200">
          <input type="checkbox" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
          Show differences only
        </label>
      </div>

      {sel.length === 0 ? (
        <p className="rounded-lg bg-white/5 p-6 text-center text-[14px] text-gray-300">Add a country to start comparing.</p>
      ) : (
        <>
        <p className="mb-2 text-[12px] text-gray-400 md:hidden">Swipe sideways to see all countries →</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-[13px]">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 w-28 bg-[#0b1220] pb-3 md:w-44 pr-3 align-bottom text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                  Topic
                </th>
                {sel.map((c) => (
                  <th key={c.id} scope="col" className="min-w-[180px] px-2 pb-3 align-bottom">
                    <div className="text-[22px] leading-none" aria-hidden="true">{c.flag}</div>
                    <div className="mt-1 text-[15px] font-bold text-white">{c.name}</div>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${LEVEL_CLS[c.level] ?? 'bg-slate-500 text-white'}`}>{c.level}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Main law', (c: CompareCountry) => <span className="font-medium text-gray-100">{c.lawName}</span>],
                ['Authority', (c: CompareCountry) => <span className="text-gray-300">{c.authority}</span>],
                ['Region', (c: CompareCountry) => <span className="text-gray-300">{c.region}</span>],
              ].map(([label, render]) => (
                <tr key={label as string}>
                  <th scope="row" className="sticky left-0 z-10 border-t border-white/10 bg-[#0b1220] py-2.5 pr-3 align-top font-semibold text-gray-200">{label as string}</th>
                  {sel.map((c) => (
                    <td key={c.id} className="border-t border-white/10 px-2 py-2.5 align-top">{(render as (c: CompareCountry) => React.ReactNode)(c)}</td>
                  ))}
                </tr>
              ))}
              {rows.map((t) => (
                <tr key={t}>
                  <th scope="row" className="sticky left-0 z-10 border-t border-white/10 bg-[#0b1220] py-2 pr-3 font-semibold text-gray-200">{t}</th>
                  {sel.map((c) => {
                    const s = STATUS[statusOf(c, t)];
                    return (
                      <td key={c.id} className="border-t border-white/10 px-2 py-2">
                        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[12px] font-medium ring-1 ${s.cls}`}>
                          <s.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {s.label}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
              {diffOnly && rows.length === 0 && (
                <tr>
                  <td colSpan={sel.length + 1} className="border-t border-white/10 py-4 text-center text-gray-400">No differences across these topics.</td>
                </tr>
              )}
              <tr>
                <th scope="row" className="sticky left-0 z-10 border-t border-white/10 bg-[#0b1220] py-3 pr-3 align-top font-semibold text-gray-200">Full profile</th>
                {sel.map((c) => (
                  <td key={c.id} className="border-t border-white/10 px-2 py-3 align-top">
                    <Link href={`/country/${c.id}`} className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:text-cyan-200">
                      Read {c.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        </>
      )}
      <p className="mt-4 text-[12px] text-gray-400">
        Status shows whether each country&apos;s framework addresses a topic, from Legal Galaxy&apos;s country profiles. Open a
        full profile for the detail and sources.
      </p>
    </div>
  );
}
