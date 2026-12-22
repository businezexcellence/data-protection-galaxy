import { DPDP, DPDP_SOURCES, type Comparison } from './types';

export const DPDPA_VS_PIPL: Comparison = {
  slug: 'dpdpa-vs-pipl',
  h1: 'DPDPA vs PIPL: Key Differences',
  intro:
    "A complete comparison of India's Digital Personal Data Protection Act 2023 and China's Personal Information Protection Law (PIPL).",
  other: {
    short: 'PIPL',
    name: 'Personal Information Protection Law of the People’s Republic of China',
    jurisdiction: 'China',
    flag: '🇨🇳',
    inForce: 'In force since 1 November 2021',
    regulator: 'Cyberspace Administration of China (CAC) and other State Council departments',
    countryId: 'china',
  },
  verdict: [
    'Both laws are consent-centred, but the PIPL adds more lawful bases, a sensitive-data category and “separate consent” for risky processing.',
    'The biggest gap is data leaving the country: India allows transfers unless restricted; China requires a CAC route and local storage for some handlers.',
    'The PIPL asks more of every handler (impact assessments, audits, a representative in China); the DPDP Act reserves most extra duties for Significant Data Fiduciaries.',
  ],
  stats: [
    { label: 'Lawful grounds', dpdp: '2', other: '7' },
    { label: 'Child age', dpdp: 'Under 18', other: 'Under 14' },
    { label: 'Data leaving country', dpdp: 'Open*', other: 'CAC route' },
    { label: 'Maximum penalty', dpdp: '₹250 crore', other: 'RMB 50m or 5%' },
  ],
  groups: [
    {
      id: 'scope',
      title: 'Scope and key terms',
      rows: [
        { topic: 'Term for Individual', dpdp: 'Data Principal', other: 'Individual / Data Subject', diff: 'similar', dpdpRef: DPDP.s(2) },
        { topic: 'Term for company', dpdp: 'Data Fiduciary', other: 'Personal information handler', diff: 'similar', dpdpRef: DPDP.s(2), otherRef: 'Art. 73' },
        { topic: 'Data covered', dpdp: 'Digital personal data, including offline data later digitised', other: 'Personal information in electronic or other form', diff: 'different', dpdpRef: DPDP.s(3), otherRef: 'Art. 4' },
        { topic: 'Reach outside the territory', dpdp: 'Processing outside India connected with offering goods or services to people in India', other: 'Providing products or services to people in China, or analysing or assessing their behaviour', diff: 'similar', dpdpRef: DPDP.s(3), otherRef: 'Art. 3' },
        { topic: 'Local representative', dpdp: 'Not required', other: 'Offshore handlers must set up a dedicated entity or appoint a representative in China', diff: 'different', otherRef: 'Art. 53' },
        { topic: 'Sensitive data', dpdp: 'No separate category', other: 'Sensitive personal information (biometrics, religion, health, financial accounts, location, under-14s’ data) with stricter rules', diff: 'different', otherRef: 'Art. 28–32' },
      ],
    },
    {
      id: 'grounds',
      title: 'Lawful grounds and consent',
      rows: [
        { topic: 'Lawful grounds', dpdp: 'Consent or a listed legitimate use', other: 'Consent plus six other grounds, including contract, HR management, legal duties and emergencies', diff: 'different', dpdpRef: DPDP.s(4), otherRef: 'Art. 13' },
        { topic: 'Separate consent', dpdp: 'Not a concept; consent must be specific to each purpose', other: 'Separate consent for sensitive data, sharing with other handlers, public disclosure and transfers abroad', diff: 'different', dpdpRef: DPDP.s(6), otherRef: 'Art. 23, 29, 39' },
        { topic: 'Notice', dpdp: 'Stand-alone notice with itemised data and purposes', other: 'Notice of handler identity, purposes, methods, retention and how to exercise rights', diff: 'similar', dpdpRef: DPDP.r(3), otherRef: 'Art. 17' },
        { topic: 'Publicly available data', dpdp: 'Excluded when made public by the person or under a legal duty', other: 'May be processed within a reasonable scope', diff: 'similar', dpdpRef: DPDP.s(3), otherRef: 'Art. 27' },
      ],
    },
    {
      id: 'rights',
      title: 'Rights of individuals',
      rows: [
        { topic: 'Access and copy', dpdp: 'Summary of data, processing and recipients', other: 'Right to consult and copy personal information', diff: 'similar', dpdpRef: DPDP.s(11), otherRef: 'Art. 45' },
        { topic: 'Correction and deletion', dpdp: 'Correction, completion, updating and erasure', other: 'Correction, supplementation and deletion', diff: 'similar', dpdpRef: DPDP.s(12), otherRef: 'Art. 46–47' },
        { topic: 'Portability', dpdp: 'No right to portability', other: 'Transfer to another handler where CAC conditions are met', diff: 'different', otherRef: 'Art. 45' },
        { topic: 'Automated decisions', dpdp: 'No specific right', other: 'Right to an explanation and to refuse decisions made solely by automated means with major impact', diff: 'different', otherRef: 'Art. 24' },
        { topic: 'After death', dpdp: 'Nominee exercises rights after death or incapacity', other: 'Close relatives may exercise certain rights over a deceased person’s data', diff: 'similar', dpdpRef: DPDP.s(14), otherRef: 'Art. 49' },
      ],
    },
    {
      id: 'obligations',
      title: 'Obligations of organisations',
      rows: [
        { topic: 'Children', dpdp: 'Under 18; verifiable parental consent; no tracking or targeted ads', other: 'Under 14: parental consent and data treated as sensitive', diff: 'different', dpdpRef: DPDP.s(9), otherRef: 'Art. 28, 31' },
        { topic: 'Breach notification', dpdp: 'Every breach to the Board and affected people without delay; detailed report in 72 hours', other: 'Take remedial measures and notify the authorities and individuals immediately', diff: 'similar', dpdpRef: DPDP.r(7), otherRef: 'Art. 57' },
        { topic: 'Impact assessment', dpdp: 'Annual DPIA for Significant Data Fiduciaries only', other: 'Personal information protection impact assessment for sensitive data, automated decisions, sharing, transfers abroad and other high-risk handling', diff: 'different', dpdpRef: DPDP.r(13), otherRef: 'Art. 55–56' },
        { topic: 'Protection officer', dpdp: 'DPO only for Significant Data Fiduciaries', other: 'Required for handlers reaching CAC-set volumes', diff: 'different', dpdpRef: DPDP.s(10), otherRef: 'Art. 52' },
        { topic: 'Compliance audits', dpdp: 'Independent audit for Significant Data Fiduciaries', other: 'Regular compliance audits for handlers', diff: 'different', dpdpRef: DPDP.s(10), otherRef: 'Art. 54' },
        { topic: 'Large platforms', dpdp: 'Extra duties through SDF notification', other: 'Gatekeeper duties for platforms with very large user numbers, including independent oversight bodies', diff: 'similar', dpdpRef: DPDP.s(10), otherRef: 'Art. 58' },
      ],
    },
    {
      id: 'transfers',
      title: 'Cross-border transfers and localisation',
      rows: [
        { topic: 'Cross-Border Transfer', dpdp: 'Allowed unless restricted (Blacklist)', other: 'Strict security assessments/localisation', diff: 'different', dpdpRef: DPDP.s(16), otherRef: 'Art. 38–40' },
        { topic: 'Transfer routes', dpdp: 'No approval needed; subject to Rule 15 and sector rules', other: 'CAC security assessment, standard contract or certification, plus separate consent', diff: 'different', dpdpRef: DPDP.r(15), otherRef: 'Art. 38–39' },
        { topic: 'Data Localisation', dpdp: 'Sector-specific only', other: 'Broad localisation for important data', diff: 'different', dpdpRef: DPDP.r(13), otherRef: 'Art. 40' },
      ],
    },
    {
      id: 'enforcement',
      title: 'Enforcement',
      rows: [
        { topic: 'Regulator', dpdp: 'Data Protection Board of India', other: 'CAC & multiple other authorities', diff: 'different', dpdpRef: DPDP.s(18), otherRef: 'Art. 60' },
        { topic: 'Max Penalty', dpdp: '₹250 Crore', other: 'RMB 50M or 5% of turnover', diff: 'different', dpdpRef: DPDP.s(33), otherRef: 'Art. 66' },
        { topic: 'Personal liability', dpdp: 'None for officers under the Act', other: 'Fines and bans for responsible managers', diff: 'different', otherRef: 'Art. 66' },
        { topic: 'Other sanctions', dpdp: 'Blocking of a platform after repeated penalties (section 37)', other: 'Suspension of business, revocation of licences, corrective orders', diff: 'similar', dpdpRef: DPDP.s(37), otherRef: 'Art. 66' },
      ],
    },
  ],
  keyDifferences: [
    { title: 'Transfers abroad', body: 'India allows transfers unless the Government restricts a country. China requires a CAC security assessment, its standard contract or certification, plus separate consent, and some handlers must store data in China.' },
    { title: 'Sensitive data and separate consent', body: 'The PIPL treats biometrics, health, financial accounts, location and under-14s’ data as sensitive and needs separate consent for several activities. The DPDP Act treats all personal data the same.' },
    { title: 'Duties for every handler', body: 'Under the PIPL, impact assessments and regular audits apply widely. In India, DPIAs, audits and a DPO are required only of Significant Data Fiduciaries.' },
    { title: 'Children', body: 'China’s special rules apply below 14; India’s apply to everyone under 18 and include a ban on tracking and targeted ads.' },
    { title: 'Penalties and individuals', body: 'The PIPL can fine up to 5% of annual turnover and punish responsible managers personally. India uses fixed caps up to ₹250 crore and no personal liability under the Act.' },
  ],
  similarities: [
    'Both are consent-centred laws with clear notice requirements.',
    'Both apply to foreign companies serving people in their country.',
    'Both give rights to access, correct and delete personal data.',
    'Both require breach notification to the regulator and to individuals.',
    'Both impose extra duties on very large or high-risk organisations.',
  ],
  checklist: {
    title: 'If you operate in both India and China',
    items: [
      'Map which data leaves China and which CAC transfer route applies.',
      'Keep separate consent records for China’s sensitive data and transfers.',
      'Use one breach procedure that meets both: the Board within 72 hours in India, immediate notice in China.',
      'Apply India’s under-18 rules and China’s under-14 rules for children.',
      'Run PIPIAs in China; plan for DPIAs if notified as an SDF in India.',
      'Check RBI and other sector localisation rules for India.',
    ],
  },
  faqs: [
    {
      q: 'What is the main difference between DPDPA and PIPL?',
      a: "The main difference is their approach to cross-border data transfers and localisation. China's PIPL imposes strict data localisation and security assessments for transferring data outside China. India's DPDPA allows cross-border transfers by default unless the government restricts specific countries (a blacklist approach).",
    },
    {
      q: 'Which law has higher penalties: DPDPA or PIPL?',
      a: "Both have severe penalties. India's DPDPA has fixed maximum penalties up to ₹250 crore. China's PIPL can impose fines up to RMB 50 million or 5% of the previous year's turnover, and in severe cases, the responsible individuals can also face personal fines and business suspension.",
    },
    {
      q: 'How do the regulatory bodies differ?',
      a: "India's DPDPA is enforced by the Data Protection Board of India (DPBI), a newly established quasi-judicial body. China's PIPL is enforced by multiple authorities, including the Cyberspace Administration of China (CAC), the State Council departments, and local cyberspace authorities.",
    },
    {
      q: 'Does the PIPL apply to Indian companies?',
      a: 'Yes, if they provide products or services to people in China or analyse their behaviour. Such companies must also set up a dedicated entity or appoint a representative in China.',
    },
  ],
  sources: [...DPDP_SOURCES],
  related: [
    { label: 'China privacy profile', href: '/country/china' },
    { label: 'Cross-border data transfer guide', href: '/resources/guides/cross-border-data-transfer' },
    { label: 'DPIA guide', href: '/resources/guides/dpia-guide' },
  ],
  cta: {
    title: 'Operating in both India and China?',
    body: 'Our experts can help you navigate the strict data localisation and transfer requirements of both DPDPA and PIPL.',
  },
};
