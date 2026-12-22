'use client';

import { useMemo, useState } from 'react';
import { Search, X, ExternalLink, FileDown, Calendar, SlidersHorizontal } from 'lucide-react';
import {
  AUTHORITIES,
  AUTHORITY_MAP,
  OFFICIAL_DOCS,
  type AuthorityId,
  type DocStatus,
  type DocType,
  type OfficialDoc,
  type Topic,
} from '@/data/guidelines';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(d: OfficialDoc) {
  if (d.dateLabel) return d.dateLabel;
  const [y, m, day] = d.date.split('-').map(Number);
  return `${day} ${MONTHS[m - 1]} ${y}`;
}

const STATUS_STYLE: Record<DocStatus, string> = {
  'In force': 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  Phased: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  Withdrawn: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  Guidance: 'bg-sky-500/15 text-sky-200 border-sky-400/30',
};

export function AuthorityBadge({ id, size = 40 }: { id: AuthorityId; size?: number }) {
  const a = AUTHORITY_MAP[id];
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

const ALL_TYPES = Array.from(new Set(OFFICIAL_DOCS.map((d) => d.type))).sort() as DocType[];
const ALL_TOPICS = Array.from(new Set(OFFICIAL_DOCS.flatMap((d) => d.topics))).sort() as Topic[];
const ALL_STATUS: DocStatus[] = ['In force', 'Phased', 'Guidance', 'Withdrawn'];

const selectCls =
  'h-9 rounded-lg border border-white/15 bg-slate-900/70 px-2.5 text-[13px] text-gray-100 outline-none focus:border-teal-400/60';

export default function GuidelinesExplorer() {
  const [q, setQ] = useState('');
  const [authority, setAuthority] = useState<AuthorityId | 'all'>('all');
  const [type, setType] = useState<DocType | 'all'>('all');
  const [topic, setTopic] = useState<Topic | 'all'>('all');
  const [status, setStatus] = useState<DocStatus | 'all'>('all');
  const [sort, setSort] = useState<'new' | 'old'>('new');

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const d of OFFICIAL_DOCS) c[d.authority] = (c[d.authority] ?? 0) + 1;
    return c;
  }, []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = OFFICIAL_DOCS.filter((d) => {
      if (authority !== 'all' && d.authority !== authority) return false;
      if (type !== 'all' && d.type !== type) return false;
      if (topic !== 'all' && !d.topics.includes(topic)) return false;
      if (status !== 'all' && d.status !== status) return false;
      if (!needle) return true;
      const a = AUTHORITY_MAP[d.authority];
      return [d.title, d.summary, d.ref ?? '', a.short, a.name, d.type, ...d.topics]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
    return list.sort((x, y) => (sort === 'new' ? y.date.localeCompare(x.date) : x.date.localeCompare(y.date)));
  }, [q, authority, type, topic, status, sort]);

  const filtered = q || authority !== 'all' || type !== 'all' || topic !== 'all' || status !== 'all';
  const reset = () => {
    setQ('');
    setAuthority('all');
    setType('all');
    setTopic('all');
    setStatus('all');
  };

  return (
    <section aria-label="Official documents">
      {/* Authority chips */}
      <div className="-mx-1 mb-4 flex flex-wrap gap-2 px-1">
        <button
          type="button"
          onClick={() => setAuthority('all')}
          aria-pressed={authority === 'all'}
          className={`h-9 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
            authority === 'all'
              ? 'border-teal-300/60 bg-teal-400/20 text-white'
              : 'border-white/15 bg-white/5 text-gray-300 hover:bg-white/10'
          }`}
        >
          All authorities <span className="ml-1 text-gray-400">{OFFICIAL_DOCS.length}</span>
        </button>
        {AUTHORITIES.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setAuthority(a.id)}
            aria-pressed={authority === a.id}
            title={a.name}
            className={`inline-flex h-9 items-center gap-2 rounded-full border pl-3 pr-3 text-[13px] font-medium transition-colors ${
              authority === a.id
                ? 'border-white/40 bg-white/15 text-white'
                : 'border-white/15 bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: a.color, boxShadow: `0 0 0 3px ${a.ring}` }} />
            {a.short}
            <span className="text-gray-400">{counts[a.id] ?? 0}</span>
          </button>
        ))}
      </div>

      {/* Search + filters */}
      <div className="mb-5 flex flex-col gap-2.5 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search documents</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title, number, regulator or topic…"
            className="h-9 w-full rounded-lg border border-white/15 bg-slate-900/70 pl-9 pr-8 text-[13px] text-white placeholder:text-gray-500 outline-none focus:border-teal-400/60"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="hidden h-4 w-4 text-gray-400 lg:block" aria-hidden="true" />
          <select aria-label="Document type" value={type} onChange={(e) => setType(e.target.value as DocType | 'all')} className={selectCls}>
            <option value="all">All types</option>
            {ALL_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value as Topic | 'all')} className={selectCls}>
            <option value="all">All topics</option>
            {ALL_TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value as DocStatus | 'all')} className={selectCls}>
            <option value="all">Any status</option>
            {ALL_STATUS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as 'new' | 'old')} className={selectCls}>
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
          </select>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between text-[13px] text-gray-400">
        <p aria-live="polite">
          Showing <span className="font-semibold text-white">{results.length}</span> of {OFFICIAL_DOCS.length} documents
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="text-teal-300 hover:text-teal-200">
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-sm text-gray-300">
          No documents match these filters.{' '}
          <button type="button" onClick={reset} className="text-teal-300 underline underline-offset-2">
            Show all
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((d) => (
            <DocCard key={d.id} d={d} />
          ))}
        </ul>
      )}
    </section>
  );
}

function DocCard({ d }: { d: OfficialDoc }) {
  const a = AUTHORITY_MAP[d.authority];
  return (
    <li
      className="group relative flex flex-col rounded-xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-slate-900/70"
      style={{ boxShadow: `inset 3px 0 0 ${a.color}` }}
    >
      <div className="mb-2.5 flex items-start gap-2.5">
        <AuthorityBadge id={d.authority} size={38} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-gray-300" title={a.name}>
            {a.name}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 text-gray-200">{d.type}</span>
            <span className={`rounded-md border px-1.5 py-0.5 ${STATUS_STYLE[d.status]}`}>{d.status}</span>
            <span className="inline-flex items-center gap-1 text-gray-400">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              <time dateTime={d.date}>{formatDate(d)}</time>
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-[15px] font-semibold leading-snug text-white">{d.title}</h3>
      {d.ref && <p className="mt-1 break-words font-mono text-[11px] text-teal-200/80">{d.ref}</p>}
      <p className="mt-2 text-[13px] leading-relaxed text-gray-300">{d.summary}</p>
      {d.statusNote && <p className="mt-1.5 text-[12px] italic text-gray-400">{d.statusNote}</p>}

      <div className="min-h-3.5 flex-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
        <a
          href={d.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-[12px] font-medium text-white transition-colors hover:bg-white/20"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          Official page
          <span className="sr-only"> for {d.title} (opens in a new tab)</span>
        </a>
        {d.pdf && (
          <a
            href={d.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium text-white transition-colors hover:brightness-110"
            style={{ background: a.color }}
            title={d.pdfHost ? `PDF hosted by ${d.pdfHost}` : `PDF from ${a.siteLabel}`}
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            Official PDF
            <span className="sr-only"> of {d.title} (opens in a new tab)</span>
          </a>
        )}
        <span className="ml-auto text-[11px] text-gray-500">{d.pdf && d.pdfHost ? d.pdfHost.split(' (')[0] : a.siteLabel}</span>
      </div>
    </li>
  );
}
