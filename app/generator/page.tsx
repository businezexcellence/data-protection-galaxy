"use client";

// app/generator/page.tsx
// Document Generator: pick a document, answer a few questions, watch it build live,
// then download it as PDF or Word, print it, copy it, or get a copy by email.
// The document text comes from lib/generator (one model for every format).

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle, ArrowLeft, ArrowRight, Brain, Check, CheckCircle, Clipboard, Copy, Database, FileDown,
  FileText, Globe, Loader2, Lock, Mail, Printer, RotateCcw, Scale, Send, Shield, Users,
} from "lucide-react";
import { ConsentCheckbox } from "@/components/ui/ConsentCheckbox";
import { STEPS, TOOLS, getTool } from "@/lib/generator/tools";
import { buildDocument } from "@/lib/generator/build";
import { fileBase, toHtml, toText } from "@/lib/generator/render";
import type { Block, FieldDef, FormData, GeneratedDoc } from "@/lib/generator/types";

const ICONS: Record<string, typeof FileText> = {
  "privacy-notice": FileText, "consent-notice": CheckCircle, "cookies-notice": AlertCircle, dpa: Clipboard,
  "retention-policy": Database, "breach-response": Shield, "dsr-procedure": Users, "vendor-checklist": Clipboard,
  "ai-usage-policy": Brain, "responsible-ai-policy": Shield, "ai-governance-framework": Scale, "ai-risk-assessment": AlertCircle,
  "ai-vendor-questionnaire": FileText, "ai-acceptable-use": Lock, "ai-impact-assessment": Globe,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const draftKey = (tool: string) => `lg-generator:${tool}`;

function readDraft(tool: string): FormData | null {
  try {
    const raw = window.localStorage.getItem(draftKey(tool));
    return raw ? (JSON.parse(raw) as FormData) : null;
  } catch {
    return null;
  }
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ---------- form field ----------
function Field({ field, value, error, onChange }: { field: FieldDef; value: FormData[string]; error?: string; onChange: (v: string | string[]) => void }) {
  const base =
    "w-full rounded-xl border bg-black/40 px-4 py-3 text-[15px] text-white placeholder-gray-400 transition focus:outline-none focus:ring-2 focus:ring-emerald-400/40 " +
    (error ? "border-red-400/70" : "border-white/25 focus:border-emerald-400");
  const id = `f-${field.id}`;
  const str = typeof value === "string" ? value : "";
  const arr = Array.isArray(value) ? value : [];
  let control: React.ReactNode = null;
  switch (field.type) {
    case "text":
    case "email":
    case "url":
      control = <input id={id} type={field.type} value={str} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} className={base} autoComplete="off" />;
      break;
    case "textarea":
      control = <textarea id={id} value={str} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} rows={3} className={`${base} resize-y`} />;
      break;
    case "select":
      control = (
        <select id={id} value={str} onChange={(e) => onChange(e.target.value)} className={base}>
          <option value="" className="bg-[#04120f]">Select…</option>
          {field.options!.map((o) => (
            <option key={o} value={o} className="bg-[#04120f]">{o}</option>
          ))}
        </select>
      );
      break;
    case "radio":
      control = (
        <div role="radiogroup" aria-labelledby={`${id}-l`} className="flex flex-wrap gap-2">
          {field.options!.map((o) => (
            <label key={o} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition ${str === o ? "border-emerald-400 bg-emerald-400/15 text-white" : "border-white/20 bg-black/30 text-gray-200 hover:border-white/40"}`}>
              <input type="radio" name={id} value={o} checked={str === o} onChange={() => onChange(o)} className="accent-emerald-400" />
              {o}
            </label>
          ))}
        </div>
      );
      break;
    case "checkbox-group":
      control = (
        <div role="group" aria-labelledby={`${id}-l`} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {field.options!.map((o) => {
            const on = arr.includes(o);
            return (
              <label key={o} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition ${on ? "border-emerald-400/70 bg-emerald-400/10 text-white" : "border-white/15 bg-black/30 text-gray-200 hover:border-white/35"}`}>
                <input type="checkbox" checked={on} onChange={() => onChange(on ? arr.filter((x) => x !== o) : [...arr, o])} className="h-4 w-4 accent-emerald-400" />
                {o}
              </label>
            );
          })}
        </div>
      );
      break;
  }
  return (
    <div>
      <label id={`${id}-l`} htmlFor={["radio", "checkbox-group"].includes(field.type) ? undefined : id} className="mb-1.5 block text-sm font-semibold text-gray-100">
        {field.label} {field.required ? <span className="text-emerald-300">*</span> : <span className="font-normal text-gray-400">(optional)</span>}
      </label>
      {control}
      {field.help && <p className="mt-1.5 text-[13px] leading-5 text-gray-400">{field.help}</p>}
      {error && <p className="mt-1.5 text-[13px] text-red-300">{error}</p>}
    </div>
  );
}

// ---------- live preview ----------
function PreviewBlock({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className="mb-3">{b.text}</p>;
    case "note":
      return <p className="mb-3 rounded-r-lg border-l-4 border-[#00796b] bg-[#eef6f2] px-3 py-2 text-[13px]">{b.text}</p>;
    case "ul":
      return <ul className="mb-3 list-disc space-y-1 pl-5 marker:text-[#00796b]">{b.items.map((i, n) => <li key={n}>{i}</li>)}</ul>;
    case "ol":
      return <ol className="mb-3 list-decimal space-y-1 pl-5 marker:font-semibold marker:text-[#00796b]">{b.items.map((i, n) => <li key={n}>{i}</li>)}</ol>;
    case "check":
      return (
        <ul className="mb-3 space-y-1.5">
          {b.items.map((i, n) => (
            <li key={n} className="flex gap-2.5"><span aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[3px] border border-[#00796b]" />{i}</li>
          ))}
        </ul>
      );
    case "fields":
      return (
        <table className="mb-3 w-full border-collapse text-[13px]">
          <tbody>
            {b.rows.map(([k, v], n) => (
              <tr key={n}><td className="w-[34%] border border-[#b7c9c2] bg-[#f4f8f6] px-2.5 py-1.5 font-semibold align-top">{k}</td><td className="border border-[#b7c9c2] px-2.5 py-1.5 align-top">{v || "\u00a0"}</td></tr>
            ))}
          </tbody>
        </table>
      );
    case "table":
      return (
        <div className="mb-3 overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-[13px]">
            <thead><tr>{b.head.map((h, n) => <th key={n} className="border border-[#b7c9c2] bg-[#e6f0ec] px-2.5 py-1.5 text-left text-[#00332a]">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, n) => <tr key={n}>{r.map((c, m) => <td key={m} className="border border-[#b7c9c2] px-2.5 py-1.5 align-top">{c || "\u00a0"}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

function DocPreview({ doc }: { doc: GeneratedDoc }) {
  return (
    <article className="rounded-lg bg-[#fbfaf6] px-6 py-7 text-[14px] leading-6 text-[#1f2933] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:px-9 sm:py-9">
      <div className="rounded-md bg-[#004d40] px-5 py-4">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9fd3c7]">{doc.org}</p>
        <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">{doc.title}</h2>
      </div>
      <p className="mt-3 mb-4 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#55636b]">
        {doc.meta.map(([k, v]) => <span key={k}><b className="text-[#1f2933]">{k}:</b> {v}</span>)}
      </p>
      {doc.sections.map((s, i) => (
        <section key={i}>
          <h3 className="mt-5 mb-2 border-b border-[#cfe0da] pb-1 text-[15px] font-bold text-[#004d40]">{s.h}</h3>
          {s.blocks.map((b, j) => <PreviewBlock key={j} b={b} />)}
        </section>
      ))}
    </article>
  );
}

// ---------- page ----------
export default function GeneratorPage() {
  const [tab, setTab] = useState<"privacy" | "ai">("privacy");
  const [toolId, setToolId] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [data, setData] = useState<FormData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [restored, setRestored] = useState(false);
  const [busy, setBusy] = useState<"" | "pdf" | "word">("");
  const [flash, setFlash] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  const tool = getTool(toolId);
  const steps = useMemo(() => (tool ? tool.steps.map((s) => STEPS[s]) : []), [tool]);
  const step = steps[stepIdx];
  const isReview = step?.id === "review";
  const doc = useMemo(() => (tool ? buildDocument(tool.id, data) : null), [tool, data]);

  // open a tool from ?tool= in the link
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("tool");
    if (id && getTool(id)) openTool(id, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // save answers as the user types (this browser only)
  useEffect(() => {
    if (!toolId) return;
    const t = window.setTimeout(() => {
      try {
        window.localStorage.setItem(draftKey(toolId), JSON.stringify(data));
      } catch {
        /* storage blocked */
      }
    }, 400);
    return () => window.clearTimeout(t);
  }, [toolId, data]);

  const say = (m: string) => {
    setFlash(m);
    window.setTimeout(() => setFlash(""), 2600);
  };

  function openTool(id: string, push = true) {
    const t = getTool(id)!;
    setTab(t.group);
    setToolId(id);
    setStepIdx(0);
    setErrors({});
    setSent(false);
    setSendError("");
    const saved = readDraft(id);
    setData(saved ?? {});
    setRestored(!!saved && Object.keys(saved).length > 0);
    if (push) window.history.pushState(null, "", `/generator?tool=${id}`);
    window.scrollTo({ top: 0 });
  }

  function closeTool() {
    setToolId(null);
    window.history.pushState(null, "", "/generator");
  }

  useEffect(() => {
    const onPop = () => {
      const id = new URLSearchParams(window.location.search).get("tool");
      if (id && getTool(id)) openTool(id, false);
      else setToolId(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (id: string, v: string | string[]) => {
    setData((d) => ({ ...d, [id]: v }));
    if (errors[id]) setErrors((e) => ({ ...e, [id]: "" }));
  };

  const visible = (f: FieldDef) => !f.showIf || data[f.showIf.field] === f.showIf.equals;

  function validate(): boolean {
    if (!step) return true;
    const e: Record<string, string> = {};
    for (const f of step.fields) {
      if (!visible(f)) continue;
      const v = data[f.id];
      const empty = v === undefined || v === "" || (Array.isArray(v) && v.length === 0);
      if (f.required && empty) e[f.id] = f.type === "checkbox-group" ? "Choose at least one option." : "This field is required.";
      else if (f.type === "email" && typeof v === "string" && v && !EMAIL_RE.test(v.trim())) e[f.id] = "Enter a valid email address.";
      else if (f.type === "url" && typeof v === "string" && v && !/^https?:\/\/\S+\.\S+/.test(v.trim())) e[f.id] = "Enter a full link starting with https://";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const next = () => {
    if (!validate()) return;
    setStepIdx((i) => Math.min(i + 1, steps.length - 1));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const back = () => setStepIdx((i) => Math.max(0, i - 1));

  const resetAnswers = () => {
    setData({});
    setRestored(false);
    setStepIdx(0);
    try {
      window.localStorage.removeItem(draftKey(toolId!));
    } catch {
      /* ignore */
    }
  };

  // ----- outputs -----
  async function downloadPdf() {
    if (!doc) return;
    setBusy("pdf");
    try {
      // rendered on the server (same PDF as the emailed copy), so the page stays light
      const res = await fetch("/api/generator-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: toolId, formData: data }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(`PDF request failed: ${res.status}${j.detail ? ` (${j.detail})` : ""}`);
      }
      download(await res.blob(), `${fileBase(doc)}.pdf`);
      say("PDF downloaded");
    } catch (err) {
      console.error(err);
      // fall back to the browser's own PDF: the print dialog with "Save as PDF"
      say('Opening the print window: choose "Save as PDF" to save it.');
      printDoc();
    }
    setBusy("");
  }

  function downloadWord() {
    if (!doc) return;
    setBusy("word");
    download(new Blob(["\ufeff", toHtml(doc, true)], { type: "application/msword" }), `${fileBase(doc)}.doc`);
    setBusy("");
    say("Word file downloaded");
  }

  function printDoc() {
    if (!doc) return;
    const frame = document.createElement("iframe");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.appendChild(frame);
    const w = frame.contentWindow!;
    w.document.open();
    w.document.write(toHtml(doc));
    w.document.close();
    window.setTimeout(() => {
      w.focus();
      w.print();
      window.setTimeout(() => frame.remove(), 1000);
    }, 250);
  }

  async function copyDoc() {
    if (!doc) return;
    try {
      await navigator.clipboard.writeText(toText(doc));
      say("Copied to clipboard");
    } catch {
      say("Copy is blocked in this browser. Use Word or PDF instead.");
    }
  }

  async function emailCopy(e: React.FormEvent) {
    e.preventDefault();
    setSendError("");
    if (!EMAIL_RE.test(email.trim())) return setSendError("Enter a valid email address.");
    if (!consent) return setSendError("Please agree to the Consent Notice and Privacy Policy to proceed.");
    setSending(true);
    try {
      const res = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), tool: toolId, type: tab, source: "generator", formData: data, consent: true, consentTimestamp: new Date().toISOString() }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setSent(true);
        setConsent(false);
      } else {
        if (json.detail) console.error("Email error:", json.detail);
        setSendError(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setSendError("Could not send the email. Please check your connection and try again.");
    }
    setSending(false);
  }

  // ===================== template picker =====================
  if (!tool) {
    const list = TOOLS.filter((t) => t.group === tab);
    return (
      <main className="relative min-h-screen px-4 pt-28 pb-16 text-white md:pt-32">
        <div className="relative z-10 mx-auto max-w-6xl">
          <Link href="/" className="group mb-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-gray-200 transition hover:text-white">
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" /> Back to Home
          </Link>

          <header className="mb-8 rounded-2xl border border-white/15 bg-black/50 p-6 sm:p-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100">
              <FileText className="h-4 w-4" /> Document Generator
            </p>
            <h1 className="text-3xl font-bold md:text-4xl">Generate Privacy &amp; AI Documents</h1>
            <p className="mt-3 max-w-2xl text-[15.5px] leading-7 text-gray-200">
              Create professional privacy and AI governance documents instantly. Select a template and generate your document in minutes.
            </p>
            <ul className="mt-5 grid gap-2 text-[14px] text-gray-200 sm:grid-cols-3">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> Written for the DPDP Act, 2023 and DPDP Rules, 2025</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> Live preview as you answer</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> Free download as PDF or Word</li>
            </ul>
          </header>

          <div role="tablist" aria-label="Document type" className="mb-6 flex flex-wrap gap-3">
            {([["privacy", "Privacy Generator", Shield], ["ai", "AI Governance Generator", Brain]] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 rounded-xl border-2 px-5 py-3 font-semibold transition ${tab === id ? "border-emerald-400 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-lg shadow-emerald-500/25" : "border-white/20 bg-black/50 text-gray-200 hover:border-white/40 hover:text-white"}`}
              >
                <Icon className="h-5 w-5" /> {label}
                <span className="rounded-full bg-black/25 px-2 py-0.5 text-xs">{TOOLS.filter((t) => t.group === id).length}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {list.map((t) => {
              const Icon = ICONS[t.id] ?? FileText;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => openTool(t.id)}
                  className="group flex items-start gap-4 rounded-xl border border-white/15 bg-black/55 p-5 text-left transition hover:border-emerald-400/50 hover:bg-black/75"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-300/30 bg-emerald-400/10">
                    <Icon className="h-5 w-5 text-emerald-200" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-white group-hover:text-emerald-200">{t.label}</span>
                    <span className="mt-1 block text-[13.5px] leading-5 text-gray-300">{t.desc}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-emerald-300">
                      Generate <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-8 text-center text-[13px] text-gray-400">
            Templates are for information only and are not legal advice. Review the final document with a qualified professional.
          </p>
        </div>
      </main>
    );
  }

  // ===================== wizard + preview =====================
  return (
    <main className="relative min-h-screen px-4 pt-28 pb-16 text-white md:pt-32">
      <div ref={topRef} className="relative z-10 mx-auto max-w-7xl scroll-mt-28">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/50 px-4 py-3">
          <button onClick={closeTool} className="group inline-flex items-center gap-2 text-gray-200 transition hover:text-white">
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" /> All templates
          </button>
          <span className="flex items-center gap-2 text-sm text-gray-100">
            {tool.label}
            <span className="rounded-full border border-emerald-300/40 bg-emerald-400/15 px-2 py-0.5 text-xs text-emerald-200">{tool.group === "privacy" ? "Privacy" : "AI Governance"}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* ---------- questions ---------- */}
          <section aria-labelledby="step-title" className="h-fit rounded-2xl border border-white/15 bg-black/60 p-5 sm:p-6">
            <ol className="mb-5 flex flex-wrap gap-1.5" aria-label="Steps">
              {steps.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => (i <= stepIdx ? setStepIdx(i) : validate() && i === stepIdx + 1 && setStepIdx(i))}
                    aria-current={i === stepIdx ? "step" : undefined}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${i === stepIdx ? "bg-emerald-400 text-black" : i < stepIdx ? "bg-emerald-400/20 text-emerald-100" : "bg-white/10 text-gray-300"}`}
                  >
                    {i < stepIdx ? <Check className="h-3.5 w-3.5" /> : <span>{i + 1}</span>} {s.title}
                  </button>
                </li>
              ))}
            </ol>

            <h2 id="step-title" className="text-xl font-semibold">{step.title}</h2>
            <p className="mb-5 text-sm text-gray-300">{step.description}</p>

            {restored && stepIdx === 0 && (
              <p className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400/10 px-3 py-2 text-[13px] text-emerald-100">
                <CheckCircle className="h-4 w-4" /> Your saved answers were restored.
                <button type="button" onClick={resetAnswers} className="ml-auto inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline">
                  <RotateCcw className="h-3.5 w-3.5" /> Start fresh
                </button>
              </p>
            )}

            {!isReview ? (
              <div className="space-y-5">
                {step.fields.filter(visible).map((f) => (
                  <Field key={f.id} field={f} value={data[f.id]} error={errors[f.id]} onChange={(v) => set(f.id, v)} />
                ))}
              </div>
            ) : (
              <div className="space-y-3 text-[14.5px] leading-6 text-gray-200">
                <p>Your document is ready in the preview. Read it through, fill any [brackets] that are left, then download it.</p>
                <ul className="space-y-1.5">
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-300" /> PDF and Word downloads are free and instant.</li>
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-300" /> Word lets you edit every line before you publish.</li>
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-300" /> Your answers stay in this browser until you start fresh.</li>
                </ul>
              </div>
            )}

            <div className="mt-7 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={back}
                disabled={stepIdx === 0}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-gray-200 transition hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>
              {!isReview ? (
                <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-2.5 font-semibold text-white transition hover:brightness-110">
                  {stepIdx === steps.length - 2 ? "Finish" : "Next"} <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button type="button" onClick={downloadPdf} disabled={busy === "pdf"} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-2.5 font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
                  {busy === "pdf" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />} Download PDF
                </button>
              )}
            </div>
          </section>

          {/* ---------- live preview ---------- */}
          <section aria-label="Document preview" className="lg:sticky lg:top-28 lg:h-fit">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="mr-auto flex items-center gap-2 text-sm font-semibold text-gray-100">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" /> Live preview
              </span>
              <button type="button" onClick={downloadPdf} disabled={busy === "pdf"} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[13px] font-semibold text-black transition hover:bg-gray-100 disabled:opacity-60">
                {busy === "pdf" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />} PDF
              </button>
              <button type="button" onClick={downloadWord} className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-white/20">
                <FileText className="h-4 w-4" /> Word
              </button>
              <button type="button" onClick={printDoc} className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-white/20">
                <Printer className="h-4 w-4" /> Print
              </button>
              <button type="button" onClick={copyDoc} className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-white/20">
                <Copy className="h-4 w-4" /> Copy
              </button>
            </div>
            <p aria-live="polite" className={`mb-2 h-5 text-[13px] text-emerald-200 transition ${flash ? "opacity-100" : "opacity-0"}`}>{flash}</p>
            <div className="max-h-none overflow-visible lg:max-h-[calc(100vh-13rem)] lg:overflow-y-auto lg:pr-1">{doc && <DocPreview doc={doc} />}</div>

            {/* email copy */}
            <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-black/60 p-5">
              <h3 className="flex items-center gap-2 font-semibold"><Mail className="h-4 w-4 text-emerald-300" /> Email me a copy</h3>
              {sent ? (
                <p className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2.5 text-sm text-emerald-100">
                  <CheckCircle className="h-4 w-4" /> Sent. Check your inbox (and spam folder) for the PDF.
                </p>
              ) : (
                <form onSubmit={emailCopy} className="mt-3 space-y-3" noValidate>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Your email"
                    className="w-full rounded-xl border border-white/25 bg-black/40 px-4 py-3 text-white placeholder-gray-400 focus:border-emerald-400 focus:outline-none"
                  />
                  <ConsentCheckbox id="generator-consent" checked={consent} onChange={setConsent} error={sendError && !consent ? "Please agree to the Consent Notice to proceed." : undefined} />
                  {sendError && consent && <p className="text-[13px] text-red-300">{sendError}</p>}
                  <button type="submit" disabled={sending} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
                    {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {sending ? "Sending…" : "Send the PDF"}
                  </button>
                  <p className="text-[12.5px] text-gray-400">We email the same PDF you see here. No spam.</p>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
