import { DPDP, DPDP_SOURCES, type Comparison } from './types';

export const DPDPA_VS_GDPR: Comparison = {
  slug: 'dpdpa-vs-gdpr',
  h1: 'DPDPA vs GDPR: Key Differences',
  intro:
    "A complete comparison of India's Digital Personal Data Protection Act 2023 and the European Union's General Data Protection Regulation.",
  other: {
    short: 'GDPR',
    name: 'General Data Protection Regulation (EU) 2016/679',
    jurisdiction: 'European Union',
    flag: '🇪🇺',
    inForce: 'Applies since 25 May 2018',
    regulator: 'National supervisory authorities, coordinated by the EDPB',
    countryId: 'eu',
  },
  verdict: [
    'The GDPR is broader: it covers all personal data, gives six lawful bases and more individual rights.',
    'The DPDP Act is narrower but stricter in places: only consent or listed legitimate uses, every breach reported, and children defined as under 18.',
    'A GDPR programme is a strong start for DPDP compliance, but notices, consent, children’s data and breach procedures need India-specific changes.',
  ],
  stats: [
    { label: 'Lawful grounds', dpdp: '2', other: '6' },
    { label: 'Child age', dpdp: 'Under 18', other: 'Under 16*' },
    { label: 'Breach to regulator', dpdp: 'Every breach', other: 'If risk, in 72h' },
    { label: 'Maximum penalty', dpdp: '₹250 crore', other: '€20m or 4%' },
  ],
  groups: [
    {
      id: 'scope',
      title: 'Scope and key terms',
      rows: [
        { topic: 'Term for individual', dpdp: 'Data Principal', other: 'Data Subject', diff: 'similar', dpdpRef: DPDP.s(2), otherRef: 'Art. 4(1)' },
        { topic: 'Term for company', dpdp: 'Data Fiduciary', other: 'Data Controller', diff: 'similar', dpdpRef: DPDP.s(2), otherRef: 'Art. 4(7)' },
        { topic: 'Data covered', dpdp: 'Digital personal data, including offline data later digitised', other: 'All personal data processed by automated means or in a filing system, including paper records', diff: 'different', dpdpRef: DPDP.s(3), otherRef: 'Art. 2' },
        { topic: 'Reach outside the territory', dpdp: 'Processing outside India connected with offering goods or services to people in India', other: 'Offering goods or services to people in the EU, or monitoring their behaviour there', diff: 'similar', dpdpRef: DPDP.s(3), otherRef: 'Art. 3' },
        { topic: 'Publicly available data', dpdp: 'Excluded when made public by the Data Principal or under a legal duty', other: 'Still protected; the GDPR applies to public data', diff: 'different', dpdpRef: DPDP.s(3) },
        { topic: 'Sensitive data category', dpdp: 'None; all personal data treated alike', other: 'Special categories (health, biometrics, religion and others) need an Art. 9 condition', diff: 'different', otherRef: 'Art. 9' },
      ],
    },
    {
      id: 'grounds',
      title: 'Lawful grounds, consent and notice',
      rows: [
        { topic: 'Lawful Bases', dpdp: '2 (Consent & Legitimate Uses)', other: '6 (including Legitimate Interests)', diff: 'different', dpdpRef: DPDP.s(4), otherRef: 'Art. 6' },
        { topic: 'Legitimate interests / contract', dpdp: 'Not available as general grounds; only the uses listed in section 7', other: 'Both available (Art. 6(1)(b) and (f))', diff: 'different', dpdpRef: DPDP.s(7) },
        { topic: 'Standard of consent', dpdp: 'Free, specific, informed, unconditional, unambiguous, by clear affirmative action', other: 'Freely given, specific, informed, unambiguous, by clear affirmative action', diff: 'similar', dpdpRef: DPDP.s(6), otherRef: 'Art. 4(11), 7' },
        { topic: 'Notice', dpdp: 'Stand-alone, plain-language notice with itemised data and purposes; available in English or Eighth Schedule languages', other: 'Detailed information under Art. 13–14 (identity, purposes, bases, recipients, retention, rights)', diff: 'similar', dpdpRef: DPDP.r(3), otherRef: 'Art. 13–14' },
        { topic: 'Consent Managers', dpdp: 'Registered Consent Managers let people give, manage and withdraw consent', other: 'No equivalent', diff: 'different', dpdpRef: DPDP.r(4) },
      ],
    },
    {
      id: 'rights',
      title: 'Rights of individuals',
      rows: [
        { topic: 'Access', dpdp: 'Summary of data processed, processing activities and recipients', other: 'Copy of the data plus detailed information', diff: 'similar', dpdpRef: DPDP.s(11), otherRef: 'Art. 15' },
        { topic: 'Correction and erasure', dpdp: 'Correction, completion, updating and erasure', other: 'Rectification and erasure (“right to be forgotten”)', diff: 'similar', dpdpRef: DPDP.s(12), otherRef: 'Art. 16–17' },
        { topic: 'Portability', dpdp: 'No right to data portability', other: 'Right to data portability', diff: 'different', otherRef: 'Art. 20' },
        { topic: 'Objection and restriction', dpdp: 'No general right; consent can be withdrawn at any time', other: 'Rights to object and to restrict processing', diff: 'different', dpdpRef: DPDP.s(6), otherRef: 'Art. 18, 21' },
        { topic: 'Automated decisions', dpdp: 'No specific right', other: 'Right not to be subject to solely automated decisions with significant effects', diff: 'different', otherRef: 'Art. 22' },
        { topic: 'Nomination', dpdp: 'Right to nominate someone to act after death or incapacity', other: 'No equivalent', diff: 'different', dpdpRef: DPDP.s(14) },
        { topic: 'Response time', dpdp: 'Published period, not more than 90 days for grievances', other: 'One month, extendable by two months', diff: 'different', dpdpRef: DPDP.r(14), otherRef: 'Art. 12(3)' },
      ],
    },
    {
      id: 'obligations',
      title: 'Obligations of organisations',
      rows: [
        { topic: 'Children', dpdp: 'Under 18; verifiable parental consent; no tracking, behavioural monitoring or targeted ads', other: 'Online services: parental consent under 16 (Member States may set 13–15)', diff: 'different', dpdpRef: DPDP.s(9), otherRef: 'Art. 8' },
        { topic: 'Breach notification', dpdp: 'Every breach to the Board and each affected person without delay; detailed report to the Board within 72 hours', other: 'To the regulator within 72 hours unless unlikely to result in risk; to individuals if high risk', diff: 'different', dpdpRef: DPDP.r(7), otherRef: 'Art. 33–34' },
        { topic: 'DPO Requirement', dpdp: 'Only for SDFs', other: 'Broad requirement for public/high-risk', diff: 'different', dpdpRef: DPDP.s(10), otherRef: 'Art. 37' },
        { topic: 'Impact assessment', dpdp: 'Annual DPIA and audit for Significant Data Fiduciaries', other: 'DPIA before high-risk processing, for any controller', diff: 'different', dpdpRef: DPDP.r(13), otherRef: 'Art. 35' },
        { topic: 'Security', dpdp: 'Reasonable safeguards, with minimum measures and one-year log retention in Rule 6', other: 'Appropriate technical and organisational measures (Art. 32)', diff: 'similar', dpdpRef: DPDP.r(6), otherRef: 'Art. 32' },
        { topic: 'Processors', dpdp: 'Duties sit with the Data Fiduciary; processors bound by contract', other: 'Processors have direct duties and liability', diff: 'different', dpdpRef: DPDP.s(8), otherRef: 'Art. 28' },
        { topic: 'Records of processing', dpdp: 'No general register; logs kept for one year', other: 'Records of processing activities (Art. 30)', diff: 'different', dpdpRef: DPDP.r(6), otherRef: 'Art. 30' },
      ],
    },
    {
      id: 'transfers',
      title: 'Cross-border transfers',
      rows: [
        { topic: 'Cross-Border Transfer', dpdp: 'Allowed unless the Government restricts a country by notification (negative list)', other: 'Allowed with adequacy, appropriate safeguards (SCCs, BCRs) or a listed derogation', diff: 'different', dpdpRef: DPDP.s(16), otherRef: 'Art. 44–49' },
        { topic: 'Localisation', dpdp: 'None in general; SDFs may be required to keep specified data in India; sector rules (e.g. RBI) apply', other: 'No localisation requirement', diff: 'similar', dpdpRef: DPDP.r(13) },
      ],
    },
    {
      id: 'enforcement',
      title: 'Enforcement',
      rows: [
        { topic: 'Regulator', dpdp: 'Data Protection Board of India, a digital office', other: 'Independent authority in each Member State; EDPB ensures consistency', diff: 'different', dpdpRef: DPDP.s(18) },
        { topic: 'Max Penalty', dpdp: '₹250 Crore (Fixed)', other: '€20M or 4% of turnover', diff: 'different', dpdpRef: DPDP.s(33), otherRef: 'Art. 83' },
        { topic: 'Compensation to individuals', dpdp: 'None; penalties go to the Consolidated Fund of India', other: 'Right to compensation for material or non-material damage', diff: 'different', dpdpRef: DPDP.s(34), otherRef: 'Art. 82' },
        { topic: 'Appeals', dpdp: 'To TDSAT within 60 days', other: 'To national courts', diff: 'different', dpdpRef: DPDP.s(29) },
      ],
    },
  ],
  keyDifferences: [
    { title: 'No legitimate interests in India', body: 'Under the GDPR, analytics, fraud checks and direct marketing are often based on legitimate interests. The DPDP Act has no such ground: you need consent unless a section 7 use fits. Review every processing activity that relies on Article 6(1)(f).' },
    { title: 'Every breach is reportable', body: 'The GDPR lets controllers skip notification when a breach is unlikely to cause risk. Under the DPDP Rules, every personal data breach must be reported to the Board and to affected people, with a detailed report within 72 hours.' },
    { title: 'Children are under 18', body: 'GDPR parental consent applies to online services for children under 16 at most. India covers everyone under 18, needs verifiable parental consent and bans tracking and targeted advertising aimed at children.' },
    { title: 'Transfers are open by default', body: 'The GDPR restricts transfers unless a Chapter V tool applies. India allows transfers to any country not restricted by notification, though sector rules such as RBI’s payment data localisation still apply.' },
    { title: 'Fewer rights, fixed penalties', body: 'India has no portability, objection or automated-decision rights, but adds nomination. Penalties are fixed caps up to ₹250 crore per instance, not a percentage of turnover, and individuals get no compensation.' },
  ],
  similarities: [
    'Both apply outside their territory when goods or services are offered to people there.',
    'Both require consent to be specific, informed, unambiguous and given by a clear affirmative action.',
    'Both give rights of access, correction and erasure, and require security safeguards.',
    'Both use a 72-hour clock for reporting breaches to the regulator.',
    'Both require impact assessments and a DPO for higher-risk organisations.',
  ],
  checklist: {
    title: 'If you already comply with the GDPR',
    items: [
      'Replace legitimate-interest processing with consent or a section 7 use.',
      'Rewrite privacy notices to the Rule 3 format and offer Eighth Schedule languages on request.',
      'Extend breach procedures to report every breach to the Board and affected people.',
      'Raise the child age to 18 and add verifiable parental consent; stop targeted ads to minors.',
      'Publish how people can exercise rights and a grievance period of no more than 90 days.',
      'Add the right to nominate and a contact person or DPO on your website or app.',
      'Check sector localisation rules (RBI, SEBI, IRDAI) before transferring data abroad.',
    ],
  },
  faqs: [
    {
      q: 'What is the main difference between DPDPA and GDPR?',
      a: "The main difference is their approach to legal bases and data transfers. GDPR has 6 lawful bases (including legitimate interests) and uses an 'adequacy' model for data transfers. DPDPA has only 2 lawful bases (consent and specific legitimate uses) and uses a 'blacklist' model for transfers, allowing them by default unless restricted.",
    },
    {
      q: 'Which law has higher penalties: DPDPA or GDPR?',
      a: 'GDPR penalties scale with company size, reaching up to €20 million or 4% of global annual turnover. DPDPA penalties are fixed amounts, reaching up to ₹250 crore (approx $30 million). For large multinationals, GDPR fines are higher; for smaller businesses, DPDPA penalties can be equally severe.',
    },
    {
      q: 'Is a DPO required under both DPDPA and GDPR?',
      a: 'No. Under GDPR, a DPO is mandatory for public authorities and organizations doing large-scale monitoring or processing sensitive data. Under DPDPA, a DPO is mandatory only for entities notified as Significant Data Fiduciaries (SDFs) by the government.',
    },
    {
      q: 'Does GDPR compliance mean DPDP compliance?',
      a: 'No. Much of a GDPR programme can be reused, but the DPDP Act needs changes for lawful grounds (no legitimate interests), notices, children under 18, reporting every breach, grievance timelines and nomination.',
    },
    {
      q: 'Do both laws apply to an Indian company with EU customers?',
      a: 'Yes, they can. The GDPR applies if the company offers goods or services to people in the EU or monitors their behaviour there, and the DPDP Act applies to its processing of digital personal data in India.',
    },
  ],
  sources: [
    ...DPDP_SOURCES,
    { label: 'GDPR — Regulation (EU) 2016/679, EUR-Lex', href: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
    { label: 'European Data Protection Board', href: 'https://edpb.europa.eu' },
  ],
  related: [
    { label: 'GDPR vs DPDPA guide', href: '/resources/guides/gdpr-vs-dpdpa' },
    { label: 'GDPR essentials for Indian companies', href: '/resources/guides/gdpr-essentials-indian-companies' },
    { label: 'Cross-border data transfer guide', href: '/resources/guides/cross-border-data-transfer' },
  ],
  cta: {
    title: 'Need help with multi-jurisdictional compliance?',
    body: 'Our experts can help you build a unified privacy program that covers both DPDPA and GDPR.',
  },
};
