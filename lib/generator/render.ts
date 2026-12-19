// lib/generator/render.ts
// Plain-text and HTML versions of a generated document (copy, Word download, print, email body).

import type { Block, GeneratedDoc } from "./types";
import { DISCLAIMER } from "./build";

export function toText(doc: GeneratedDoc): string {
  const out: string[] = [doc.title.toUpperCase(), ""];
  doc.meta.forEach(([k, v]) => out.push(`${k}: ${v}`));
  for (const s of doc.sections) {
    out.push("", s.h.toUpperCase(), "");
    for (const b of s.blocks) out.push(...blockText(b), "");
  }
  out.push("", "—", DISCLAIMER);
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function blockText(b: Block): string[] {
  switch (b.t) {
    case "p":
      return [b.text];
    case "note":
      return [`Note: ${b.text}`];
    case "ul":
      return b.items.map((i) => `• ${i}`);
    case "ol":
      return b.items.map((i, n) => `${n + 1}. ${i}`);
    case "check":
      return b.items.map((i) => `[ ] ${i}`);
    case "fields":
      return b.rows.map(([k, v]) => `${k}: ${v || "____________________"}`);
    case "table":
      return [b.head.join(" | "), b.head.map(() => "---").join(" | "), ...b.rows.map((r) => r.map((c) => c || " ").join(" | "))];
  }
}

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Self-contained HTML. With forWord=true it carries the markup Microsoft Word expects for a .doc file. */
export function toHtml(doc: GeneratedDoc, forWord = false): string {
  const body: string[] = [];
  body.push(`<h1>${esc(doc.title)}</h1>`);
  body.push(`<p class="meta">${doc.meta.map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join(" &nbsp;|&nbsp; ")}</p>`);
  for (const s of doc.sections) {
    body.push(`<h2>${esc(s.h)}</h2>`);
    for (const b of s.blocks) body.push(blockHtml(b));
  }
  body.push(`<p class="disclaimer">${esc(DISCLAIMER)}</p>`);
  const css = `
    body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.5;color:#1f2933;max-width:780px;margin:24px auto;padding:0 16px}
    h1{font-size:20pt;color:#004d40;margin:0 0 4pt}
    h2{font-size:13pt;color:#004d40;margin:16pt 0 6pt;padding-bottom:3pt;border-bottom:1px solid #cfe0da}
    p{margin:0 0 8pt}
    .meta{font-size:9.5pt;color:#55636b;margin-bottom:14pt}
    ul,ol{margin:0 0 8pt 18pt;padding:0}
    li{margin:0 0 4pt}
    table{border-collapse:collapse;width:100%;margin:4pt 0 10pt}
    th,td{border:1px solid #b7c9c2;padding:5pt 6pt;vertical-align:top;font-size:10pt;text-align:left}
    th{background:#e6f0ec;color:#00332a}
    td.k{width:32%;font-weight:bold;background:#f4f8f6}
    .note{background:#f1f7f4;border-left:3pt solid #00796b;padding:6pt 8pt;font-size:10pt}
    .check{list-style:none;margin-left:0}
    .check li:before{content:"\\2610  ";}
    .disclaimer{margin-top:22pt;padding-top:8pt;border-top:1px solid #cfe0da;font-size:8.5pt;color:#6b7b83;font-style:italic}
  `;
  const head = forWord
    ? `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(doc.title)}</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]--><style>@page{size:21cm 29.7cm;margin:2.2cm 2cm}${css}</style></head>`
    : `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(doc.title)} — ${esc(doc.org)}</title><style>@page{size:A4;margin:18mm 16mm}${css}</style></head>`;
  return `${head}<body>${body.join("\n")}</body></html>`;
}

function blockHtml(b: Block): string {
  switch (b.t) {
    case "p":
      return `<p>${esc(b.text)}</p>`;
    case "note":
      return `<p class="note">${esc(b.text)}</p>`;
    case "ul":
      return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    case "ol":
      return `<ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>`;
    case "check":
      return `<ul class="check">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    case "fields":
      return `<table>${b.rows.map(([k, v]) => `<tr><td class="k">${esc(k)}</td><td>${esc(v) || "&nbsp;"}</td></tr>`).join("")}</table>`;
    case "table":
      return `<table><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows
        .map((r) => `<tr>${r.map((c) => `<td>${esc(c) || "&nbsp;"}</td>`).join("")}</tr>`)
        .join("")}</tbody></table>`;
  }
}

export const fileBase = (doc: GeneratedDoc) =>
  `${doc.title}-${doc.org}`.replace(/\[|\]/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 80) || "document";
