// In-depth comparison pages (/compare/dpdpa-vs-*).

export type Diff = 'same' | 'similar' | 'different';

export type CompareRow = {
  topic: string;
  dpdp: string;
  other: string;
  diff: Diff;
  /** Link to the DPDP section/rule page. */
  dpdpRef?: { label: string; href: string };
  /** Article or section of the other law, as plain text. */
  otherRef?: string;
};

export type CompareGroup = { id: string; title: string; rows: CompareRow[] };

export type Comparison = {
  slug: string;
  h1: string;
  intro: string;
  other: {
    short: string;
    name: string;
    jurisdiction: string;
    flag: string;
    inForce: string;
    regulator: string;
    countryId: string;
  };
  /** Three-line bottom line. */
  verdict: string[];
  stats: { label: string; dpdp: string; other: string }[];
  groups: CompareGroup[];
  keyDifferences: { title: string; body: string }[];
  similarities: string[];
  checklist: { title: string; items: string[] };
  faqs: { q: string; a: string }[];
  sources: { label: string; href: string }[];
  related: { label: string; href: string }[];
  cta: { title: string; body: string };
};

export const DPDP = {
  s: (n: number) => ({ label: `S. ${n}`, href: `/dpdpa-act/section-${n}` }),
  r: (n: number) => ({ label: `Rule ${n}`, href: `/dpdp-rules/rule-${n}` }),
};

export const DPDP_SOURCES = [
  {
    label: 'Digital Personal Data Protection Act, 2023 — Gazette of India (MeitY)',
    href: 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf',
  },
  { label: 'Digital Personal Data Protection Rules, 2025 — G.S.R. 846(E), Gazette of India', href: 'https://egazette.gov.in/WriteReadData/2025/267650.pdf' },
];
