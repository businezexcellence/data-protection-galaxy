import { DPDP, DPDP_SOURCES, type Comparison } from './types';

export const DPDPA_VS_CCPA: Comparison = {
  slug: 'dpdpa-vs-ccpa',
  h1: 'DPDPA vs CCPA: Key Differences',
  intro:
    "A complete comparison of India's Digital Personal Data Protection Act 2023 and California's Consumer Privacy Act (CCPA/CPRA).",
  other: {
    short: 'CCPA/CPRA',
    name: 'California Consumer Privacy Act, as amended by the California Privacy Rights Act',
    jurisdiction: 'California, United States',
    flag: '🇺🇸',
    inForce: 'CCPA from 1 January 2020; CPRA amendments from 2023',
    regulator: 'California Privacy Protection Agency and the California Attorney General',
    countryId: 'usa',
  },
  verdict: [
    'The CCPA is a notice-and-opt-out law for larger businesses; the DPDP Act is a consent-first law for every organisation.',
    'California gives more rights (portability, limiting sensitive data, opting out of sale or sharing); India adds nomination and stricter rules for children.',
    'A CCPA programme helps with transparency and rights requests, but India needs consent, breach reporting to the Board and children’s safeguards.',
  ],
  stats: [
    { label: 'Who is covered', dpdp: 'All', other: 'Thresholds' },
    { label: 'Default model', dpdp: 'Opt-in', other: 'Opt-out' },
    { label: 'Rights response', dpdp: '≤ 90 days', other: '45 days' },
    { label: 'Maximum penalty', dpdp: '₹250 crore', other: '$7,988/violation' },
  ],
  groups: [
    {
      id: 'scope',
      title: 'Scope and key terms',
      rows: [
        { topic: 'Term for Individual', dpdp: 'Data Principal', other: 'Consumer (a California resident)', diff: 'similar', dpdpRef: DPDP.s(2) },
        { topic: 'Term for company', dpdp: 'Data Fiduciary', other: 'Business', diff: 'similar', dpdpRef: DPDP.s(2) },
        { topic: 'Who must comply', dpdp: 'Every Data Fiduciary, whatever its size', other: 'For-profit businesses meeting a threshold: revenue above about US$26.6 million (inflation-adjusted), buying, selling or sharing data of 100,000+ consumers or households, or earning half their revenue from selling or sharing data', diff: 'different', dpdpRef: DPDP.s(3) },
        { topic: 'Employee and B2B data', dpdp: 'Covered; employment purposes are a legitimate use', other: 'Covered since 1 January 2023', diff: 'similar', dpdpRef: DPDP.s(7) },
        { topic: 'Sensitive Data', dpdp: 'No separate category; extra safeguards for children', other: 'Sensitive personal information, with a right to limit its use', diff: 'different' },
      ],
    },
    {
      id: 'grounds',
      title: 'Consent and notice',
      rows: [
        { topic: 'Legal Basis', dpdp: 'Opt-in (Consent)', other: 'Opt-out (Right to stop sale)', diff: 'different', dpdpRef: DPDP.s(4) },
        { topic: 'When consent is needed', dpdp: 'Before processing, unless a section 7 legitimate use applies', other: 'For selling or sharing data of consumers under 16, and in a few other cases; otherwise notice and opt-out', diff: 'different', dpdpRef: DPDP.s(6) },
        { topic: 'Notice', dpdp: 'Stand-alone notice with itemised data and purposes', other: 'Notice at collection and a privacy policy updated every 12 months', diff: 'similar', dpdpRef: DPDP.r(3) },
        { topic: 'Opt-out signals', dpdp: 'No equivalent; withdrawal of consent must be easy', other: 'Must honour opt-out preference signals such as Global Privacy Control', diff: 'different' },
      ],
    },
    {
      id: 'rights',
      title: 'Rights of individuals',
      rows: [
        { topic: 'Access / right to know', dpdp: 'Summary of data, processing and recipients', other: 'Right to know categories and specific pieces of information', diff: 'similar', dpdpRef: DPDP.s(11) },
        { topic: 'Correction and deletion', dpdp: 'Correction, completion, updating and erasure', other: 'Right to correct and right to delete', diff: 'similar', dpdpRef: DPDP.s(12) },
        { topic: 'Opt out of sale or sharing', dpdp: 'No equivalent; sharing needs a lawful ground', other: 'Right to opt out of sale and of sharing for cross-context behavioural advertising', diff: 'different' },
        { topic: 'Portability', dpdp: 'No right to portability', other: 'Data provided in a portable format', diff: 'different' },
        { topic: 'Non-discrimination', dpdp: 'Not expressly provided', other: 'No retaliation for exercising rights', diff: 'different' },
        { topic: 'Nomination', dpdp: 'Right to nominate someone after death or incapacity', other: 'No equivalent', diff: 'different', dpdpRef: DPDP.s(14) },
        { topic: 'Response time', dpdp: 'Published period, not more than 90 days for grievances', other: '45 days, extendable by another 45', diff: 'different', dpdpRef: DPDP.r(14) },
      ],
    },
    {
      id: 'obligations',
      title: 'Obligations of organisations',
      rows: [
        { topic: 'Children', dpdp: 'Under 18; verifiable parental consent; no tracking or targeted ads', other: 'Opt-in to sell or share: own consent at 13–15, parent’s under 13', diff: 'different', dpdpRef: DPDP.s(9) },
        { topic: 'Breach notification', dpdp: 'Every breach to the Board and affected people; detailed report in 72 hours', other: 'Under California’s separate breach-notification law (Civil Code 1798.82)', diff: 'different', dpdpRef: DPDP.r(7) },
        { topic: 'Security', dpdp: 'Reasonable safeguards with minimum measures in Rule 6', other: 'Reasonable security; private right of action for certain breaches', diff: 'similar', dpdpRef: DPDP.r(6) },
        { topic: 'DPO / assessments', dpdp: 'DPO, annual DPIA and audit for Significant Data Fiduciaries', other: 'No DPO; CPPA regulations add risk assessments and cybersecurity audits for some businesses', diff: 'different', dpdpRef: DPDP.r(13) },
        { topic: 'Service providers', dpdp: 'Processors under a valid contract; fiduciary remains responsible', other: 'Service providers and contractors under contracts with required terms', diff: 'similar', dpdpRef: DPDP.s(8) },
      ],
    },
    {
      id: 'transfers',
      title: 'Cross-border transfers',
      rows: [
        { topic: 'Data Localisation', dpdp: 'Allowed by default, restricted list', other: 'No general mandate', diff: 'similar', dpdpRef: DPDP.s(16) },
      ],
    },
    {
      id: 'enforcement',
      title: 'Enforcement',
      rows: [
        { topic: 'Regulator', dpdp: 'Data Protection Board of India', other: 'California Privacy Protection Agency and the Attorney General', diff: 'different', dpdpRef: DPDP.s(18) },
        { topic: 'Max Penalty', dpdp: '₹250 Crore', other: 'US$2,663 per violation; US$7,988 if intentional or involving minors (adjusted from 2025)', diff: 'different', dpdpRef: DPDP.s(33) },
        { topic: 'Private lawsuits', dpdp: 'None; complaints go to the Board', other: 'Consumers can sue over certain data breaches for statutory damages', diff: 'different', dpdpRef: DPDP.s(39) },
      ],
    },
  ],
  keyDifferences: [
    { title: 'Opt-in versus opt-out', body: 'California lets businesses collect and use data after notice, with consumers able to opt out of sale and sharing. India requires consent before processing unless a section 7 use applies. A CCPA-style “Do Not Sell or Share” link is not enough in India.' },
    { title: 'Size thresholds', body: 'Small businesses below the CCPA thresholds are outside the law. The DPDP Act has no size threshold: a small Indian startup has the same core duties as a large company, unless the Government exempts it.' },
    { title: 'Breach reporting', body: 'The CCPA itself does not set breach notice rules; California’s separate breach law does. India requires every breach to be reported to the Board and to affected people.' },
    { title: 'Children', body: 'California’s special rules cover selling or sharing data of under-16s. India covers all processing of under-18s, needs verifiable parental consent and bans targeted ads aimed at children.' },
    { title: 'Enforcement', body: 'California has per-violation fines and a private right of action for breaches. India uses a single regulator with fixed maximum penalties and no private damages.' },
  ],
  similarities: [
    'Both require clear notice about what data is collected and why.',
    'Both give rights to access, correct and delete personal data.',
    'Both require reasonable security safeguards.',
    'Neither imposes a general data localisation requirement.',
    'Both expect contracts with service providers or processors.',
  ],
  checklist: {
    title: 'If you already comply with the CCPA',
    items: [
      'Move from notice-and-opt-out to consent (or a section 7 use) for India.',
      'Cover every Indian business unit, whatever its size or revenue.',
      'Add breach reporting to the Data Protection Board and affected people.',
      'Apply verifiable parental consent to everyone under 18.',
      'Publish a grievance channel with a response period of no more than 90 days.',
      'Add the right to nominate and a published contact person or DPO.',
    ],
  },
  faqs: [
    {
      q: 'What is the main difference between DPDPA and CCPA?',
      a: "The main difference is the opt-out vs opt-in approach. CCPA gives consumers the right to opt-out of the 'sale' or 'sharing' of their personal data. DPDPA is based primarily on explicit, opt-in consent before processing begins.",
    },
    {
      q: 'Which law has higher penalties: DPDPA or CCPA?',
      a: 'CCPA administrative fines are up to US$2,663 per violation or US$7,988 for intentional violations or those involving minors (amounts adjusted for inflation from January 2025), which can add up to millions in data breaches. DPDPA imposes fixed maximum penalties per incident, reaching up to ₹250 crore (approx $30 million).',
    },
    {
      q: 'Does CCPA require data localisation?',
      a: 'No, CCPA does not require data localisation. However, specific federal sectoral laws in the US (like HIPAA for healthcare) have strict residency requirements. DPDPA also does not mandate general localisation but allows the government to restrict transfers.',
    },
    {
      q: 'Does the CCPA apply to Indian companies?',
      a: 'It can. An Indian company that does business in California and meets one of the CCPA thresholds must comply for its California consumers, in addition to the DPDP Act for its processing in India.',
    },
  ],
  sources: [
    ...DPDP_SOURCES,
    { label: 'California Consumer Privacy Act — California Attorney General', href: 'https://oag.ca.gov/privacy/ccpa' },
    { label: 'California Privacy Protection Agency', href: 'https://cppa.ca.gov/' },
  ],
  related: [
    { label: 'CCPA/CPRA overview', href: '/resources/guides/ccpa-cpra-overview' },
    { label: 'DPDP Act complete guide', href: '/resources/guides/dpdpa-2023-complete-guide' },
    { label: 'United States privacy profile', href: '/country/usa' },
  ],
  cta: {
    title: 'Operating in both India and the US?',
    body: 'Our experts can help you build a unified compliance framework that satisfies both DPDPA and CCPA.',
  },
};
