// app/about/page.tsx
// About Legal Galaxy and the team behind it (Businezexcellence StartX LLP).
// A server component: no client JavaScript, and it sits on the site-wide background.

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Briefcase, CheckCircle, ClipboardCheck, Database, FileText,
  ExternalLink, Globe, Landmark, Map as MapIcon, Newspaper, PenLine, Quote, Rocket, Scale, Shield, ShieldCheck,
  Sparkles, Target, Users,
} from "lucide-react";
import { authors } from "@/data/authors";

const specialties = [
  { icon: Shield, label: "Blockchain and Crypto" },
  { icon: Database, label: "Manufacturing" },
  { icon: Globe, label: "E-Commerce" },
  { icon: Shield, label: "Healthtech" },
  { icon: Briefcase, label: "IT & ITES" },
  { icon: Rocket, label: "Fintech" },
  { icon: Database, label: "SaaS" },
];

const values = [
  { icon: Shield, title: "Trusted Legal Solutions", description: "We provide comprehensive legal services to protect your business interests." },
  { icon: Target, title: "Commitment to Excellence", description: "We are dedicated to delivering high-quality, error-free services with expert opinions." },
  { icon: Users, title: "Client-Centric Approach", description: "We spend quality time with customers, understand and fulfil their needs." },
  { icon: Award, title: "Industry-Specific Advisory", description: "We provide specialized legal advisory tailored to your industry." },
];

const whyChoose = [
  { title: "End-to-end Support", text: "All legal and compliance requirements covered" },
  { title: "Quick & Cost-effective", text: "Efficient solutions at affordable prices" },
  { title: "Error-free Services", text: "Expert opinions with precision and quality" },
  { title: "Industry-specific Advisory", text: "Tailored legal solutions for your sector" },
];

const testimonials = [
  { quote: "Businezexcellence Team has patience, spend quality time with customers, understand and fulfil their needs for all kinds of registrations.", author: "WSP-3.0 MOOC Participant", role: "Client" },
  { quote: "I highly recommend Shilpi's services. She is attentive and patient and thinks outside of the box to resolve issues. As an early-stage company, we have an endless wave of questions. Shilpi has always replied promptly and succinctly.", author: "Early-Stage Company Founder", role: "Client" },
  { quote: "Shilpi is a thorough professional in legal & corporate affairs. She guided and worked on our partnership agreement with perfection.", author: "own2feet Team", role: "Client" },
  { quote: "Shilpi is a smart and highly professional lawyer in India. Her expertise in redlining contracts and attention to detail were invaluable to the success of my company registration.", author: "Company Registration Client", role: "Client" },
];

// What the Legal Galaxy platform offers (all free to use)
const platform = [
  { href: "/scorecard", icon: ClipboardCheck, title: "DPDP Readiness Scorecard", text: "Check how ready your organisation is for the DPDP Act, 2023 and get a gap report." },
  { href: "/generator", icon: FileText, title: "Document Generator", text: "Privacy notices, consent notices, DPAs, breach plans and AI policies, as PDF or Word." },
  { href: "/provisions#all-sections", icon: Landmark, title: "DPDP Act, section by section", text: "Every section of the Act explained in plain English, with official text and FAQs." },
  { href: "/dpdp-rules", icon: Scale, title: "DPDP Rules, 2025", text: "Each rule explained, with commencement dates and what to do before May 2027." },
  { href: "/resources/guides", icon: BookOpen, title: "In-depth guides", text: "Long-form guides on the DPDP Act, GDPR, cross-border transfers, DPIAs and the DPO role." },
  { href: "/insight", icon: Newspaper, title: "Insights", text: "Analysis of new rules, decisions and practical questions on privacy and AI." },
  { href: "/map", icon: MapIcon, title: "Global privacy map", text: "Data protection laws of 90 countries, compared." },
  { href: "/resources/case-studies", icon: Briefcase, title: "Case studies", text: "How organisations approach DPDP compliance in practice." },
];

const card = "rounded-2xl border border-white/15 bg-black/55 backdrop-blur-md";

export default function AboutPage() {
  const shilpi = authors["shilpi-kulshrestha"];
  const team = [authors["vaibhav-pasrija"], authors["rojalin-panda"]];

  return (
    <main className="relative min-h-screen px-4 pt-28 pb-16 text-white md:pt-32">
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link href="/" className="group mb-6 inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Home
        </Link>

        {/* ===== HERO ===== */}
        <header className={`${card} mb-12 p-7 sm:p-10`}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100">
            <Sparkles className="h-4 w-4" /> About Legal Galaxy
          </p>
          <h1 className="text-4xl font-bold md:text-6xl">About Us</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-200">
            We provide trusted Business Legal Solutions for startups and growth-stage ventures. We make things easier for business that leads to higher productivity.
          </p>
          <p className="mt-3 max-w-3xl text-[16px] leading-7 text-gray-300">
            Legal Galaxy is the privacy and AI governance platform of Businezexcellence StartX LLP. It brings together free tools, plain-English explanations of the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025, and expert help from our corporate lawyers and company secretaries.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Organisation", "Businezexcellence StartX LLP"],
              ["Founded", "2021"],
              ["Based in", "India"],
              ["Focus", "DPDP Act & AI governance"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">{k}</dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* ===== FOUNDER ===== */}
        <section aria-labelledby="founder" className={`${card} mb-12 p-6 md:p-8`}>
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <div className="mx-auto shrink-0 md:mx-0">
              <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-emerald-400/30 shadow-2xl shadow-emerald-500/20 md:h-52 md:w-52">
                <Image src="/images/profileoffounder.jpeg" alt="Shilpi Kulshrestha, Founder Partner of Businezexcellence StartX LLP" fill className="object-cover" sizes="208px" priority />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                <Shield className="h-3 w-3" /> Founder Partner
              </p>
              <h2 id="founder" className="text-2xl font-bold md:text-3xl">{shilpi.name}</h2>
              <p className="mt-1 text-sm text-gray-300">BusinezExcellence | Corporate Law &amp; Company Secretary Expert</p>
              <p className="mt-4 text-[15px] leading-7 text-gray-200">{shilpi.bio}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                {["Corporate Law", "Company Secretary", "Business Legal Solutions", ...shilpi.credentials].map((c) => (
                  <span key={c} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-gray-200">{c}</span>
                ))}
              </div>
              {shilpi.experience && (
                <ul className="mt-5 grid gap-2 text-left sm:grid-cols-2">
                  {shilpi.experience.slice(0, 4).map((e) => (
                    <li key={e.org + e.title} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                      <p className="text-[13.5px] font-semibold text-white">{e.org}</p>
                      <p className="text-[12.5px] text-gray-300">{e.title} · {e.period}</p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                <Link href={`/authors/${shilpi.id}`} className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-100">
                  Full profile <ArrowRight className="h-4 w-4" />
                </Link>
                {shilpi.linkedin && (
                  <a href={shilpi.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/[0.12]">
                    <ExternalLink className="h-4 w-4" /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===== TEAM ===== */}
        <section aria-labelledby="team" className="mb-12">
          <h2 id="team" className="mb-5 flex items-center gap-2 text-xl font-semibold">
            <Users className="h-5 w-5 text-emerald-300" /> Our team
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {team.map((m) => (
              <article key={m.id} className={`${card} flex gap-5 p-5`}>
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-emerald-400/30 bg-white/5">
                  {m.image ? (
                    <Image src={m.image} alt={m.name} fill className="object-cover" sizes="80px" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-xl font-bold text-emerald-200">{m.name.split(" ").map((x) => x[0]).join("")}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{m.name}</h3>
                  <p className="text-[13.5px] text-emerald-200">{m.role}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.credentials.map((c) => (
                      <span key={c} className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11.5px] text-gray-200">{c}</span>
                    ))}
                  </div>
                  <Link href={`/authors/${m.id}`} className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-emerald-300 hover:text-emerald-200">
                    Profile and articles <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===== VISION & MISSION ===== */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className={`${card} p-6`}>
            <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15"><Target className="h-5 w-5 text-emerald-300" /></span>
              Our Vision
            </h2>
            <p className="leading-relaxed text-gray-200">
              BusinezExcellence provides a comprehensive legal service to its clients in order to help them solve their most critical problems to protect their business interests.
            </p>
          </section>
          <section className={`${card} p-6`}>
            <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15"><Rocket className="h-5 w-5 text-emerald-300" /></span>
              Our Mission
            </h2>
            <p className="leading-relaxed text-gray-200">Empowering businesses with precision, quality and affordability for seamless legal operations.</p>
          </section>
        </div>

        {/* ===== WHAT LEGAL GALAXY OFFERS ===== */}
        <section aria-labelledby="platform" className="mb-12">
          <h2 id="platform" className="mb-2 flex items-center gap-2 text-xl font-semibold">
            <Sparkles className="h-5 w-5 text-emerald-300" /> What you can do on Legal Galaxy
          </h2>
          <p className="mb-5 text-[15px] text-gray-300">Free tools and explanations for anyone working on DPDP Act compliance.</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {platform.map(({ href, icon: Icon, title, text }) => (
              <Link key={href} href={href} className={`${card} group p-5 transition hover:border-emerald-400/40`}>
                <Icon className="h-5 w-5 text-emerald-300" />
                <h3 className="mt-3 font-semibold group-hover:text-emerald-200">{title}</h3>
                <p className="mt-1 text-[13.5px] leading-5 text-gray-300">{text}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== SPECIALTIES ===== */}
        <section className={`${card} mb-12 p-6 md:p-8`}>
          <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
            <Briefcase className="h-5 w-5 text-emerald-300" /> We Specialise In
          </h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {specialties.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <Icon className="h-4 w-4 text-emerald-300" />
                <span className="text-sm text-gray-200">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== VALUES ===== */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, description }) => (
            <section key={title} className={`${card} p-5`}>
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15"><Icon className="h-5 w-5 text-emerald-300" /></span>
              <h3 className="mb-2 text-[15px] font-semibold">{title}</h3>
              <p className="text-[13.5px] leading-relaxed text-gray-300">{description}</p>
            </section>
          ))}
        </div>

        {/* ===== WHY CHOOSE US ===== */}
        <section className={`${card} mb-12 p-6 md:p-8`}>
          <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
            <CheckCircle className="h-5 w-5 text-emerald-300" /> Why Choose BusinezExcellence
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {whyChoose.map((w) => (
              <div key={w.title} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <div>
                  <h3 className="text-sm font-semibold">{w.title}</h3>
                  <p className="text-[13px] text-gray-300">{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== HOW WE CREATE CONTENT ===== */}
        <section aria-labelledby="editorial" className={`${card} mb-12 p-6 md:p-8`}>
          <h2 id="editorial" className="mb-2 flex items-center gap-2 text-xl font-semibold">
            <PenLine className="h-5 w-5 text-emerald-300" /> How we create our content
          </h2>
          <p className="mb-5 text-[15px] text-gray-300">What you read on Legal Galaxy is written and checked by people who practise in this area.</p>
          <ol className="grid gap-3 md:grid-cols-2">
            {[
              ["Written by our team", "Guides, insights and law pages are written by named authors from Businezexcellence StartX LLP. Each author has a profile page."],
              ["Reviewed by a qualified professional", "Every guide, insight and law page is reviewed by Shilpi Kulshrestha, Company Secretary (ICSI) and LLB."],
              ["Based on official sources", "We work from the official texts: the DPDP Act, 2023, the DPDP Rules, 2025 and government notifications, and we link to them."],
              ["Dated and corrected", "Each page shows when it was last updated. If you spot an error, tell us through the contact page and we will fix it."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-sm font-bold text-emerald-100">{i + 1}</span>
                <div>
                  <h3 className="text-[15px] font-semibold">{t}</h3>
                  <p className="mt-1 text-[13.5px] leading-6 text-gray-300">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-start gap-2 text-[13px] text-gray-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> Our content explains the law for general information. It is not legal advice for your situation.
          </p>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="mb-12">
          <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
            <Quote className="h-5 w-5 text-emerald-300" /> What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.author} className={`${card} p-5`}>
                <blockquote className="mb-3 text-[14.5px] italic leading-7 text-gray-200">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/15"><Users className="h-4 w-4 text-emerald-300" /></span>
                  <span>
                    <span className="block text-xs font-semibold text-white">{t.author}</span>
                    <span className="block text-xs text-gray-400">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ===== CTA ===== */}
        <div className="text-center">
          <div className={`${card} inline-flex flex-col items-center gap-4 px-6 py-5 sm:flex-row`}>
            <span className="text-gray-100">Want to know more about our services?</span>
            <Link href="/contact" className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-2.5 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
