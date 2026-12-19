"use client";
import { insightsData } from "@/data/insights";
import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  User,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Globe,
  Shield,
  Database,
  Scale,
  Users,
  Building,
  type LucideIcon,
} from "lucide-react";
import type { Insight } from "@/data/insights";
import CategoryOrbit, { planetSrc, type OrbitStop } from "@/components/insight/CategoryOrbit";

// ===== ICON MAP (TOP pe — TDZ fix) =====
const iconMap: Record<string, LucideIcon> = {
  Shield,
  Globe,
  Users,
  Building,
  Database,
  Scale,
  BookOpen,
};

// ===== CATEGORIES =====
type Category = {
  id: string;
  label: string;
  icon: LucideIcon;
};

const categories: Category[] = [
  { id: "all", label: "All Insights", icon: BookOpen },
  { id: "DPDP Act", label: "DPDP Act", icon: Shield },
  { id: "GDPR", label: "GDPR", icon: Globe },
  { id: "Cross-Border", label: "Cross-Border", icon: Globe },
  { id: "Data Rights", label: "Data Rights", icon: Users },
  { id: "Compliance", label: "Compliance", icon: Building },
  { id: "Sector-Specific", label: "Sector-Specific", icon: Database },
  { id: "AI & Automation", label: "AI & Automation", icon: Scale },
  { id: "International", label: "International", icon: Globe },
];

// Each category is a planet (our own HD renders in /public/images/insight-planets)
const CATEGORY_PLANET: Record<string, string> = {
  all: "fire",
  "DPDP Act": "magenta",
  GDPR: "neon",
  "Cross-Border": "ocean",
  "Data Rights": "coral",
  Compliance: "ice",
  "Sector-Specific": "metal",
  "AI & Automation": "mint",
  International: "magma",
};
const planetOf = (category: string) => CATEGORY_PLANET[category] ?? "fire";

// ===== INSIGHT CARD =====
interface InsightCardProps {
  insight: Insight;
  index: number;
}

const InsightCard = ({ insight, index }: InsightCardProps) => {
  const Icon = iconMap[insight.categoryIcon] || Shield;
  const planet = planetOf(insight.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 5) * 0.04 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f1f]/70 transition-colors duration-300 hover:border-emerald-300/40"
    >
      {/* the category planet, peeking in from the corner */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/insight-planets/${planet}-240.webp`}
        alt=""
        width={240}
        height={240}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 opacity-90 transition-transform duration-700 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:rotate-12 group-hover:scale-110"
      />
      <Link href={`/insight/${insight.slug}`} className="relative flex h-full flex-col p-6 pt-7">
      {/* Category Tag */}
      <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs font-semibold text-emerald-100">
        <Icon className="w-3.5 h-3.5" />
        {insight.category}
      </div>

      {/* Title */}
      <h3 className="mb-3 pr-16 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-emerald-100">
        {insight.title}
      </h3>

      {/* Excerpt */}
      <p className="text-sm text-gray-300 leading-relaxed mb-5 line-clamp-3">
        {insight.excerpt}
      </p>

      {/* Author & Date */}
      <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-xs text-gray-300">
        <span className="flex items-center gap-1.5">
          <User className="w-3.5 h-3.5" />
          {insight.author}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {insight.date}
        </span>
      </div>
      </Link>
    </motion.div>
  );
};

// ===== PAGINATION =====
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const pages: number[] = [];
  const maxVisible = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);

  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={`p-2 rounded-lg transition-all ${
          currentPage === 1
            ? "text-gray-600 cursor-not-allowed"
            : "text-gray-400 hover:text-white hover:bg-white/10"
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            currentPage === page
              ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-lg shadow-emerald-500/25"
              : "text-gray-400 hover:text-white hover:bg-white/10"
          }`}
        >
          {page}
        </button>
      ))}

      {endPage < totalPages && (
        <>
          <span className="text-gray-600">...</span>
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={`p-2 rounded-lg transition-all ${
          currentPage === totalPages
            ? "text-gray-600 cursor-not-allowed"
            : "text-gray-400 hover:text-white hover:bg-white/10"
        }`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

// ===== HERO PLANETS (three depths; they drift apart as you scroll) =====
const HeroPlanets = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(box.querySelectorAll("[data-depth]")) as HTMLElement[];
    let raf = 0;
    let on = true;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate3d(0, ${(-y * d).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (on && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      box.closest("section")?.toggleAttribute("data-offscreen", !on);
    });
    io.observe(box);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {/* big magenta giant, far right */}
      <div data-depth="0.12" className="absolute -right-[38vw] top-16 w-[80vw] opacity-40 md:-right-[8vw] md:-top-[6vw] md:w-[min(36vw,560px)] md:opacity-90">
        <div className="lg-float-slow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...planetSrc("magenta")} sizes="(min-width: 768px) 36vw, 80vw" alt="" width={1000} height={1000} fetchPriority="high" decoding="async" className="h-auto w-full" />
        </div>
      </div>
      {/* neon ringed planet, nearer */}
      <div data-depth="0.3" className="absolute right-[27vw] top-[150px] hidden w-[min(12vw,190px)] lg:block">
        <div className="lg-float">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...planetSrc("neon")} sizes="12vw" alt="" width={1000} height={1000} decoding="async" className="h-auto w-full" />
        </div>
      </div>
      {/* small mint moon, nearest */}
      <div data-depth="0.5" className="absolute right-[4vw] top-24 hidden w-[min(6vw,96px)] md:block md:right-[33vw]">
        <div className="lg-float-fast">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...planetSrc("mint")} sizes="(min-width: 768px) 8vw, 22vw" alt="" width={600} height={600} decoding="async" className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
};

// ===== MAIN PAGE =====
export default function InsightClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const filteredInsights =
    selectedCategory === "all"
      ? insightsData
      : insightsData.filter((item) => item.category === selectedCategory);

  const totalPages = Math.ceil(filteredInsights.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentInsights = filteredInsights.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  // the orbit: one planet per category, with its count and latest two articles
  const orbitStops: OrbitStop[] = useMemo(
    () =>
      categories
        .filter((c) => c.id !== "all")
        .map((c) => {
          const items = insightsData.filter((i) => i.category === c.id);
          return {
            id: c.id,
            label: c.label,
            planet: planetOf(c.id),
            count: items.length,
            latest: items.slice(0, 2).map((i) => ({ title: i.title, slug: i.slug, date: i.date })),
          };
        })
        .filter((c) => c.count > 0),
    []
  );

  const gridRef = useRef<HTMLDivElement>(null);
  const pickFromOrbit = (id: string) => {
    handleCategoryChange(id);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen text-white relative overflow-x-clip pb-16">
      {/* ===== HERO ===== compact, so the insight cards are visible straight away (the site's space photo shows through) */}
      <section className="relative isolate overflow-hidden pt-24 pb-5 md:pt-28 md:pb-6">
        <HeroPlanets />
        <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(60% 80% at 22% 50%, rgba(5,6,20,.55), transparent 75%)" }} />
        <div className="max-w-7xl mx-auto w-full relative z-10 px-4">
        <div className="flex items-start gap-4 mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </div>

        <motion.div
          initial={{ y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 text-sm font-semibold text-emerald-100">
              <BookOpen className="w-4 h-4" />
              Latest Insights
            </div>
            <span className="h-px w-10 bg-white/25" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/60">
              {insightsData.length} insights · {orbitStops.length} categories
            </span>
          </div>
          <h1 className="mt-3 text-5xl font-bold leading-none tracking-[-0.03em] text-white drop-shadow-2xl md:text-6xl">
            Insights
          </h1>
          <p className="mt-3 text-gray-200 text-base md:text-lg drop-shadow-lg">
            In-depth analysis and practical guidance on India&apos;s Digital Personal Data Protection Act,
            GDPR, cross-border transfers and global privacy law &mdash; from the data-privacy team at Legal Galaxy.
          </p>
        </motion.div>
        </div>
      </section>

      {/* ===== ALL INSIGHTS ===== */}
      <div id="all-insights-grid" ref={gridRef} className="max-w-7xl mx-auto relative z-10 px-4 pt-2 scroll-mt-24">
        {/* ===== CATEGORY FILTERS ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                aria-pressed={isActive}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap pl-1.5 pr-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-black/35 border border-white/15 text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/insight-planets/${planetOf(category.id)}-240.webp`} alt="" width={24} height={24} loading="lazy" className="h-6 w-6" />
                {category.label}
              </button>
            );
          })}
        </motion.div>

        {/* ===== RESULTS COUNT ===== */}
        <div className="text-sm text-gray-300 mb-6">
          Showing {currentInsights.length} of {filteredInsights.length} insights
        </div>

        {/* ===== INSIGHTS GRID ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} index={currentInsights.indexOf(insight)} />
          ))}
        </div>

        {/* ===== NO RESULTS ===== */}
        {currentInsights.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-semibold text-gray-300">
              No insights found
            </h3>
            <p className="text-gray-500 mt-2">Try selecting a different category</p>
          </div>
        )}

        {/* ===== PAGINATION ===== */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}

      </div>

      {/* ===== CATEGORY ORBIT (scroll animation), after the articles ===== */}
      <CategoryOrbit stops={orbitStops} onPick={pickFromOrbit} />

      <div className="max-w-7xl mx-auto relative z-10 px-4">
        {/* ===== CTA / MESSAGE US ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 px-6 py-4 rounded-2xl bg-black/35 border border-white/15">
            <span className="text-gray-200">Have questions about data protection?</span>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-medium hover:scale-105 transition-all shadow-lg shadow-emerald-500/25"
            >
              Message Us
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}