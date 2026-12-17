"use client";

// app/country/[id]/CountryClient.tsx
// Country page layout: photo hero, key facts strip, "On this page" menu, topic
// coverage, Detailed Guide (with photos between sections) and FAQs.
// The country text comes unchanged from data/countries.ts and data/country-faqs.ts.

import Link from "next/link";
import { useEffect, useState } from "react";
import { Country } from "@/data/countries";
import { CountryFAQ } from "@/data/country-faqs";
import { photoSrc, photoSourceLabel, withUtm, type CountryPhoto } from "@/data/country-visuals";
import { Flag } from "@/components/ui/Flag";

export interface GuideSection {
  id: string;
  title: string;
}

interface CountryClientProps {
  country: Country;
  faqs?: CountryFAQ[];
  /** Detailed Guide HTML with ids on its <h2> headings and photos between sections */
  guideHtml?: string;
  sections?: GuideSection[];
  hero?: CountryPhoto | null;
}

const LEVEL_DOT: Record<string, string> = {
  Comprehensive: "bg-emerald-400",
  Substantial: "bg-teal-300",
  Moderate: "bg-yellow-400",
  Limited: "bg-orange-400",
  None: "bg-rose-400",
};

const STATUS_BAR: Record<string, string> = {
  Addressed: "bg-emerald-400",
  Partial: "bg-yellow-400",
  None: "bg-rose-400",
};

export default function CountryClient({
  country,
  faqs = [],
  guideHtml,
  sections = [],
  hero,
}: CountryClientProps) {
  const addressed = country.topics.filter((t) => t.status === "Addressed");
  const partial = country.topics.filter((t) => t.status === "Partial");
  const none = country.topics.filter((t) => t.status === "None");
  const total = country.topics.length;
  const html = guideHtml ?? country.detailedContent;

  // Left menu: highlight the section being read.
  const menu: GuideSection[] = [
    { id: "overview", title: "Overview" },
    { id: "topic-coverage", title: "Topic coverage" },
    ...sections,
    ...(faqs.length > 0 ? [{ id: "faqs", title: "Frequently asked questions" }] : []),
  ];
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const els = menu
      .map((m) => document.getElementById(m.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target.id);
        if (seen.length > 0) setActive(seen[0]);
      },
      { rootMargin: "-15% 0px -75% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country.id]);

  const coverage = [
    { label: "Addressed", items: addressed, bar: "border-emerald-400" },
    { label: "Partly addressed", items: partial, bar: "border-yellow-400" },
    { label: "Not addressed", items: none, bar: "border-rose-400" },
  ];

  return (
    <main className="country-page relative min-h-screen pb-12 text-white">
      {/* ===== PDF PROFESSIONAL LETTERHEAD (Only visible in Print) ===== */}
      <div className="hidden print:block text-black mb-8 border-b-2 border-gray-300 pb-4">
        <div className="flex items-center justify-between">
          
          {/* Left Side: Logo & Name */}
          <div className="flex items-center gap-4">
            <img src="/images/logo.png" alt="Legal Galaxy Logo" className="w-14 h-14 object-contain rounded-full" />
            <div>
              <p className="text-2xl font-bold text-black m-0">Legal Galaxy</p>
              <p className="text-sm text-gray-600 m-0">Privacy & AI Governance</p>
            </div>
          </div>

          {/* Right Side: Icons & Contact Info */}
          <div className="flex flex-col items-end justify-center gap-2">
            
            {/* Top Row: Social Icons */}
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#E1306C" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </div>

            {/* Bottom Row: Text Info */}
            <div className="flex items-center gap-4 text-xs text-black font-medium">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="#0ea5e9" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +91 8800138008
              </span>
              <span className="text-gray-400">|</span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="#0ea5e9" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                shilpi.kulshrestha@businezexcellence.com
              </span>
            </div>

          </div>
        </div>
      </div>

      {/* ===== HERO ===== */}
      <header className="relative flex min-h-[460px] items-end overflow-hidden md:min-h-[600px] print:hidden">
        {hero && hero.fit === "contain" && (
          // Whole photo visible: a blurred copy fills the header background and the
          // photo itself is shown uncropped above the country name (below).
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoSrc(hero, 1920)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
        )}
        {hero && hero.fit !== "contain" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoSrc(hero, 1920)}
            srcSet={`${photoSrc(hero, 800)} 800w, ${photoSrc(hero, 1280)} 1280w, ${photoSrc(hero, 1920)} 1920w`}
            sizes="100vw"
            alt={hero.alt}
            width={1920}
            height={800}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-[#03100d]" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1328px] flex-col gap-8 px-4 pb-10 pt-32 sm:px-8 md:pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {hero && hero.fit === "contain" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoSrc(hero, 1920)}
                alt={hero.alt}
                fetchPriority="high"
                className="mb-8 block max-h-[480px] w-auto max-w-full rounded-lg object-contain shadow-2xl shadow-black/50"
              />
            )}
            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-cyan-300">
              <Link href="/map" className="hover:text-white">Privacy map</Link>
              <span className="mx-2 text-gray-400">/</span>
              <span>{country.region}</span>
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-gray-200">{country.name}</span>
            </nav>
            <h1 className="font-[family-name:var(--font-guide-serif)] text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-[124px]">
              {!hero && <Flag emoji={country.flag} className="mr-4 !align-middle text-5xl md:text-6xl" />}
              {country.name}
            </h1>
            <p className="mt-4 text-xl font-light text-gray-200 md:text-2xl">{country.lawName}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => window.print()}
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm text-white transition hover:border-white/60 hover:bg-white/10"
            >
              Print report
            </button>
            <Link
              href="/compare"
              className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#032018] transition hover:bg-cyan-300"
            >
              Compare with India&apos;s DPDP Act
            </Link>
          </div>
        </div>
        {hero && (
          <p className="absolute right-4 top-24 z-10 rounded-md bg-black/50 px-2.5 py-1 text-[11px] text-gray-200 sm:right-8">
            {hero.caption} · Photo by{" "}
            <a href={withUtm(hero.photographerUrl)} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
              {hero.photographer}
            </a>{" "}
            on{" "}
            <a href={withUtm(hero.photoPage)} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
              {photoSourceLabel(hero)}
            </a>
          </p>
        )}
      </header>

      {/* Print-only title (the hero is hidden in print) */}
      <div className="hidden print:block">
        <h1 className="text-3xl font-bold"><Flag emoji={country.flag} className="mr-2" />{country.name}</h1>
        <p className="text-lg">{country.lawName}</p>
      </div>

      <div className="mx-auto max-w-[1328px] px-4 sm:px-8">
        {/* ===== KEY FACTS ===== */}
        <section aria-label="Key facts" className="grid grid-cols-1 border-y border-cyan-200/15 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_0.8fr_1.3fr]">
          <div className="border-b border-cyan-200/15 py-6 sm:border-r sm:pr-7 lg:border-b-0">
            <p className="mb-2 text-xs text-gray-400">Main law</p>
            <p className="text-lg leading-snug">{country.lawName}</p>
          </div>
          <div className="border-b border-cyan-200/15 py-6 sm:pl-7 lg:border-b-0 lg:border-r lg:pr-7">
            <p className="mb-2 text-xs text-gray-400">Regulator</p>
            <p className="text-lg leading-snug">{country.authority}</p>
          </div>
          <div className="border-b border-cyan-200/15 py-6 sm:border-b-0 sm:border-r sm:pr-7 lg:pl-7">
            <p className="mb-2 text-xs text-gray-400">Protection level</p>
            <p className="flex items-center gap-2 text-lg">
              <span className={`h-2.5 w-2.5 rounded-full ${LEVEL_DOT[country.level] ?? "bg-gray-400"}`} />
              {country.level}
            </p>
          </div>
          <div className="py-6 sm:pl-7">
            <p className="mb-2 text-xs text-gray-400">Topics addressed in our tracker</p>
            <p className="flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-guide-serif)] text-4xl font-semibold leading-none text-cyan-400">{addressed.length}</span>
              <span className="text-sm text-gray-400">
                of {total} · {partial.length} partial · {none.length} not addressed
              </span>
            </p>
            <div className="mt-3 flex gap-1" aria-hidden="true">
              {country.topics.map((t, i) => (
                <span key={i} className={`h-2 flex-1 rounded-sm ${STATUS_BAR[t.status]}`} />
              ))}
            </div>
          </div>
        </section>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[230px_minmax(0,780px)] lg:gap-20 xl:gap-24">
          {/* ===== ON THIS PAGE ===== */}
          <aside className="hidden lg:block print:hidden">
            <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
              <p className="mb-3 text-xs text-gray-400">On this page</p>
              {menu.map((m, i) => (
                <div key={m.id}>
                  {i === 2 && sections.length > 0 && <p className="mb-3 mt-7 text-xs text-gray-400">Detailed guide</p>}
                  {m.id === "faqs" && <div className="mt-7" />}
                  <a
                    href={`#${m.id}`}
                    className={`block border-l-2 py-2 pl-3.5 text-sm leading-snug transition-colors ${
                      active === m.id ? "border-cyan-400 text-white" : "border-cyan-200/15 text-gray-400 hover:text-white"
                    }`}
                  >
                    {m.title}
                  </a>
                </div>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">
            {/* ===== OVERVIEW ===== */}
            <p
              id="overview"
              className="country-lead mb-16 scroll-mt-28 font-[family-name:var(--font-guide-serif)] text-2xl leading-relaxed text-gray-50 md:text-[29px] md:leading-[1.45]"
            >
              {country.overview}
            </p>

            {/* ===== TOPIC COVERAGE ===== */}
            <section id="topic-coverage" className="mb-20 scroll-mt-28">
              <h2 className="font-[family-name:var(--font-guide-serif)] text-3xl font-semibold tracking-tight md:text-4xl">
                How {country.name}&apos;s law covers our {total} topics
              </h2>
              <p className="mb-7 mt-2 text-gray-400">The topics we track for every country on the privacy map.</p>
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-[1.4fr_1fr_1fr]">
                {coverage.map((col) => (
                  <div key={col.label} className={`border-t-[3px] pt-3.5 ${col.bar}`}>
                    <h3 className="mb-3 flex items-baseline justify-between text-sm font-semibold">
                      {col.label}
                      <span className="font-[family-name:var(--font-guide-serif)] text-2xl">{col.items.length}</span>
                    </h3>
                    <ul>
                      {col.items.length === 0 ? (
                        <li className="py-2 text-sm italic text-gray-500">None</li>
                      ) : (
                        col.items.map((t) => (
                          <li key={t.title} className="border-b border-cyan-200/15 py-2 text-[15px] text-gray-200">
                            {t.title}
                          </li>
                        ))
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== DETAILED GUIDE ===== */}
            {html && (
              <section aria-labelledby="detailed-guide">
                <h2 id="detailed-guide" className="font-[family-name:var(--font-guide-serif)] text-3xl font-semibold tracking-tight md:text-4xl">
                  Detailed guide
                </h2>
                <p className="mt-2 text-gray-400">{country.lawName}, section by section.</p>
                <div className="country-guide country-content" dangerouslySetInnerHTML={{ __html: html }} />
              </section>
            )}

            {/* ===== FAQs ===== */}
            {faqs.length > 0 && (
              <section id="faqs" className="mt-24 scroll-mt-28 page-break-inside-avoid">
                <h2 className="mb-4 font-[family-name:var(--font-guide-serif)] text-3xl font-semibold tracking-tight md:text-4xl">
                  Frequently asked questions
                </h2>
                {faqs.map((faq, i) => (
                  <details key={i} open className="group border-t border-cyan-200/15 py-6 last:border-b">
                    <summary className="flex cursor-pointer list-none justify-between gap-5 font-[family-name:var(--font-guide-serif)] text-xl text-white md:text-[23px]">
                      {faq.q}
                      <span aria-hidden="true" className="font-sans text-cyan-400 group-open:hidden">+</span>
                      <span aria-hidden="true" className="hidden font-sans text-cyan-400 group-open:inline">−</span>
                    </summary>
                    <p className="mt-3.5 text-base leading-relaxed text-gray-300 md:text-[16.5px]">{faq.a}</p>
                  </details>
                ))}
              </section>
            )}
          </div>
        </div>
      </div>

      {/* ===== CUSTOM PRINT FOOTER (Only visible in PDF) ===== */}
      <div className="hidden print:block mt-12 pt-6 border-t border-gray-300 w-full text-center">
        
        {/* Text Section (Black color as requested) */}
        <div className="text-black mb-4">
          <p className="m-0 text-[10pt] font-semibold">
            &copy; {new Date().getFullYear()} Legal Galaxy | Powered by BusinezExcellence StartX LLP
          </p>
          <p className="m-0 text-[9pt] text-gray-700 italic mt-1">
            This content is for educational/informational purposes only and does not constitute legal advice.
          </p>
          <p className="m-0 text-[9pt] text-gray-700 mt-1">
            Data Privacy Contact: <a href="mailto:shilpi.kulshrestha@businezexcellence.com" className="text-blue-600 underline">shilpi.kulshrestha@businezexcellence.com</a>
          </p>
        </div>

        
                        {/* Colorful Icons Section (Same as website) */}
        <div className="flex items-center justify-center gap-4 mt-6">
          
          {/* LinkedIn */}
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>

          {/* Twitter */}
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#1DA1F2" d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>

          {/* YouTube */}
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>

          {/* Instagram */}
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#E1306C" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
          </svg>

          {/* Facebook */}
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>

          {/* WhatsApp */}
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>
        </div>
    </main>
  );
}
