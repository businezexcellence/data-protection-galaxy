import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Info } from 'lucide-react';
import LinksExplorer from '@/components/links/LinksExplorer';
import { EXTERNAL_LINKS, LINK_GROUPS, LINKS_CHECKED } from '@/data/external-links';

export default function LinksPage() {
  const official = EXTERNAL_LINKS.filter((l) => !l.unofficial).length;
  const countries = new Set(EXTERNAL_LINKS.filter((l) => !l.unofficial && (l.group === 'intl-authority' || l.group === 'intl-law')).map((l) => l.tag)).size;

  return (
    <main className="relative min-h-screen px-4 pb-16 pt-28 text-white md:pt-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <Link href="/resources" className="group mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Resources
        </Link>

        <header className="mb-4 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-1 text-[12px] font-medium text-teal-200">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Every link checked
            </p>
            <h1 className="mb-3 text-3xl font-bold md:text-[2.6rem] md:leading-tight">External Links</h1>
            <p className="max-w-3xl text-[15px] leading-relaxed text-gray-300">
              Official sources for data protection law in India and around the world: the DPDP Act and Rules in the
              Gazette of India, Indian regulators, international laws and data protection authorities. All links open
              in a new tab.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center sm:min-w-[340px]">
            {[
              [EXTERNAL_LINKS.length, 'Links'],
              [official, 'Official'],
              [countries, 'Regions'],
            ].map(([n, l]) => (
              <div key={l} className="rounded-xl bg-white px-3 py-2.5 shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)]">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{l}</dt>
                <dd className="text-xl font-bold text-slate-900">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mb-2 flex gap-2.5 rounded-lg bg-white px-3 py-2.5 text-[13px] leading-relaxed text-slate-700 shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
          <p>
            Links last checked on <span className="font-semibold text-slate-900">{LINKS_CHECKED}</span>. Legal Galaxy is
            not responsible for the content of external sites. Where a law has an official and a reading copy, the
            official text prevails.
          </p>
        </div>

        <LinksExplorer />

        <section className="mt-14 grid gap-4 rounded-2xl bg-white p-6 text-slate-900 shadow-[0_4px_18px_-6px_rgba(0,0,0,.45)] md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="mb-1 text-xl font-semibold">More official material</h2>
            <p className="max-w-2xl text-[14px] text-slate-600">
              Circulars and guidelines from Indian regulators, official forms and filing portals, and answers to common
              questions are on our other resource pages.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/resources/guidelines" className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">Guidelines &amp; Circulars</Link>
            <Link href="/resources/forms" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">Forms &amp; Templates</Link>
            <Link href="/resources/faqs" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">FAQs</Link>
          </div>
        </section>
        <p className="sr-only">{LINK_GROUPS.length} categories</p>
      </div>
    </main>
  );
}
