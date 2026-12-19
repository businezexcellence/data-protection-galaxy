// lib/generator/types.ts
// One document model is used for the on-page preview, the PDF and Word downloads,
// printing, copying and the emailed PDF, so every format shows exactly the same text.

export type Block =
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "check"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "fields"; rows: [string, string][] }
  | { t: "note"; text: string };

export interface Section {
  h: string;
  blocks: Block[];
}

export interface GeneratedDoc {
  title: string;
  org: string;
  /** small key/value lines under the title (effective date, version, owner...) */
  meta: [string, string][];
  sections: Section[];
}

export type FormData = Record<string, string | string[] | undefined>;

export interface FieldDef {
  id: string;
  label: string;
  type: "text" | "email" | "url" | "textarea" | "select" | "radio" | "checkbox-group";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  help?: string;
  /** show only when another field has this value */
  showIf?: { field: string; equals: string };
}

export interface StepDef {
  id: string;
  title: string;
  description: string;
  fields: FieldDef[];
}

export interface ToolDef {
  id: string;
  label: string;
  desc: string;
  group: "privacy" | "ai";
  steps: string[];
}
