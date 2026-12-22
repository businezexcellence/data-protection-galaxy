import Link from 'next/link';
import { ArrowLeft, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import GuidelinesExplorer, { AuthorityBadge } from '@/components/guidelines/GuidelinesExplorer';
import { AUTHORITIES, OFFICIAL_DOCS, LAST_REVIEWED } from '@/data/guidelines';

export default function GuidelinesPage() {
  const withPdf = OFFICIAL_DOCS.filter((d) => d.pdf).length;

  return (
    <main className="relative min-h-screen px-4 pb-16 pt-28 text-white md:pt-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <Link
          href="/resources"
          className="group mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Resources
        </Link>

        <header className="mb-6 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-1 text-[12px] font-medium text-teal-200">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Official sources only
            </p>
            <h1 className="mb-3 text-3xl font-bold md:text-[2.6rem] md:leading-tight">Guidelines &amp; Circulars</h1>
            <p className="max-w-3xl text-[15px] leading-relaxed text-gray-300">
              Rules, notifications, directions, circulars and guidelines on data protection, cyber security and AI,
              issued by Government of India ministries and regulators. Every button opens the document on the
              issuing authority&apos;s own website.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center sm:min-w-[340px]">
            {[
              [OFFICIAL_DOCS.length, 'Documents'],
              [AUTHORITIES.length, 'Authorities'],
              [withPdf, 'Direct PDFs'],
            ].map(([n, l]) => (
              <div key={l} className="rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2.5 backdrop-blur-sm">
                <dt className="text-[11px] uppercase tracking-wide text-gray-400">{l}</dt>
                <dd className="text-xl font-bold text-white">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mb-6 flex gap-2.5 rounded-xl border border-amber-300/20 bg-amber-400/5 p-3 text-[13px] leading-relaxed text-amber-100/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p>
            Legal Galaxy does not host or change these documents. Summaries are for quick orientation only; the
            official text prevails. Coloured badges are Legal Galaxy&apos;s own labels, not official emblems or logos.
            Last reviewed: {LAST_REVIEWED}.
          </p>
        </div>

        <GuidelinesExplorer />

        <section aria-labelledby="portals-heading" className="mt-14">
          <h2 id="portals-heading" className="mb-1 text-xl font-semibold">Official portals</h2>
          <p className="mb-4 text-[14px] text-gray-400">
            New circulars are published here first. Check these sites for the latest updates.
          </p>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {AUTHORITIES.map((a) => (
              <li key={a.id}>
                <a
                  href={a.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-slate-900/70"
                >
                  <AuthorityBadge id={a.id} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium leading-snug text-white">{a.name}</span>
                    <span className="flex items-center gap-1 text-[12px] text-gray-400">
                      {a.siteLabel}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://egazette.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-slate-900/70"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-700 text-[11px] font-bold">
                  GAZ
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-medium leading-snug text-white">The Gazette of India</span>
                  <span className="flex items-center gap-1 text-[12px] text-gray-400">
                    egazette.gov.in
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.indiacode.nic.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-slate-900/70"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-700 text-[11px] font-bold">
                  IC
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-medium leading-snug text-white">India Code — Central Acts and Rules</span>
                  <span className="flex items-center gap-1 text-[12px] text-gray-400">
                    indiacode.nic.in
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-10 rounded-xl border border-white/10 bg-slate-950/50 p-5 backdrop-blur-sm">
          <h2 className="mb-2 text-lg font-semibold">Need help applying these to your organisation?</h2>
          <p className="mb-4 max-w-3xl text-[14px] text-gray-300">
            Read the DPDP Act and Rules section by section on Legal Galaxy, or talk to our team about a compliance plan.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/dpdpa-act" className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-400">
              Read the DPDP Act
            </Link>
            <Link href="/dpdp-rules" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              Read the DPDP Rules
            </Link>
            <Link href="/contact" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
