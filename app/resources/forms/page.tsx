import Link from 'next/link';
import { ArrowLeft, Info, ShieldCheck, Building2, User, Wand2 } from 'lucide-react';
import OfficialFormsExplorer from '@/components/forms/OfficialFormsExplorer';
import ModelTemplates from '@/components/forms/ModelTemplates';
import { OFFICIAL_FORMS, FORM_AUTHORITIES, FORMS_LAST_REVIEWED } from '@/data/official-forms';
import { MODEL_TEMPLATES } from '@/data/model-templates';

export default function FormsPage() {
  const business = OFFICIAL_FORMS.filter((f) => f.audience === 'Businesses').length;
  const individual = OFFICIAL_FORMS.length - business;

  return (
    <main className="relative min-h-screen px-4 pb-16 pt-28 text-white md:pt-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <Link href="/resources" className="group mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Resources
        </Link>

        <header className="mb-6 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-1 text-[12px] font-medium text-teal-200">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Official sources first
            </p>
            <h1 className="mb-3 text-3xl font-bold md:text-[2.6rem] md:leading-tight">Forms &amp; Templates</h1>
            <p className="max-w-3xl text-[15px] leading-relaxed text-gray-300">
              Official government forms, filing portals and complaint channels for data protection, cyber security and
              privacy in India, each linked to the issuing authority&apos;s own website. Below them, Legal Galaxy&apos;s
              free model templates for your internal compliance documents.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center sm:min-w-[340px]">
            {[
              [OFFICIAL_FORMS.length, 'Official forms'],
              [FORM_AUTHORITIES.length, 'Authorities'],
              [MODEL_TEMPLATES.length, 'Model templates'],
            ].map(([n, l]) => (
              <div key={l} className="rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2.5 backdrop-blur-sm">
                <dt className="text-[11px] uppercase tracking-wide text-gray-400">{l}</dt>
                <dd className="text-xl font-bold text-white">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <nav aria-label="On this page" className="mb-6 grid gap-2.5 sm:grid-cols-3">
          <a href="#official" className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm hover:border-white/25">
            <Building2 className="h-5 w-5 text-violet-300" aria-hidden="true" />
            <span className="text-[13px]"><span className="block font-semibold text-white">For businesses</span><span className="text-gray-400">{business} official filings and registrations</span></span>
          </a>
          <a href="#official" className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm hover:border-white/25">
            <User className="h-5 w-5 text-sky-300" aria-hidden="true" />
            <span className="text-[13px]"><span className="block font-semibold text-white">For individuals</span><span className="text-gray-400">{individual} official complaint and rights channels</span></span>
          </a>
          <a href="#templates" className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm hover:border-white/25">
            <Wand2 className="h-5 w-5 text-teal-300" aria-hidden="true" />
            <span className="text-[13px]"><span className="block font-semibold text-white">Model templates</span><span className="text-gray-400">Free Word and print-ready templates</span></span>
          </a>
        </nav>

        <div className="mb-8 flex gap-2.5 rounded-xl border border-amber-300/20 bg-amber-400/5 p-3 text-[13px] leading-relaxed text-amber-100/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p>
            Always file on the official website shown on each card, never through a look-alike site. Legal Galaxy does not
            host or change official forms. Coloured badges are Legal Galaxy&apos;s own labels, not official emblems or
            logos. Last reviewed: {FORMS_LAST_REVIEWED}.
          </p>
        </div>

        <section id="official" aria-labelledby="official-heading" className="scroll-mt-28">
          <h2 id="official-heading" className="mb-1 text-2xl font-semibold">Official forms and portals</h2>
          <p className="mb-4 text-[14px] text-gray-400">Issued by Government of India ministries, regulators and statutory bodies.</p>
          <OfficialFormsExplorer />
        </section>

        <section id="templates" aria-labelledby="templates-heading" className="mt-14 scroll-mt-28">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="templates-heading" className="mb-1 text-2xl font-semibold">Legal Galaxy model templates</h2>
              <p className="max-w-3xl text-[14px] text-gray-400">
                Our own drafting to help you prepare internal documents. These are not government forms. Download as
                Word, print or save as PDF, or build a complete tailored version in the Generator.
              </p>
            </div>
            <Link href="/generator" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-400">
              <Wand2 className="h-4 w-4" aria-hidden="true" />
              Open the Generator
            </Link>
          </div>
          <ModelTemplates />
        </section>

        <section className="mt-12 rounded-xl border border-white/10 bg-slate-950/50 p-5 backdrop-blur-sm">
          <h2 className="mb-2 text-lg font-semibold">Looking for the law itself?</h2>
          <p className="mb-4 max-w-3xl text-[14px] text-gray-300">
            Rules, notifications, directions and circulars from MeitY, CERT-In, RBI, SEBI, IRDAI and others are on our
            Guidelines &amp; Circulars page, with links to the official PDFs.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/resources/guidelines" className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-400">
              Guidelines &amp; Circulars
            </Link>
            <Link href="/contact" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              Talk to our team
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
