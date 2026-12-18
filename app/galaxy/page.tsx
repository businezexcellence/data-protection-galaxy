"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, Users, Shield, Database, Building, 
  AlertTriangle, Globe, BookOpen, FileText, 
  Sparkles, ChevronRight, Calendar, Clock, 
  Search, Filter, X, MapPin, Orbit, Satellite 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GalaxyJourney from "@/components/galaxy/GalaxyJourney";
import SaturnHero from "@/components/galaxy/SaturnHero";

// ===== PLANET DATA (same) =====
const planets = [
  { 
    id: 'rights', 
    name: 'Rights of Data Principals', 
    icon: Users, 
    path: '/rights',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-500/20',
    borderColor: 'border-blue-500/30',
    description: 'Empowering individuals to control their personal data',
    category: 'Data Rights',
    date: '15 Jul 2026',
    readTime: '5 min read',
    tags: ['Data Rights', 'Privacy'],
    gradient: 'from-blue-500/20 to-blue-600/10',
    author: 'Rojalin Panda',
    excerpt: 'Understanding the fundamental rights of individuals under the DPDP Act 2023...'
  },
  { 
    id: 'obligations', 
    name: 'Obligations of Data Fiduciaries', 
    icon: Shield, 
    path: '/obligations',
    color: 'from-cyan-400 to-cyan-600',
    bgColor: 'bg-cyan-500/20',
    borderColor: 'border-cyan-500/30',
    description: 'Responsible for ensuring compliance with the Act',
    category: 'Compliance',
    date: '14 Jul 2026',
    readTime: '7 min read',
    tags: ['Compliance', 'Fiduciaries'],
    gradient: 'from-cyan-500/20 to-cyan-600/10',
    author: 'Shilpi Kulshrestha',
    excerpt: 'Key obligations and responsibilities of data fiduciaries...'
  },
  { 
    id: 'lawful-processing', 
    name: 'Lawful Processing of Data', 
    icon: Database, 
    path: '/lawful-processing',
    color: 'from-green-400 to-green-600',
    bgColor: 'bg-green-500/20',
    borderColor: 'border-green-500/30',
    description: 'Conditions under which data can be processed',
    category: 'Data Processing',
    date: '13 Jul 2026',
    readTime: '6 min read',
    tags: ['Data Processing', 'Consent'],
    gradient: 'from-green-500/20 to-green-600/10',
    author: 'Shilpi Kulshrestha',
    excerpt: 'Exploring the lawful bases for data processing under the Act...'
  },
  { 
    id: 'board', 
    name: 'Data Protection Board', 
    icon: Building, 
    path: '/board',
    color: 'from-yellow-400 to-yellow-600',
    bgColor: 'bg-yellow-500/20',
    borderColor: 'border-yellow-500/30',
    description: 'The regulatory authority to enforce the Act',
    category: 'Regulatory',
    date: '12 Jul 2026',
    readTime: '4 min read',
    tags: ['Regulatory', 'Board'],
    gradient: 'from-yellow-500/20 to-yellow-600/10',
    author: 'Vaibhav Pasrija',
    excerpt: 'Structure and functions of the Data Protection Board...'
  },
  { 
    id: 'penalties', 
    name: 'Penalties & Offences', 
    icon: AlertTriangle, 
    path: '/penalties',
    color: 'from-red-400 to-red-600',
    bgColor: 'bg-red-500/20',
    borderColor: 'border-red-500/30',
    description: 'Non-compliance can lead to significant penalties',
    category: 'Enforcement',
    date: '11 Jul 2026',
    readTime: '8 min read',
    tags: ['Penalties', 'Offences'],
    gradient: 'from-red-500/20 to-red-600/10',
    author: 'Vaibhav Pasrija',
    excerpt: 'Understanding penalties and offences under the DPDP Act...'
  },
  { 
    id: 'cross-border', 
    name: 'Cross Border Transfer', 
    icon: Globe, 
    path: '/cross-border',
    color: 'from-cyan-400 to-cyan-600',
    bgColor: 'bg-cyan-500/20',
    borderColor: 'border-cyan-500/30',
    description: 'Transfer of personal data under lawful conditions',
    category: 'Global Compliance',
    date: '10 Jul 2026',
    readTime: '6 min read',
    tags: ['Data Transfer', 'Global'],
    gradient: 'from-cyan-500/20 to-cyan-600/10',
    author: 'Shilpi Kulshrestha',
    excerpt: 'Cross-border data transfer mechanisms and compliance...'
  },
  { 
    id: 'resources', 
    name: 'Resources', 
    icon: BookOpen, 
    path: '/resources',
    color: 'from-indigo-400 to-indigo-600',
    bgColor: 'bg-indigo-500/20',
    borderColor: 'border-indigo-500/30',
    description: 'Guidelines, forms, case studies & more',
    category: 'Resources',
    date: '9 Jul 2026',
    readTime: '3 min read',
    tags: ['Resources', 'Guidelines'],
    gradient: 'from-indigo-500/20 to-indigo-600/10',
    author: 'Team BusinezExcellence',
    excerpt: 'Essential resources for data protection compliance...'
  },
  { 
    id: 'provisions', 
    name: 'Key Provisions Overview', 
    icon: FileText, 
    path: '/provisions',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-500/20',
    borderColor: 'border-blue-500/30',
    description: 'Important sections of the Act at a glance',
    category: 'Overview',
    date: '8 Jul 2026',
    readTime: '10 min read',
    tags: ['Provisions', 'Overview'],
    gradient: 'from-blue-500/20 to-blue-600/10',
    author: 'Rojalin Panda',
    excerpt: 'Complete overview of all key provisions of the Act...'
  },
];

// ===== EACH TOPIC'S CELESTIAL BODY =====
// (a small still picture of each planet: public/images/planets/icons/<kind>.webp)
type PlanetKind = "earth" | "jupiter" | "verdant" | "saturn" | "lava" | "neptune" | "amethyst" | "star";
const PLANET_KIND: Record<string, PlanetKind> = {
  rights: "earth",
  obligations: "jupiter",
  "lawful-processing": "verdant",
  board: "saturn",
  penalties: "lava",
  "cross-border": "neptune",
  resources: "amethyst",
  provisions: "star",
};

// ===== CATEGORIES =====
const categories = [
  "All",
  "Data Rights",
  "Compliance",
  "Data Processing",
  "Regulatory",
  "Enforcement",
  "Global Compliance",
  "Resources",
  "Overview"
];

export default function Galaxy() {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const topicsRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // pause the hero's animations while it is scrolled out of view
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-offscreen", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const filteredPlanets = planets.filter(planet => {
    const matchesSearch = planet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          planet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          planet.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          planet.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || 
                           planet.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const uniqueCategories = ["All", ...new Set(planets.map(p => p.category))];

  // when the category changes, bring the results into view (not on first load, not while typing)
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topicsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [selectedCategory]);

  return (
    <main className="min-h-screen text-white relative overflow-x-clip pb-16">
      {/* ===== HERO: editorial layout over the site's space background =====
          Left: heading, intro and actions, then a numbered index of the 8 topics.
          Right: a large HD planet (our own render) with its aura, drifting slowly.
          No background of its own, so it blends with the rest of the site. */}
      <section ref={heroRef} className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-24 md:block md:pt-32">
        {/* the planet */}
        <div className="pointer-events-none absolute -right-[22vw] top-[6svh] -z-10 w-[78vw] opacity-45 md:-right-[4vw] md:top-1/2 md:w-[min(62vw,980px)] md:-translate-y-1/2 md:opacity-95">
          <div className="lg-drift">
            <SaturnHero className="w-full" />
          </div>
        </div>
        {/* soft shade on the text side so the heading always reads well */}
        <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(60% 55% at 22% 48%, rgba(2,10,9,.55), transparent 75%)" }} />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 md:px-8">
          <motion.div
            initial={{ y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-cyan-200/80">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 font-semibold text-cyan-200">
                <Orbit className="h-3.5 w-3.5" />
                Galaxy Explorer
              </span>
              <span className="h-px w-10 bg-cyan-200/40" aria-hidden="true" />
              <span className="font-mono text-white/60">{String(planets.length).padStart(2, "0")} Topics</span>
            </div>

            <h1 className="mt-7 text-[13vw] font-bold leading-[0.92] tracking-[-0.03em] text-white drop-shadow-2xl sm:text-7xl lg:text-[6.5rem]">
              Explore the
              <br />
              Universe
              <span className="mt-4 block text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                <span className="bg-gradient-to-r from-cyan-300 via-emerald-200 to-violet-300 bg-clip-text text-transparent">of DPDP Act 2023 Topics</span>
              </span>
            </h1>

            <div className="mt-7 flex max-w-xl gap-4">
              <span className="mt-1.5 h-12 w-px shrink-0 bg-gradient-to-b from-cyan-300 to-transparent" aria-hidden="true" />
              <p className="text-base text-gray-200 drop-shadow md:text-lg">
                Navigate through the galaxy of data protection — each planet holds essential knowledge
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#topics"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 font-semibold text-[#032b25] shadow-lg shadow-cyan-500/30 transition hover:brightness-110"
              >
                <Satellite className="h-4 w-4" /> Browse all topics
              </a>
              <Link
                href="/scorecard"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 font-medium text-white transition hover:bg-white/15"
              >
                Take the free DPDPA assessment <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* numbered index of the topics */}
          <nav aria-label="DPDP Act topics" className="mt-12 hidden max-w-3xl border-t border-white/10 pt-5 md:block">
            <ol className="grid grid-cols-2 gap-x-10 gap-y-1">
              {planets.map((pl, i) => (
                <li key={pl.id}>
                  <Link
                    href={pl.path}
                    className="group flex items-center gap-4 rounded-lg py-1.5 text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-xs text-cyan-300/70 group-hover:text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-4 bg-white/20 transition-all group-hover:w-8 group-hover:bg-cyan-300" aria-hidden="true" />
                    {pl.name}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-5 z-20 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/60 md:left-8">
          <span className="lg-scrollcue relative h-10 w-px overflow-hidden bg-white/20" aria-hidden="true" />
          Scroll to travel
        </div>
      </section>

      {/* ===== SCROLL JOURNEY: fly past each topic planet ===== */}
      <GalaxyJourney
        stops={planets.map((p) => ({
          id: p.id,
          name: p.name,
          path: p.path,
          category: p.category,
          description: p.description,
          kind: PLANET_KIND[p.id] ?? "earth",
        }))}
      />

      {/* ===== TOPICS ===== */}
      <section id="topics" ref={topicsRef} className="relative px-4 scroll-mt-24">
        <div className="max-w-7xl mx-auto relative z-10">
        {/* Search & Filter */}
        <div className="sticky top-20 md:top-24 z-30 -mx-2 px-2 py-3 mb-6 rounded-2xl bg-[#03100d]/95 border border-white/10 shadow-lg shadow-black/30">
          <div className="flex flex-col md:flex-row md:flex-wrap gap-3">
          <div className="relative md:flex-1 md:min-w-[300px]">
            <input
              type="text"
              placeholder="Search planets..."
              aria-label="Search topics"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-3 pl-12 rounded-xl bg-white/10 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-300/60 transition-all"
            />
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-3.5 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          <div className="hidden md:flex gap-2 flex-wrap items-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#032b25] shadow-lg shadow-cyan-500/30'
                    : 'bg-white/5 border border-white/15 text-gray-300 hover:text-white hover:bg-white/15'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            aria-expanded={isFilterOpen}
            className="md:hidden flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white"
          >
            <Filter className="w-5 h-5" />
            Filter
            <span className="text-xs text-gray-400">({selectedCategory})</span>
          </button>
          </div>

        {/* Mobile Filter Dropdown */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-3 overflow-hidden"
            >
              <div className="flex flex-wrap gap-2">
                {uniqueCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setIsFilterOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#032b25]'
                        : 'bg-white/10 border border-white/20 text-gray-300 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-300 mb-5" aria-live="polite">
          Showing {filteredPlanets.length} of {planets.length} planets
        </div>

        {/* ===== TOPIC CARDS ===== */}
        <motion.div 
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlanets.map((planet, index) => {
              const Icon = planet.icon;
              const isHovered = hoveredPlanet === planet.id;
              
              return (
                <motion.div
                  key={planet.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                  className="group relative"
                  onMouseEnter={() => setHoveredPlanet(planet.id)}
                  onMouseLeave={() => setHoveredPlanet(null)}
                >
                  <Link
                    href={planet.path}
                    className="block h-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                  {/* gradient border that lights up on hover */}
                  <div className="h-full rounded-3xl p-px bg-gradient-to-br from-white/15 via-white/5 to-white/10 group-hover:from-cyan-300/70 group-hover:via-emerald-300/20 group-hover:to-violet-300/60 transition-colors duration-500">
                  <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#06151a]/90 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                    {/* corner glow */}
                    <div className={`pointer-events-none absolute -right-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br ${planet.gradient} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
                      {/* The topic's planet, with its own orbit ring and topic icon */}
                      <div className="relative w-16 h-16">
                        <div className={`absolute -inset-2 rounded-full border border-white/10 transition-transform duration-700 ${isHovered ? 'rotate-180 scale-110' : ''}`} style={{ borderTopColor: 'rgba(94,234,212,.7)' }} />
                        <div data-planet className={`transition-transform duration-500 ${isHovered ? 'scale-110' : ''}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`/images/planets/icons/${PLANET_KIND[planet.id] ?? "earth"}.webp`}
                            alt=""
                            width={240}
                            height={240}
                            loading="lazy"
                            decoding="async"
                            className="pointer-events-none -m-[2.8rem] h-[9.6rem] w-[9.6rem] max-w-none"
                          />
                        </div>
                        <span className={`absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br ${planet.color} ring-2 ring-[#06151a]`}>
                          <Icon className="w-3.5 h-3.5 text-white" />
                        </span>
                      </div>
                      {/* Category Tag */}
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${planet.bgColor} ${planet.borderColor} border`}>
                        {planet.category}
                      </div>
                    </div>
                    
                    {/* Title */}
                    <h3 className="relative z-10 text-xl font-semibold text-white mb-2 group-hover:text-cyan-200 transition-colors duration-300">
                      {planet.name}
                    </h3>
                    
                    {/* Excerpt */}
                    <p className="relative z-10 text-sm text-gray-300 line-clamp-2 mb-4">
                      {planet.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="relative z-10 flex gap-2 mb-4 flex-wrap">
                      {planet.tags.map((tag) => (
                        <span 
                          key={tag}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${planet.bgColor} ${planet.borderColor} border`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Author & Date */}
                    <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-300">
                      <div>
                        <div className="text-gray-200">By {planet.author}</div>
                        <div className="mt-1 flex items-center gap-3 text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {planet.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {planet.readTime}
                          </span>
                        </div>
                      </div>
                      {/* Explore Badge */}
                      <span className="flex items-center gap-1 rounded-full px-3 py-1.5 bg-white/5 border border-white/10 text-cyan-200 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-emerald-400 group-hover:text-[#032b25] group-hover:border-transparent transition-all duration-300 font-medium">
                        Explore <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                  </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredPlanets.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="text-6xl mb-4"
            >
              🪐
            </motion.div>
            <h3 className="text-2xl font-semibold text-gray-300">No planets found</h3>
            <p className="text-gray-400 mt-2">Try adjusting your search or filter</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 px-6 py-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
            >
              Reset filters
            </button>
          </motion.div>
        )}

        {/* ===== NEXT STEP ===== */}
        <div className="mt-16 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#062a24]/90 via-[#0a1f2e]/90 to-[#1b1240]/80 p-8 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-24 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-2">
                <Sparkles className="w-4 h-4" /> Next step
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Not sure where your organisation stands?</h2>
              <p className="text-gray-300 mt-2 max-w-xl">
                Take the free DPDPA Readiness Assessment: 13 questions, an instant score and a category-wise breakdown.
              </p>
            </div>
            <Link
              href="/scorecard"
              className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#032b25] font-semibold shadow-lg shadow-cyan-500/30 hover:brightness-110 transition whitespace-nowrap"
            >
              Start the assessment <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </div>
        </div>
      </section>
    </main>
  );
}
