'use client';

import { useMemo, useRef, useState } from 'react';
import { Search, X, ExternalLink, FileText, Landmark, Scale, Globe2, Building2, BookOpen } from 'lucide-react';
import { EXTERNAL_LINKS, LINK_GROUPS, type ExternalLink as Ext, type LinkGroupId } from '@/data/external-links';

const GROUP_ICON: Record<LinkGroupId, typeof Landmark> = {
  'india-law': BookOpen,
  'india-gov': Landmark,
  'intl-law': Scale,
  'intl-authority': Building2,
  global: Globe2,
};

function LinkCard({ l }: { l: Ext }) {
  const Icon = l.pdf ? FileText : GROUP_ICON[l.group];
  return (
    <li>
      <a
        href={l.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col rounded-xl bg-white p-4 shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)] ring-teal-400/60 transition-shadow hover:shadow-[0_8px_26px_-6px_rgba(20,184,166,.5)] hover:ring-2 focus-visible:ring-2"
      >
        <div className="mb-2 flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 ring-1 ring-teal-600/20">
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-semibold leading-snug text-slate-900 group-hover:text-teal-800">{l.title}</h3>
            <div className="mt-1 flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">{l.tag}</span>
              {l.pdf && <span className="rounded-md bg-rose-50 px-1.5 py-0.5 font-medium text-rose-700">PDF</span>}
              {l.unofficial ? (
                <span className="rounded-md bg-amber-50 px-1.5 py-0.5 font-medium text-amber-800">Unofficial</span>
              ) : (
                <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 font-medium text-emerald-700">Official</span>
              )}
            </div>
          </div>
        </div>
        <p className="text-[13px] leading-relaxed text-slate-600">{l.description}</p>
        <div className="min-h-3 flex-1" aria-hidden="true" />
        <p className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-[12px]">
          <span className="truncate font-medium text-slate-500">{l.host}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-teal-700">
            {l.pdf ? 'Open PDF' : 'Visit site'}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </p>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

export default function LinksExplorer() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<LinkGroupId | 'all'>('all');
  const topRef = useRef<HTMLDivElement>(null);

  const update = (v: string) => {
    setQ(v);
    const el = topRef.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > y) window.scrollTo({ top: y });
    }
  };

  const filtered = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return EXTERNAL_LINKS.filter((l) => {
      if (group !== 'all' && l.group !== group) return false;
      if (!words.length) return true;
      const t = [l.title, l.description, l.host, l.tag].join(' ').toLowerCase();
      return words.every((w) => t.includes(w));
    });
  }, [q, group]);

  const groups = LINK_GROUPS.filter((g) => group === 'all' || g.id === group)
    .map((g) => ({ ...g, items: filtered.filter((l) => l.group === g.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <div>
      <div ref={topRef} aria-hidden="true" />
      <div className="sticky top-[88px] z-20 -mx-4 mb-4 px-4 py-2 md:top-[92px]">
        <label className="relative block rounded-xl bg-white shadow-[0_6px_24px_-6px_rgba(0,0,0,.55)]">
          <span className="sr-only">Search links</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-600" />
          <input
            value={q}
            onChange={(e) => update(e.target.value)}
            placeholder={`Search ${EXTERNAL_LINKS.length} official links — e.g. GDPR, RBI, Singapore, AI Act`}
            className="h-12 w-full rounded-xl bg-transparent pl-12 pr-10 text-[15px] font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-500 caret-teal-600 outline-none focus:ring-2 focus:ring-teal-500"
          />
          {q && (
            <button type="button" onClick={() => update('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-900">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[{ id: 'all' as const, title: 'All' }, ...LINK_GROUPS].map((g) => {
          const n = g.id === 'all' ? EXTERNAL_LINKS.length : EXTERNAL_LINKS.filter((l) => l.group === g.id).length;
          const active = group === g.id;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={active}
              onClick={() => setGroup(g.id)}
              className={`h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
                active ? 'bg-teal-500 text-white' : 'bg-white/90 text-slate-800 hover:bg-white'
              }`}
            >
              {g.id === 'all' ? 'All' : g.title.replace(' — ', ': ')} <span className={active ? 'text-teal-100' : 'text-slate-500'}>{n}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">{filtered.length} links shown</p>

      {groups.length === 0 ? (
        <div className="rounded-xl bg-white p-6 text-[14px] text-slate-700">
          No link matches.{' '}
          <button type="button" onClick={() => { update(''); setGroup('all'); }} className="font-semibold text-teal-700 underline underline-offset-2">
            Show all
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groups.map((g) => (
            <section key={g.id} aria-labelledby={`${g.id}-h`}>
              <h2 id={`${g.id}-h`} className="text-xl font-semibold text-white md:text-2xl">{g.title}</h2>
              <p className="mb-3 text-[14px] text-gray-300">{g.blurb}</p>
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {g.items.map((l) => (
                  <LinkCard key={l.url + l.title} l={l} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
