"use client";

// app/contact/page.tsx
// Contact Legal Galaxy: real contact details, the right channel for each kind of request,
// and a business enquiry form (sent through /api/lead-capture, source "contact").
// Sits on the site-wide background; no animation library.

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Check, ChevronDown, ClipboardCheck, Clock, FileText, Mail, MessageCircle, Phone, ShieldCheck,
  Sparkles, UserCheck, Scale,
} from "lucide-react";
import { ConsentCheckbox } from "@/components/ui/ConsentCheckbox";
import { CONTACT_FAQS } from "./faqs";

const EMAIL = "shilpi.kulshrestha@businezexcellence.com";
const PHONE_DISPLAY = "+91 8800138008";
const PHONE_LINK = "+918800138008";

const INTERESTS = [
  "DPDP Compliance",
  "GDPR Compliance",
  "AI Governance",
  "Privacy Policy",
  "DPIA & Audits",
  "Training & Awareness",
  "Certification Support",
];

const card = "rounded-2xl border border-white/15 bg-black/55 backdrop-blur-md";

function Field({ id, label, value, onChange, placeholder, type = "text", required = false, autoComplete }: {
  id: string; label: string; value: string; onChange: (value: string) => void; placeholder: string; type?: string; required?: boolean; autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-gray-100">
        {label} {required ? <span className="text-emerald-300">*</span> : <span className="font-normal text-gray-400">(optional)</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-white/20 bg-black/40 px-4 py-3.5 text-[15px] text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
      />
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", designation: "", requirement: "" });
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const updateField = (key: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  const toggleInterest = (interest: string) =>
    setSelectedInterests((prev) => (prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (!form.name.trim()) return setError("Please enter your name.");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Please enter a valid email address.");
    if (!form.phone.trim() || !/^\+?[0-9]{10,15}$/.test(form.phone.replace(/[\s-]/g, ""))) return setError("Please enter a valid phone number.");
    if (!form.requirement.trim()) return setError("Please tell us briefly about your requirement.");
    if (selectedInterests.length === 0) return setError("Please select at least one area you need help with.");
    if (!consent) return setError("Please agree to the Consent Notice and Privacy Policy to proceed.");

    try {
      setLoading(true);
      const response = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), company: form.company.trim(),
          orgName: form.company.trim(), designation: form.designation.trim(), requirement: form.requirement.trim(),
          interests: selectedInterests, source: "contact", consent, consentTimestamp: new Date().toISOString(),
        }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok || json.success === false) {
        if (json.detail) console.error("Contact form error:", json.detail);
        throw new Error(json.message || "Unable to submit the form.");
      }
      setSuccess("Thank you. Your requirement has been received. Our team will get in touch shortly.");
      setForm({ name: "", email: "", phone: "", company: "", designation: "", requirement: "" });
      setSelectedInterests([]);
      setConsent(false);
    } catch {
      setError(`Something went wrong while submitting. Please try again, or email us at ${EMAIL}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen text-white selection:bg-emerald-400/30">
      {/* ===== HERO ===== */}
      <section className="relative mx-auto max-w-7xl px-5 pb-14 pt-[120px] sm:px-8 lg:px-10 lg:pt-[150px]">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-semibold text-emerald-100">
              <Sparkles size={16} /> Let&apos;s talk about your compliance goals
            </p>
            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              Let&apos;s make <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">privacy operational.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200">
              Tell us where your organization is today. We&apos;ll help you identify the right compliance, privacy, and AI governance path without turning it into another complicated project.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact-form" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110">
                Send us your requirement <ArrowRight className="h-4 w-4" />
              </a>
              <a href={`https://wa.me/918800138008`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3 font-semibold text-white transition hover:bg-white/[0.12]">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
          </div>

          {/* contact details */}
          <aside aria-label="Contact details" className={`${card} p-6 sm:p-7`}>
            <h2 className="text-lg font-semibold">Reach us directly</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${EMAIL}`} className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-emerald-400/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15"><Mail className="h-5 w-5 text-emerald-300" /></span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Email</span>
                    <span className="block break-all text-[14.5px] font-medium text-white group-hover:text-emerald-200">{EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_LINK}`} className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-emerald-400/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15"><Phone className="h-5 w-5 text-emerald-300" /></span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Call or WhatsApp</span>
                    <span className="block text-[14.5px] font-medium text-white group-hover:text-emerald-200">{PHONE_DISPLAY}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15"><Clock className="h-5 w-5 text-emerald-300" /></span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Working hours</span>
                  <span className="block text-[14.5px] font-medium text-white">Monday to Friday, 10:00 AM – 6:00 PM IST</span>
                  <span className="block text-[13px] text-gray-300">We usually respond to all business enquiries within 1 business day.</span>
                </span>
              </li>
            </ul>
            <p className="mt-5 text-[13px] text-gray-400">Follow us</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                ["LinkedIn", "https://www.linkedin.com/company/businezexcellence-com/"],
                ["Instagram", "https://www.instagram.com/businezexcellence/"],
                ["YouTube", "https://www.youtube.com/@businezexcellence"],
              ].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[13px] text-gray-200 transition hover:border-emerald-400/40 hover:text-white">
                  {label}
                </a>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* ===== RIGHT CHANNEL ===== */}
      <section aria-labelledby="channels" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <h2 id="channels" className="text-2xl font-bold">Choose the right place for your request</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "#contact-form", icon: FileText, title: "Business enquiry", text: "DPDP, GDPR or AI governance help for your organisation. Use the form below." },
            { href: "/data-principal-rights", icon: UserCheck, title: "Your personal data", text: "Access, correct or erase your data, or withdraw consent, through our rights request form." },
            { href: "/grievance-redressal", icon: Scale, title: "Complaint or grievance", text: "Raise a grievance about how we process your personal data with our Grievance Officer." },
            { href: "/scorecard", icon: ClipboardCheck, title: "Check your readiness first", text: "Take the free DPDP scorecard and bring the report to our call." },
          ].map(({ href, icon: Icon, title, text }) => (
            <Link key={title} href={href} className={`${card} group p-5 transition hover:border-emerald-400/40`}>
              <Icon className="h-5 w-5 text-emerald-300" />
              <h3 className="mt-3 font-semibold group-hover:text-emerald-200">{title}</h3>
              <p className="mt-1 text-[13.5px] leading-5 text-gray-300">{text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-emerald-300">
                Go <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FORM ===== */}
      <section id="contact-form" className="scroll-mt-24 border-t border-white/10 bg-black/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Tell us what needs solving.</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-gray-200">
                Whether you&apos;re preparing for DPDP, strengthening your privacy program, or building an AI governance framework, give us enough context to understand the problem.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-400/20"><ShieldCheck className="h-6 w-6 text-emerald-300" /></span>
                  <div>
                    <p className="text-base font-semibold">Privacy-conscious approach</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-300">Share only what is necessary to explain your requirement. Your data stays secure.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-400/20"><Clock className="h-6 w-6 text-emerald-300" /></span>
                  <div>
                    <p className="text-base font-semibold">Fast turnaround</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-300">We usually respond to all business enquiries within 1 business day.</p>
                  </div>
                </div>
              </div>

              <div className={`${card} mt-8 p-5`}>
                <p className="text-sm font-semibold">What happens next</p>
                <ol className="mt-3 space-y-3">
                  {["We read your requirement.", "We reply within 1 business day.", "We recommend the appropriate next step and scope."].map((s, i) => (
                    <li key={s} className="flex items-start gap-3 text-[14px] text-gray-200">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-xs font-bold text-emerald-100">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className={`${card} p-6 sm:p-9`}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="c-name" label="Full name" value={form.name} onChange={(v) => updateField("name", v)} placeholder="John Doe" required autoComplete="name" />
                <Field id="c-email" label="Work email" value={form.email} onChange={(v) => updateField("email", v)} placeholder="john@company.com" type="email" required autoComplete="email" />
                <Field id="c-phone" label="Phone number" value={form.phone} onChange={(v) => updateField("phone", v)} placeholder="+91 98765 43210" type="tel" required autoComplete="tel" />
                <Field id="c-company" label="Company name" value={form.company} onChange={(v) => updateField("company", v)} placeholder="Acme Corp" autoComplete="organization" />
                <div className="sm:col-span-2">
                  <Field id="c-designation" label="Your role" value={form.designation} onChange={(v) => updateField("designation", v)} placeholder="e.g. Founder, Legal head, CTO" autoComplete="organization-title" />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="c-requirement" className="mb-2 block text-sm font-semibold text-gray-100">
                  How can we help? <span className="text-emerald-300">*</span>
                </label>
                <textarea
                  id="c-requirement"
                  value={form.requirement}
                  onChange={(e) => updateField("requirement", e.target.value)}
                  rows={5}
                  placeholder="Tell us about your current requirement or challenge..."
                  className="w-full resize-y rounded-xl border border-white/20 bg-black/40 px-4 py-3.5 text-[15px] text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                />
              </div>

              <fieldset className="mt-6">
                <legend className="mb-3 text-sm font-semibold text-gray-100">Areas of interest <span className="text-emerald-300">*</span></legend>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest) => {
                    const active = selectedInterests.includes(interest);
                    return (
                      <button
                        type="button"
                        key={interest}
                        aria-pressed={active}
                        onClick={() => toggleInterest(interest)}
                        className={`rounded-full border px-4 py-2 text-[13px] font-medium transition ${active ? "border-emerald-400 bg-emerald-400/20 text-emerald-100" : "border-white/15 bg-black/40 text-gray-300 hover:border-white/35 hover:text-white"}`}
                      >
                        {active && <Check className="mr-1 inline h-3.5 w-3.5" />}
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-7 border-t border-white/10 pt-5">
                <ConsentCheckbox id="contact-consent" checked={consent} onChange={setConsent} error={error && !consent ? "Please agree to proceed." : undefined} />
              </div>

              <p aria-live="polite" className="sr-only">{error || success}</p>
              {error && <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
              {success && (
                <div className="mt-4 flex gap-3 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                  <Check className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <button type="submit" disabled={loading} className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-4 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-70">
                {loading ? "Sending..." : "Submit Request"}
                {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="border-t border-white/10 bg-black/50">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
            <p className="mt-4 text-base text-gray-300">Everything you need to know before we start working together.</p>
          </div>
          <div className="mt-10 space-y-3">
            {CONTACT_FAQS.map((faq, i) => (
              <details key={faq.q} open={i === 0} className="group overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-medium">{faq.q}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180 group-open:text-emerald-300" />
                </summary>
                <p className="px-6 pb-5 text-[14.5px] leading-relaxed text-gray-200">
                  {faq.a}
                  {i === CONTACT_FAQS.length - 1 && (
                    <>
                      {" "}
                      <Link href="/data-principal-rights" className="font-semibold text-emerald-300 underline-offset-2 hover:underline">Open the rights request page</Link>.
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
