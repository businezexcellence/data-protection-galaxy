"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import { 
  ArrowLeft, Users, Shield, Database, Building, 
  AlertTriangle, Globe, BookOpen, FileText, 
  Sparkles, ChevronRight, Calendar, Clock, 
  Search, Filter, X, MapPin, Orbit, Satellite 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GalaxyOrbit from "@/components/galaxy/GalaxyOrbit";
import GalaxySpiral, { GalaxyDisk } from "@/components/galaxy/GalaxySpiral";
import Planet, { type PlanetKind } from "@/components/galaxy/Planet";
import WarpOverlay, { warpOnClick } from "@/components/galaxy/WarpTravel";
import SpaceScene, { type SceneBody } from "@/components/galaxy/SpaceScene";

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

// ===== THE 3D STAR SYSTEM IN THE HERO (the sun in the middle is the DPDP Act) =====
const SCENE_BODIES: SceneBody[] = [
  { id: "penalties", name: "Penalties & Offences", path: "/penalties", type: "lava", radius: 0.45, orbit: 3.6, speed: 0.06, phase: 0.4, tilt: 0.2 },
  { id: "provisions", name: "Key Provisions Overview", path: "/provisions", type: "star", radius: 0.5, orbit: 5.4, speed: 0.036, phase: 2.6, incl: 0.12 },
  { id: "resources", name: "Resources", path: "/resources", type: "moon", radius: 0.36, orbit: 7.0, speed: 0.028, phase: 4.4, tilt: 0.1 },
  { id: "rights", name: "Rights of Data Principals", path: "/rights", type: "earth", radius: 0.58, orbit: 8.4, speed: 0.022, phase: 1.2, tilt: 0.41 },
  { id: "lawful-processing", name: "Lawful Processing of Data", path: "/lawful-processing", type: "verdant", radius: 0.52, orbit: 9.8, speed: 0.016, phase: 3.5, tilt: -0.3 },
  { id: "obligations", name: "Obligations of Data Fiduciaries", path: "/obligations", type: "gas", radius: 1.05, orbit: 11.6, speed: 0.012, phase: 5.4, tilt: 0.05 },
  { id: "board", name: "Data Protection Board", path: "/board", type: "ringed", radius: 0.78, orbit: 13.6, speed: 0.009, phase: 0.2, tilt: -0.45 },
  { id: "cross-border", name: "Cross Border Transfer", path: "/cross-border", type: "ice", radius: 0.62, orbit: 15.4, speed: 0.007, phase: 2.0, tilt: 0.5 },
];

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
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [travelling, setTravelling] = useState(false);

  // depth: the galaxy and its planets drift a little against the stars as the mouse moves
  const onHeroMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !parallaxRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    parallaxRef.current.style.transform = `translate3d(${(-x * 22).toFixed(1)}px, ${(-y * 14).toFixed(1)}px, 0)`;
  };
  const onHeroLeave = () => {
    if (parallaxRef.current) parallaxRef.current.style.transform = "";
  };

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
  const orbitPlanets = useMemo(() => planets.map(({ id, name, path, icon }) => ({ id, name, path, icon, kind: PLANET_KIND[id] })), []);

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
    <main className="min-h-screen text-white relative overflow-hidden pb-16">
      {/* ===== HERO: rotating galaxy with the topic planets ===== */}
      <WarpOverlay />
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        {/* Real-time 3D space (WebGL). Without WebGL it shows the 2D galaxy instead. */}
        <div className="absolute inset-0 -z-0">
          <SpaceScene
            bodies={SCENE_BODIES}
            onTravelStart={() => setTravelling(true)}
            fallback={
              <div
                className="absolute inset-0"
                onPointerMove={onHeroMove}
                onPointerLeave={onHeroLeave}
              >
                <GalaxySpiral className="-z-10" />
                <div className="absolute inset-x-0 bottom-4 px-4">
                  {/* Interactive galaxy: every planet links to its topic */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.25 }}
                    className="relative z-0 mt-2"
                  >
                    <div ref={parallaxRef} className="transition-transform duration-700 ease-out">
                    <GalaxyOrbit
                      core="glass"
                      background={<GalaxyDisk size="max(115%, 560px)" />}
                      planets={orbitPlanets}
                      className="mx-auto w-full max-w-5xl"
                    />
                    </div>
                    <p className="relative z-20 text-center text-xs text-gray-200 -mt-1 drop-shadow">Click a planet to open the topic. Hover over the galaxy to pause it.</p>
                  </motion.div>
                </div>
              </div>
            }
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#03100d]" />

        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 pt-28 md:pt-32 pointer-events-none">
          {/* Header */}
          <motion.div 
            initial={{ y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`relative z-20 text-center pointer-events-none transition-opacity duration-500 ${travelling ? "opacity-0" : "opacity-100"}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-semibold text-cyan-300 mb-5">
              <Orbit className="w-4 h-4" />
              Galaxy Explorer
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl mb-4 tracking-tight">
              Explore the Universe
              <span className="block mt-2 text-2xl md:text-4xl font-semibold bg-gradient-to-r from-cyan-300 via-emerald-200 to-violet-300 bg-clip-text text-transparent">
                of DPDP Act 2023 Topics
              </span>
            </h1>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto drop-shadow-lg">
              Navigate through the galaxy of data protection — each planet holds essential knowledge
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#topics"
                style={{ pointerEvents: "auto" }}
                className="inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#032b25] font-semibold shadow-lg shadow-cyan-500/30 hover:brightness-110 transition"
              >
                <Satellite className="w-4 h-4" /> Browse all topics
              </a>
              <Link
                href="/scorecard"
                style={{ pointerEvents: "auto" }}
                className="inline-flex items-center gap-2 px-6 min-h-[46px] rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white font-medium hover:bg-white/20 transition"
              >
                Take the free DPDPA assessment <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

        </div>
        <p className={`pointer-events-none absolute inset-x-0 bottom-6 z-20 text-center text-xs text-gray-200 drop-shadow transition-opacity ${travelling ? "opacity-0" : "opacity-100"}`}>
          Click or tap a planet to travel there.
        </p>
      </section>

      {/* ===== TOPICS ===== */}
      <section id="topics" ref={topicsRef} className="relative px-4 scroll-mt-24">
        <div className="max-w-7xl mx-auto relative z-10">
        {/* Search & Filter */}
        <div className="sticky top-20 md:top-24 z-30 -mx-2 px-2 py-3 mb-6 rounded-2xl bg-[#03100d]/80 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/30">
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
                    onClick={(e) => warpOnClick(e, { path: planet.path, name: planet.name, kind: PLANET_KIND[planet.id] ?? "earth" }, e.currentTarget.querySelector<HTMLElement>("[data-planet]"))}
                    className="block h-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                  {/* gradient border that lights up on hover */}
                  <div className="h-full rounded-3xl p-px bg-gradient-to-br from-white/15 via-white/5 to-white/10 group-hover:from-cyan-300/70 group-hover:via-emerald-300/20 group-hover:to-violet-300/60 transition-colors duration-500">
                  <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#06151a]/85 backdrop-blur-sm p-6 transition-transform duration-500 group-hover:-translate-y-1">
                    {/* corner glow */}
                    <div className={`pointer-events-none absolute -right-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br ${planet.gradient} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
                      {/* The topic's planet, with its own orbit ring and topic icon */}
                      <div className="relative w-16 h-16">
                        <div className={`absolute -inset-2 rounded-full border border-white/10 transition-transform duration-700 ${isHovered ? 'rotate-180 scale-110' : ''}`} style={{ borderTopColor: 'rgba(94,234,212,.7)' }} />
                        <div data-planet className={`transition-transform duration-500 ${isHovered ? 'scale-110' : ''}`}>
                          <Planet kind={PLANET_KIND[planet.id] ?? "earth"} size="4rem" every={2} />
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
