// data/insights.ts
import { Shield, Globe, Users, Building, Database, Scale, BookOpen } from 'lucide-react';
import type { GuideFaq, GuideSource } from './guide-content/types';
import { INSIGHT_UPDATES } from './insight-content';

export interface Insight {
  id: number;
  category: string;
  categoryIcon: string;
  title: string;
  /** Optional shorter, keyword-first title for search results (the page H1 keeps `title`). */
  seoTitle?: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  /** Optional "last updated" date (e.g. '27 Nov 2026'). Set it whenever an insight is revised. */
  updated?: string;
  readTime: string;
  slug: string;
  image?: string;
  /** Questions and answers shown at the end of the article and used for FAQPage schema. */
  faqs?: GuideFaq[];
  /** Numbered references cited in the article as [1], [2]… */
  sources?: GuideSource[];
}

const rawInsights: Insight[] = [
  {
    id: 1,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'DPDP Act 2023: Director Liability, Board Responsibilities and Data Privacy Compliance for Indian Companies',
    excerpt: 'Are directors personally liable under India\'s DPDP Act 2023? What the Act actually says about penalties on the Data Fiduciary, why there are no criminal offences, and what boards should still do.',
    content: '', // full text: data/insight-content/dpdp-act-director-liability.ts
    author: 'Vaibhav Pasrija',
    date: '22 Jul 2026',
    readTime: '',
    slug: 'dpdp-act-director-liability',
    seoTitle: 'DPDP Act Director Liability: What Boards Must Know',
  },
  {
    id: 2,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'Data Breach Response & Notification Counsel under India\'s DPDP Act',
    excerpt: 'The DPDP Rule 7 breach-notification timeline, what to tell affected individuals and the Data Protection Board, the 72-hour detailed report and how organisations should prepare.',
    content: '', // full text: data/insight-content/data-breach-response-dpdp.ts
    author: 'Shilpi Kulshrestha',
    date: '20 Jul 2026',
    readTime: '6 min read',
    slug: 'data-breach-response-dpdp'
  },
  {
    id: 3,
    category: 'GDPR',
    categoryIcon: 'Globe',
    title: 'GDPR Compliance: A Practical Guide for Indian Businesses Operating in the EU',
    excerpt: 'Understanding GDPR requirements for Indian companies with EU operations. Key obligations, data transfer mechanisms, and compliance strategies for cross-border data flows.',
    content: '', // full text: data/insight-content/gdpr-compliance-guide.ts
    author: 'Shilpi Kulshrestha',
    date: '18 Jul 2026',
    readTime: '10 min read',
    seoTitle: 'GDPR Compliance for Indian Businesses: Guide',
    slug: 'gdpr-compliance-guide'
  },
  {
    id: 4,
    category: 'Cross-Border',
    categoryIcon: 'Globe',
    title: 'Cross-Border Data Transfer: Mechanisms and Compliance under DPDP Act',
    excerpt: 'Exploring cross-border data transfer mechanisms under India\'s DPDP Act. Understanding adequacy decisions, standard contractual clauses, and binding corporate rules.',
    content: '', // full text: data/insight-content/cross-border-data-transfer.ts
    author: 'Shilpi Kulshrestha',
    date: '16 Jul 2026',
    readTime: '7 min read',
    slug: 'cross-border-data-transfer'
  },
  {
    id: 5,
    category: 'Data Rights',
    categoryIcon: 'Users',
    title: 'Data Subject Rights: A Comprehensive Guide for Data Fiduciaries',
    excerpt: 'Understanding the rights of data principals under the DPDP Act. Right to information, correction and erasure, grievance redressal and nomination.',
    content: '', // full text: data/insight-content/data-subject-rights-guide.ts
    author: 'Rojalin Panda',
    date: '14 Jul 2026',
    readTime: '9 min read',
    slug: 'data-subject-rights-guide'
  },
  {
    id: 6,
    category: 'Compliance',
    categoryIcon: 'Building',
    title: 'DPDP Act Compliance: A Practical Guide for Businesses in India',
    excerpt: 'How businesses can build DPDP Act 2023 compliance — notice, consent, security, breach response and governance — ahead of the DPDP Rules implementation.',
    content: '', // full text: data/insight-content/dpdp-compliance-guide.ts
    author: 'Rojalin Panda',
    date: '12 Jul 2026',
    readTime: '12 min read',
    slug: 'dpdp-compliance-guide'
  },
  {
    id: 7,
    category: 'Sector-Specific',
    categoryIcon: 'Database',
    title: 'Sector-Specific Data Protection Rules: Fintech, Healthtech, and E-Commerce',
    excerpt: 'Understanding sector-specific data protection requirements for fintech, healthtech, and e-commerce companies under India\'s data protection regime.',
    content: '', // full text: data/insight-content/sector-specific-data-protection.ts
    author: 'Shilpi Kulshrestha',
    date: '10 Jul 2026',
    readTime: '6 min read',
    slug: 'sector-specific-data-protection'
  },
  {
    id: 8,
    category: 'AI & Automation',
    categoryIcon: 'Scale',
    title: 'AI and Data Protection: Navigating the Legal Landscape',
    excerpt: 'Exploring the intersection of artificial intelligence and data protection. Understanding algorithmic accountability, automated decision-making, and AI governance.',
    content: '', // full text: data/insight-content/ai-and-data-protection.ts
    author: 'Shilpi Kulshrestha',
    date: '8 Jul 2026',
    readTime: '8 min read',
    slug: 'ai-and-data-protection'
  },
  {
    id: 9,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'Significant Data Fiduciary (SDF) Readiness: DPIA and Audit under DPDP Act',
    excerpt: 'What makes an organisation a Significant Data Fiduciary? Enhanced obligations under Section 10 and Rule 13, India-based DPO, independent auditor, and annual compliance requirements.',
    content: '', // full text: data/insight-content/significant-data-fiduciary-readiness.ts
    author: 'Shilpi Kulshrestha',
    date: '6 Jul 2026',
    readTime: '11 min read',
    seoTitle: 'Significant Data Fiduciary Obligations: DPIA & DPO',
    slug: 'significant-data-fiduciary-readiness'
  },
  {
    id: 10,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'Data Protection Officer (DPO) Services in India under the DPDP Act',
    excerpt: 'When the DPDP Act requires a Data Protection Officer, what the role involves, and how organisations can prepare for DPO appointment and responsibilities.',
    content: '', // full text: data/insight-content/dpo-services-india.ts
    author: 'Vaibhav Pasrija',
    date: '4 Jul 2026',
    readTime: '5 min read',
    slug: 'dpo-services-india'
  },
  {
    id: 11,
    category: 'Data Rights',
    categoryIcon: 'Users',
    title: 'Click-Wrap Agreements and India\'s Data Privacy Law: Aligning Digital Consent',
    excerpt: 'The architecture of modern digital commerce rests on an unassuming yet powerful legal device: the click-wrap agreement. Understanding digital consent under the DPDP framework.',
    content: '', // full text: data/insight-content/click-wrap-agreements-consent.ts
    author: 'Shilpi Kulshrestha',
    date: '2 Jul 2026',
    readTime: '7 min read',
    slug: 'click-wrap-agreements-consent'
  },
  {
    id: 12,
    category: 'International',
    categoryIcon: 'Globe',
    title: 'Global Data Protection Laws: A Comparative Analysis',
    excerpt: 'Comparing data protection frameworks across jurisdictions — GDPR, DPDP Act, CCPA/CPRA, LGPD, PIPL, and POPIA. Understanding the global regulatory landscape.',
    content: '', // full text: data/insight-content/global-data-protection-laws.ts
    author: 'Vaibhav Pasrija',
    date: '30 Jun 2026',
    readTime: '15 min read',
    slug: 'global-data-protection-laws'
  },


    {
    id: 13,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'DPDP (Removal of Difficulties) Order, 2026: Key Amendments to Sections 9(1) and 10(2)(c)(ii)',
    excerpt: 'MeitY has issued the Digital Personal Data Protection (Removal of Difficulties) Order, 2026, clarifying textual ambiguities in Sections 9(1) and 10(2)(c)(ii) of the DPDP Act, 2023. Here\'s what businesses need to know.',
    content: '', // full text: data/insight-content/dpdp-removal-of-difficulties-order-2026.ts
    author: 'Rojalin Panda',
    date: '7 Oct 2026',
    readTime: '',
    slug: 'dpdp-removal-of-difficulties-order-2026',
    seoTitle: 'DPDP Removal of Difficulties Order 2026 Explained',
  },
  {
    id: 14,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'India Launches Data Protection Board Portal: A Major Step Towards Strengthening Digital Privacy Governance',
    excerpt: 'The official portal of the Data Protection Board of India (DPBI) went live on 13 November 2026, opening Consent Manager registration. What the portal does, what it does not yet do, and how businesses should prepare.',
    content: '', // full text: data/insight-content/data-protection-board-portal-launch-2026.ts
    author: 'Shilpi Kulshrestha',
    date: '17 Nov 2026',
    readTime: '',
    slug: 'data-protection-board-portal-launch-2026',
    seoTitle: 'Data Protection Board Portal Launched: What It Means',
  },
  {
    id: 15,
    category: 'Compliance',
    categoryIcon: 'Building',
    title: 'ROPA under the DPDP Act: Do You Need a Record of Processing?',
    excerpt: '', // set in data/insight-content/ropa-under-dpdp-act.ts
    content: '', // full text: data/insight-content/ropa-under-dpdp-act.ts
    author: 'Rojalin Panda',
    date: '1 Dec 2026',
    readTime: '',
    seoTitle: 'ROPA in DPDP Act: Full Form, Meaning & Template',
    slug: 'ropa-under-dpdp-act'
  },
  {
    id: 16,
    category: 'Compliance',
    categoryIcon: 'Users',
    title: 'Employee Data under the DPDP Act: A Guide for HR Teams',
    excerpt: '', // set in data/insight-content/employee-data-dpdp-act.ts
    content: '', // full text: data/insight-content/employee-data-dpdp-act.ts
    author: 'Vaibhav Pasrija',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'employee-data-dpdp-act'
  },
  {
    id: 17,
    category: 'Compliance',
    categoryIcon: 'Shield',
    title: 'Cookie Consent under the DPDP Act: Do Indian Websites Need a Banner?',
    excerpt: '', // set in data/insight-content/cookie-consent-dpdp-act.ts
    content: '', // full text: data/insight-content/cookie-consent-dpdp-act.ts
    author: 'Shilpi Kulshrestha',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'cookie-consent-dpdp-act'
  },
  {
    id: 18,
    category: 'Compliance',
    categoryIcon: 'Users',
    title: 'SMS, WhatsApp and Email Marketing under the DPDP Act',
    excerpt: '', // set in data/insight-content/marketing-consent-dpdp-act.ts
    content: '', // full text: data/insight-content/marketing-consent-dpdp-act.ts
    author: 'Rojalin Panda',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'marketing-consent-dpdp-act'
  },
  {
    id: 19,
    category: 'Sector-Specific',
    categoryIcon: 'Database',
    title: 'EdTech and Children\'s Data under the DPDP Act: A Compliance Playbook',
    excerpt: '', // set in data/insight-content/edtech-childrens-data-dpdp.ts
    content: '', // full text: data/insight-content/edtech-childrens-data-dpdp.ts
    author: 'Shilpi Kulshrestha',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'edtech-childrens-data-dpdp'
  },
  {
    id: 20,
    category: 'DPDP Act',
    categoryIcon: 'Shield',
    title: 'Consent Managers in India: How They Work under the DPDP Act',
    excerpt: '', // set in data/insight-content/consent-managers-india.ts
    content: '', // full text: data/insight-content/consent-managers-india.ts
    author: 'Vaibhav Pasrija',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'consent-managers-india'
  },
  {
    id: 21,
    category: 'Compliance',
    categoryIcon: 'Building',
    title: 'Choosing a Consent Management Platform for the DPDP Act',
    excerpt: '', // set in data/insight-content/consent-management-platform-dpdp.ts
    content: '', // full text: data/insight-content/consent-management-platform-dpdp.ts
    author: 'Shilpi Kulshrestha',
    date: '1 Dec 2026',
    readTime: '',
    seoTitle: 'DPDP Consent Management Platform: How to Choose',
    slug: 'consent-management-platform-dpdp'
  },
  {
    id: 22,
    category: 'Data Rights',
    categoryIcon: 'Users',
    title: 'Grievance Officer vs DPO vs Contact Person: Who Do You Need in India?',
    excerpt: '', // set in data/insight-content/grievance-officer-dpo-india.ts
    content: '', // full text: data/insight-content/grievance-officer-dpo-india.ts
    author: 'Rojalin Panda',
    date: '1 Dec 2026',
    readTime: '',
    seoTitle: 'Grievance Officer under DPDP Act vs DPO (2026)',
    slug: 'grievance-officer-dpo-india'
  },
  {
    id: 23,
    category: 'Compliance',
    categoryIcon: 'Building',
    title: 'Data Processing Agreements under the DPDP Act: Clause Checklist',
    excerpt: '', // set in data/insight-content/data-processing-agreement-dpdp.ts
    content: '', // full text: data/insight-content/data-processing-agreement-dpdp.ts
    author: 'Vaibhav Pasrija',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'data-processing-agreement-dpdp'
  },
  {
    id: 24,
    category: 'Compliance',
    categoryIcon: 'Database',
    title: 'SaaS Companies under the DPDP Act: Data Fiduciary or Data Processor?',
    excerpt: '', // set in data/insight-content/saas-data-fiduciary-or-processor.ts
    content: '', // full text: data/insight-content/saas-data-fiduciary-or-processor.ts
    author: 'Shilpi Kulshrestha',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'saas-data-fiduciary-or-processor'
  },
  {
    id: 25,
    category: 'DPDP Act',
    categoryIcon: 'Scale',
    title: 'From IT Act SPDI Rules to the DPDP Act: What Changes in 2027',
    excerpt: '', // set in data/insight-content/it-act-spdi-rules-to-dpdp-act.ts
    content: '', // full text: data/insight-content/it-act-spdi-rules-to-dpdp-act.ts
    author: 'Vaibhav Pasrija',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'it-act-spdi-rules-to-dpdp-act'
  },
  {
    id: 26,
    category: 'Compliance',
    categoryIcon: 'Building',
    title: 'DPDP Act Compliance for Startups and Small Businesses',
    excerpt: '', // set in data/insight-content/dpdp-compliance-startups-smes.ts
    content: '', // full text: data/insight-content/dpdp-compliance-startups-smes.ts
    author: 'Rojalin Panda',
    date: '1 Dec 2026',
    readTime: '',
    slug: 'dpdp-compliance-startups-smes'
  },
];

// Newest first, everywhere on the site (home page, insights list, sitemap, llms.txt).
const toTime = (d: string) => new Date(d).getTime();
// Full-length revisions (data/insight-content) replace the short originals by slug.
const mergedInsights: Insight[] = rawInsights.map((i) => {
  const u = INSIGHT_UPDATES[i.slug];
  return u ? { ...i, ...u, excerpt: u.excerpt ?? i.excerpt } : i;
});

export const insightsData: Insight[] = [...mergedInsights].sort(
  (a, b) => toTime(b.date) - toTime(a.date) || b.id - a.id
);

export const categories = [
  { id: 'all', label: 'All Insights', icon: BookOpen },
  { id: 'DPDP Act', label: 'DPDP Act', icon: Shield },
  { id: 'GDPR', label: 'GDPR', icon: Globe },
  { id: 'Cross-Border', label: 'Cross-Border', icon: Globe },
  { id: 'Data Rights', label: 'Data Rights', icon: Users },
  { id: 'Compliance', label: 'Compliance', icon: Building },
  { id: 'Sector-Specific', label: 'Sector-Specific', icon: Database },
  { id: 'AI & Automation', label: 'AI & Automation', icon: Scale },
  { id: 'International', label: 'International', icon: Globe },
];

export const getInsightBySlug = (slug: string) => {
  return insightsData.find(insight => insight.slug === slug);
};

export const getRelatedInsights = (slug: string, limit: number = 3) => {
  const current = getInsightBySlug(slug);
  if (!current) return [];
  return insightsData
    .filter(i => i.id !== current.id && i.category === current.category)
    .slice(0, limit);
};
