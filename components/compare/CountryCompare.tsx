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
  Addressed: { label: 'Addressed', cls: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20', Icon: CheckCircle2 },
  Partial: { label: 'Partial', cls: 'bg-amber-50 text-amber-800 ring-amber-600/20', Icon: CircleDashed },
  None: { label: 'Not addressed', cls: 'bg-slate-100 text-slate-600 ring-slate-400/30', Icon: MinusCircle },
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
    <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-[0_6px_28px_-8px_rgba(0,0,0,.55)] md:p-6">
      {/* chosen countries */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {sel.map((c) => (
          <span key={c.id} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pl-2.5 pr-1 text-[13px] font-medium">
            <span aria-hidden="true">{c.flag}</span> {c.name}
            <button type="button" onClick={() => remove(c.id)} aria-label={`Remove ${c.name}`} className="rounded-full p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900">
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
              className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-teal-700"
            >
              <Plus className="h-3.5 w-3.5" /> Add country
            </button>
            {adding && (
              <div className="absolute left-0 top-full z-30 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <label className="relative mb-2 block">
                  <span className="sr-only">Search countries</span>
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    autoFocus
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search 90 countries…"
                    className="h-9 w-full rounded-lg border border-slate-200 pl-8 pr-2 text-[13px] text-slate-900 outline-none focus:border-teal-500"
                  />
                </label>
                <ul className="max-h-64 overflow-auto" role="listbox" aria-label="Countries">
                  {options.map((c) => (
                    <li key={c.id}>
                      <button type="button" onClick={() => add(c.id)} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-teal-50">
                        <span aria-hidden="true">{c.flag}</span>
                        <span className="flex-1 font-medium text-slate-800">{c.name}</span>
                        <span className="text-[11px] text-slate-500">{c.region}</span>
                      </button>
                    </li>
                  ))}
                  {options.length === 0 && <li className="px-2 py-2 text-[13px] text-slate-500">No match</li>}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <span className="text-[12px] text-slate-500">Up to {MAX} countries at a time</span>
        )}
        <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-[13px] text-slate-700">
          <input type="checkbox" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} className="h-4 w-4 accent-teal-600" />
          Show differences only
        </label>
      </div>

      {sel.length === 0 ? (
        <p className="rounded-lg bg-slate-50 p-6 text-center text-[14px] text-slate-600">Add a country to start comparing.</p>
      ) : (
        <>
        <p className="mb-2 text-[12px] text-slate-500 md:hidden">Swipe sideways to see all countries →</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-[13px]">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 w-28 bg-white pb-3 md:w-44 pr-3 align-bottom text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Topic
                </th>
                {sel.map((c) => (
                  <th key={c.id} scope="col" className="min-w-[180px] px-2 pb-3 align-bottom">
                    <div className="text-[22px] leading-none" aria-hidden="true">{c.flag}</div>
                    <div className="mt-1 text-[15px] font-bold text-slate-900">{c.name}</div>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${LEVEL_CLS[c.level] ?? 'bg-slate-500 text-white'}`}>{c.level}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Main law', (c: CompareCountry) => <span className="font-medium text-slate-800">{c.lawName}</span>],
                ['Authority', (c: CompareCountry) => <span className="text-slate-700">{c.authority}</span>],
                ['Region', (c: CompareCountry) => <span className="text-slate-700">{c.region}</span>],
              ].map(([label, render]) => (
                <tr key={label as string}>
                  <th scope="row" className="sticky left-0 z-10 border-t border-slate-200 bg-white py-2.5 pr-3 align-top font-semibold text-slate-700">{label as string}</th>
                  {sel.map((c) => (
                    <td key={c.id} className="border-t border-slate-200 px-2 py-2.5 align-top">{(render as (c: CompareCountry) => React.ReactNode)(c)}</td>
                  ))}
                </tr>
              ))}
              {rows.map((t) => (
                <tr key={t}>
                  <th scope="row" className="sticky left-0 z-10 border-t border-slate-200 bg-white py-2 pr-3 font-semibold text-slate-700">{t}</th>
                  {sel.map((c) => {
                    const s = STATUS[statusOf(c, t)];
                    return (
                      <td key={c.id} className="border-t border-slate-200 px-2 py-2">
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
                  <td colSpan={sel.length + 1} className="border-t border-slate-200 py-4 text-center text-slate-500">No differences across these topics.</td>
                </tr>
              )}
              <tr>
                <th scope="row" className="sticky left-0 z-10 border-t border-slate-200 bg-white py-3 pr-3 align-top font-semibold text-slate-700">Full profile</th>
                {sel.map((c) => (
                  <td key={c.id} className="border-t border-slate-200 px-2 py-3 align-top">
                    <Link href={`/country/${c.id}`} className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-800">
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
      <p className="mt-4 text-[12px] text-slate-500">
        Status shows whether each country&apos;s framework addresses a topic, from Legal Galaxy&apos;s country profiles. Open a
        full profile for the detail and sources.
      </p>
    </div>
  );
}
