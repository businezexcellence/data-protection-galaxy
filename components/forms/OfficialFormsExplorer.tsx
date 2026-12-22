'use client';

import { useMemo, useState } from 'react';
import { Search, X, ExternalLink, FileDown, HelpCircle, Mail, AlertTriangle } from 'lucide-react';
import {
  FORM_AUTHORITY_MAP,
  OFFICIAL_FORMS,
  type Audience,
  type FormAuthorityId,
  type OfficialForm,
} from '@/data/official-forms';

export function FormBadge({ id, size = 38 }: { id: FormAuthorityId; size?: number }) {
  const a = FORM_AUTHORITY_MAP[id];
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-lg font-bold leading-none tracking-tight text-white"
      style={{
        minWidth: size,
        height: size,
        padding: `0 ${Math.round(size * 0.16)}px`,
        fontSize: Math.max(10, Math.round(size * 0.3)),
        background: `linear-gradient(145deg, ${a.color}, ${a.color}cc)`,
        boxShadow: `0 0 0 1px ${a.ring}, 0 6px 16px -6px ${a.ring}`,
      }}
    >
      {a.short}
    </span>
  );
}

const TABS: { id: Audience | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Businesses', label: 'For businesses' },
  { id: 'Individuals', label: 'For individuals' },
];

export default function OfficialFormsExplorer() {
  const [tab, setTab] = useState<Audience | 'all'>('all');
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const n = q.trim().toLowerCase();
    return OFFICIAL_FORMS.filter((f) => {
      if (tab !== 'all' && f.audience !== tab) return false;
      if (!n) return true;
      const a = FORM_AUTHORITY_MAP[f.authority];
      return [f.title, f.use, f.when ?? '', f.basis ?? '', a.short, a.name, f.kind].join(' ').toLowerCase().includes(n);
    });
  }, [tab, q]);

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Who is filing" className="inline-flex rounded-xl border border-white/10 bg-slate-950/50 p-1">
          {TABS.map((t) => {
            const count = t.id === 'all' ? OFFICIAL_FORMS.length : OFFICIAL_FORMS.filter((f) => f.audience === t.id).length;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  tab === t.id ? 'bg-teal-500 text-white' : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                {t.label} <span className={tab === t.id ? 'text-teal-100' : 'text-gray-500'}>{count}</span>
              </button>
            );
          })}
        </div>
        <label className="relative sm:w-80">
          <span className="sr-only">Search official forms</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search forms, portals, regulators…"
            className="h-9 w-full rounded-lg border border-white/15 bg-slate-900/70 pl-9 pr-8 text-[13px] text-white placeholder:text-gray-500 outline-none focus:border-teal-400/60"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-gray-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <p aria-live="polite" className="mb-3 text-[13px] text-gray-400">
        Showing <span className="font-semibold text-white">{results.length}</span> of {OFFICIAL_FORMS.length} official forms and portals
      </p>

      {results.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-sm text-gray-300">
          Nothing matches.{' '}
          <button type="button" onClick={() => { setQ(''); setTab('all'); }} className="text-teal-300 underline underline-offset-2">
            Show all
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((f) => (
            <FormCard key={f.id} f={f} />
          ))}
        </ul>
      )}
    </div>
  );
}

function FormCard({ f }: { f: OfficialForm }) {
  const a = FORM_AUTHORITY_MAP[f.authority];
  return (
    <li
      className="flex flex-col rounded-xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-slate-900/70"
      style={{ boxShadow: `inset 3px 0 0 ${a.color}` }}
    >
      <div className="mb-2.5 flex items-start gap-2.5">
        <FormBadge id={f.authority} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-gray-300" title={a.name}>{a.name}</p>
          <div className="mt-1 flex flex-wrap gap-1.5 text-[11px]">
            <span className="rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-gray-200">{f.kind}</span>
            <span className={`rounded-md border px-1.5 py-0.5 ${f.audience === 'Businesses' ? 'border-violet-400/30 bg-violet-500/15 text-violet-200' : 'border-sky-400/30 bg-sky-500/15 text-sky-200'}`}>
              {f.audience}
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-[15px] font-semibold leading-snug text-white">{f.title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-gray-300">{f.use}</p>
      {f.when && <p className="mt-1.5 text-[12px] leading-relaxed text-amber-100/80">{f.when}</p>}
      {f.basis && <p className="mt-1.5 font-mono text-[11px] text-teal-200/80">{f.basis}</p>}
      {f.contacts && (
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-gray-300">
          <Mail className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
          {f.contacts.map((c) => (
            <span key={c} className="break-all">{c}</span>
          ))}
        </p>
      )}
      {f.caution && (
        <p className="mt-2 flex gap-1.5 text-[12px] text-rose-200/90">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {f.caution}
        </p>
      )}

      <div className="min-h-3.5 flex-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
        <a
          href={f.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium text-white transition-colors hover:brightness-110"
          style={{ background: a.color }}
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          {f.urlLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {f.pdf && (
          <a
            href={f.pdf}
            target="_blank"
            rel="noopener noreferrer"
            title={f.pdfHost ?? 'Official PDF'}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-[12px] font-medium text-white hover:bg-white/20"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            Form PDF
          </a>
        )}
        {f.help && (
          <a
            href={f.help}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-[12px] font-medium text-white hover:bg-white/20"
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {f.helpLabel ?? 'Help'}
          </a>
        )}
      </div>
      {f.pdfHost && <p className="mt-2 text-[11px] text-gray-500">PDF: {f.pdfHost}</p>}
    </li>
  );
}
