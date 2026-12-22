'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, Printer, Eye, EyeOff, Wand2 } from 'lucide-react';
import { MODEL_TEMPLATES, type ModelTemplate } from '@/data/model-templates';

// Templates that have a fuller, tailored version in the Generator.
const GENERATOR_TOOL: Record<string, string> = {
  'privacy-notice-template': 'privacy-notice',
  'consent-form-template': 'consent-notice',
  'data-access-request-form': 'dsr-procedure',
  'data-correction-request-form': 'dsr-procedure',
  'data-erasure-request-form': 'dsr-procedure',
  'data-breach-notification-form': 'breach-response',
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Turns the simple template markup (#, ##, -, | tables) into clean HTML. */
function toHtml(content: string) {
  const lines = content.split('\n').map((l) => l.trim());
  const out: string[] = [];
  let list = false;
  let table: string[][] | null = null;
  const flush = () => {
    if (list) { out.push('</ul>'); list = false; }
    if (table) {
      const [head, ...rows] = table;
      out.push(
        '<table><thead><tr>' + head.map((c) => `<th>${esc(c)}</th>`).join('') + '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + r.map((c) => `<td>${esc(c) || '&nbsp;'}</td>`).join('') + '</tr>').join('') +
          '</tbody></table>',
      );
      table = null;
    }
  };
  for (const l of lines) {
    if (l.startsWith('|')) {
      if (list) { out.push('</ul>'); list = false; }
      const cells = l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (cells.every((c) => /^-*$/.test(c))) continue;
      (table ??= []).push(cells);
      continue;
    }
    if (l.startsWith('- ')) {
      if (table) flush();
      if (!list) { out.push('<ul>'); list = true; }
      out.push(`<li>${esc(l.slice(2))}</li>`);
      continue;
    }
    flush();
    if (!l) continue;
    if (l.startsWith('## ')) out.push(`<h2>${esc(l.slice(3))}</h2>`);
    else if (l.startsWith('# ')) out.push(`<h1>${esc(l.slice(2))}</h1>`);
    else out.push(`<p>${esc(l)}</p>`);
  }
  flush();
  return out.join('\n');
}

const DOC_CSS = `
  body{font-family:Calibri,Arial,sans-serif;color:#1f2937;line-height:1.6;font-size:11pt;max-width:760px;margin:24px auto;padding:0 16px}
  h1{font-size:20pt;color:#0f172a;border-bottom:2px solid #0d9488;padding-bottom:6px;margin:0 0 12px}
  h2{font-size:13pt;color:#0f172a;margin:18px 0 6px}
  p{margin:4px 0} ul{margin:4px 0 4px 20px;padding:0}
  table{border-collapse:collapse;width:100%;margin:8px 0} th,td{border:1px solid #94a3b8;padding:6px 8px;text-align:left;font-size:10pt}
  th{background:#f1f5f9}
  .note{margin-top:28px;padding-top:8px;border-top:1px solid #e2e8f0;color:#64748b;font-size:9pt}
`;

function fullDoc(t: ModelTemplate) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(t.title)}</title><style>${DOC_CSS}</style></head><body>${toHtml(
    t.content,
  )}<p class="note">Model template by Legal Galaxy (dpdpa.businezexcellence.com). Not an official government form. Adapt it to your organisation and take legal advice where needed.</p></body></html>`;
}

function downloadWord(t: ModelTemplate) {
  const blob = new Blob(['\ufeff', fullDoc(t)], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${t.slug}.doc`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printDoc(t: ModelTemplate) {
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument;
  if (!doc) return;
  doc.open();
  doc.write(fullDoc(t));
  doc.close();
  setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => iframe.remove(), 1500);
  }, 250);
}

export default function ModelTemplates() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
      {MODEL_TEMPLATES.map((t) => {
        const tool = GENERATOR_TOOL[t.slug];
        const isOpen = open === t.slug;
        return (
          <li key={t.slug} className={`flex flex-col rounded-xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-sm ${isOpen ? 'sm:col-span-2 xl:col-span-3' : ''}`}>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30">
                <FileText className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold leading-snug text-white">{t.title}</h3>
                <p className="text-[11px] text-gray-400">{t.category} · Legal Galaxy model template</p>
              </div>
            </div>
            <p className="text-[13px] leading-relaxed text-gray-300">{t.description}</p>

            {isOpen && (
              <div
                className="mt-3 max-h-[480px] overflow-auto rounded-lg bg-[#fbfaf6] p-5 text-[13px] leading-relaxed text-slate-800 [&_h1]:mb-3 [&_h1]:border-b-2 [&_h1]:border-teal-600 [&_h1]:pb-1.5 [&_h1]:text-lg [&_h1]:font-bold [&_h1]:text-slate-900 [&_h2]:mb-1 [&_h2]:mt-4 [&_h2]:font-semibold [&_h2]:text-slate-900 [&_li]:my-0.5 [&_table]:my-2 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-300 [&_td]:px-2 [&_td]:py-1 [&_th]:border [&_th]:border-slate-300 [&_th]:bg-slate-100 [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: toHtml(t.content) }}
              />
            )}

            <div className="min-h-3.5 flex-1" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : t.slug)}
                aria-expanded={isOpen}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-[12px] font-medium text-white hover:bg-white/20"
              >
                {isOpen ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                {isOpen ? 'Hide' : 'Preview'}
              </button>
              <button
                type="button"
                onClick={() => downloadWord(t)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-teal-500 px-2.5 text-[12px] font-medium text-white hover:bg-teal-400"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Word
              </button>
              <button
                type="button"
                onClick={() => printDoc(t)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-[12px] font-medium text-white hover:bg-white/20"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print / PDF
              </button>
              {tool && (
                <Link
                  href={`/generator?tool=${tool}`}
                  className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[12px] font-medium text-teal-300 hover:text-teal-200"
                >
                  <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Customise
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
