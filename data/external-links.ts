// External links for /resources/links.
// Every URL below was opened and checked in a browser on 22 December 2026.
// The ten links from the original page are kept (same titles and descriptions);
// their URLs were corrected where needed (Data Protection Board now live at dpbi.gov.in).

export type LinkGroupId = 'india-gov' | 'india-law' | 'intl-law' | 'intl-authority' | 'global';

export type ExternalLink = {
  title: string;
  description: string;
  url: string;
  /** Domain shown on the card. */
  host: string;
  group: LinkGroupId;
  /** Short tag: country / region or document type. */
  tag: string;
  /** True for the few non-government reference sites. */
  unofficial?: boolean;
  /** Opens a PDF. */
  pdf?: boolean;
};

export const LINK_GROUPS: { id: LinkGroupId; title: string; blurb: string }[] = [
  { id: 'india-law', title: 'India — official law texts', blurb: 'The DPDP Act and Rules as published in the Gazette of India.' },
  { id: 'india-gov', title: 'India — government and regulators', blurb: 'Ministries, the Data Protection Board and sector regulators.' },
  { id: 'intl-law', title: 'International laws', blurb: 'Official texts of major data protection and AI laws.' },
  { id: 'intl-authority', title: 'Data protection authorities worldwide', blurb: 'Regulators that enforce privacy law in other countries.' },
  { id: 'global', title: 'Global frameworks and trackers', blurb: 'International standards and country-by-country overviews.' },
];

export const EXTERNAL_LINKS: ExternalLink[] = [
  // ───── India: law texts ─────
  {
    title: 'Digital Personal Data Protection Act, 2023',
    description: 'Full text of the Digital Personal Data Protection Act, 2023.',
    url: 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf',
    host: 'meity.gov.in',
    group: 'india-law',
    tag: 'Gazette · 11 Aug 2023',
    pdf: true,
  },
  {
    title: 'DPDP Rules, 2025',
    description: 'Rules framed under the Digital Personal Data Protection Act, 2023.',
    url: 'https://egazette.gov.in/WriteReadData/2025/267650.pdf',
    host: 'egazette.gov.in',
    group: 'india-law',
    tag: 'G.S.R. 846(E) · 13 Nov 2025',
    pdf: true,
  },
  {
    title: 'MeitY — Acts and Policies',
    description: 'MeitY’s official list of Acts, Rules and policy documents, including DPDP and IT Rules documents.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
    host: 'meity.gov.in',
    group: 'india-law',
    tag: 'Document library',
  },
  {
    title: 'The Gazette of India (eGazette)',
    description: 'Official publication of all central notifications, rules and orders.',
    url: 'https://egazette.gov.in/',
    host: 'egazette.gov.in',
    group: 'india-law',
    tag: 'Gazette',
  },
  {
    title: 'India Code',
    description: 'Official repository of all Central Acts and subordinate legislation, maintained by the Legislative Department.',
    url: 'https://indiacode.gov.in/',
    host: 'indiacode.gov.in',
    group: 'india-law',
    tag: 'Acts & Rules',
  },

  // ───── India: government and regulators ─────
  {
    title: 'Ministry of Electronics and Information Technology',
    description: 'Official website of MeitY - nodal ministry for the DPDP Act.',
    url: 'https://www.meity.gov.in',
    host: 'meity.gov.in',
    group: 'india-gov',
    tag: 'Ministry',
  },
  {
    title: 'Data Protection Board of India',
    description: 'Official website of the Data Protection Board established under the DPDP Act.',
    url: 'https://dpbi.gov.in/',
    host: 'dpbi.gov.in',
    group: 'india-gov',
    tag: 'Regulator',
  },
  {
    title: 'CERT-In',
    description: 'Indian Computer Emergency Response Team: cyber security advisories, directions and incident reporting.',
    url: 'https://www.cert-in.org.in/',
    host: 'cert-in.org.in',
    group: 'india-gov',
    tag: 'Cyber security',
  },
  {
    title: 'IndiaAI',
    description: 'MeitY’s IndiaAI Mission portal, home of India’s AI governance work and resources.',
    url: 'https://indiaai.gov.in/',
    host: 'indiaai.gov.in',
    group: 'india-gov',
    tag: 'AI',
  },
  {
    title: 'Reserve Bank of India',
    description: 'Banking and payments regulator: data localisation, cyber security and digital lending rules.',
    url: 'https://www.rbi.org.in/',
    host: 'rbi.org.in',
    group: 'india-gov',
    tag: 'Banking',
  },
  {
    title: 'Securities and Exchange Board of India',
    description: 'Securities market regulator: Cybersecurity and Cyber Resilience Framework and cloud rules.',
    url: 'https://www.sebi.gov.in/',
    host: 'sebi.gov.in',
    group: 'india-gov',
    tag: 'Securities',
  },
  {
    title: 'Insurance Regulatory and Development Authority of India',
    description: 'Insurance regulator: information and cyber security guidelines for insurers.',
    url: 'https://irdai.gov.in/',
    host: 'irdai.gov.in',
    group: 'india-gov',
    tag: 'Insurance',
  },
  {
    title: 'Telecom Regulatory Authority of India',
    description: 'Telecom regulator: commercial communication (spam) rules and consumer protection.',
    url: 'https://www.trai.gov.in/',
    host: 'trai.gov.in',
    group: 'india-gov',
    tag: 'Telecom',
  },
  {
    title: 'Department of Telecommunications',
    description: 'Telecom department: Telecommunications Act, 2023 and Telecom Cyber Security Rules.',
    url: 'https://www.dot.gov.in/',
    host: 'dot.gov.in',
    group: 'india-gov',
    tag: 'Telecom',
  },
  {
    title: 'Unique Identification Authority of India',
    description: 'Aadhaar authority: Aadhaar lock, authentication history and Aadhaar regulations.',
    url: 'https://uidai.gov.in/en/',
    host: 'uidai.gov.in',
    group: 'india-gov',
    tag: 'Identity',
  },
  {
    title: 'National Cyber Crime Reporting Portal',
    description: 'Report cyber crime and online financial fraud. Helpline 1930.',
    url: 'https://cybercrime.gov.in/',
    host: 'cybercrime.gov.in',
    group: 'india-gov',
    tag: 'Cyber crime',
  },

  // ───── International laws ─────
  {
    title: 'GDPR — Regulation (EU) 2016/679 (official text)',
    description: 'The General Data Protection Regulation as published on EUR-Lex, the EU’s official law database.',
    url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    host: 'eur-lex.europa.eu',
    group: 'intl-law',
    tag: 'European Union',
  },
  {
    title: 'European Union - GDPR',
    description: 'General Data Protection Regulation of the European Union.',
    url: 'https://gdpr-info.eu',
    host: 'gdpr-info.eu',
    group: 'intl-law',
    tag: 'Reading copy',
    unofficial: true,
  },
  {
    title: 'EU AI Act — Regulation (EU) 2024/1689',
    description: 'The European Union’s Artificial Intelligence Act, official text on EUR-Lex.',
    url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
    host: 'eur-lex.europa.eu',
    group: 'intl-law',
    tag: 'European Union',
  },
  {
    title: 'UK Data Protection Act 2018',
    description: 'The UK’s data protection law, official text on legislation.gov.uk.',
    url: 'https://www.legislation.gov.uk/ukpga/2018/12/contents',
    host: 'legislation.gov.uk',
    group: 'intl-law',
    tag: 'United Kingdom',
  },
  {
    title: 'California Consumer Privacy Act (CCPA)',
    description: 'California\'s consumer privacy law.',
    url: 'https://oag.ca.gov/privacy/ccpa',
    host: 'oag.ca.gov',
    group: 'intl-law',
    tag: 'United States',
  },

  // ───── Authorities worldwide ─────
  {
    title: 'EDPB (European Data Protection Board)',
    description: 'Official website of the European Data Protection Board.',
    url: 'https://edpb.europa.eu',
    host: 'edpb.europa.eu',
    group: 'intl-authority',
    tag: 'European Union',
  },
  {
    title: 'European Data Protection Supervisor (EDPS)',
    description: 'Supervises how EU institutions process personal data.',
    url: 'https://www.edps.europa.eu/',
    host: 'edps.europa.eu',
    group: 'intl-authority',
    tag: 'European Union',
  },
  {
    title: 'European Commission — Data protection',
    description: 'EU data protection policy, adequacy decisions and standard contractual clauses.',
    url: 'https://commission.europa.eu/law/law-topic/data-protection_en',
    host: 'commission.europa.eu',
    group: 'intl-authority',
    tag: 'European Union',
  },
  {
    title: 'UK Information Commissioner\'s Office (ICO)',
    description: 'Official website of the UK\'s data protection authority.',
    url: 'https://ico.org.uk',
    host: 'ico.org.uk',
    group: 'intl-authority',
    tag: 'United Kingdom',
  },
  {
    title: 'CNIL',
    description: 'France’s data protection authority.',
    url: 'https://www.cnil.fr/en',
    host: 'cnil.fr',
    group: 'intl-authority',
    tag: 'France',
  },
  {
    title: 'Data Protection Commission (Ireland)',
    description: 'Ireland’s regulator, lead GDPR authority for many global technology companies.',
    url: 'https://www.dataprotection.ie/',
    host: 'dataprotection.ie',
    group: 'intl-authority',
    tag: 'Ireland',
  },
  {
    title: 'US Federal Trade Commission — Privacy and Security',
    description: 'FTC guidance for businesses on privacy and data security.',
    url: 'https://www.ftc.gov/business-guidance/privacy-security',
    host: 'ftc.gov',
    group: 'intl-authority',
    tag: 'United States',
  },
  {
    title: 'California Privacy Protection Agency (CPPA)',
    description: 'The agency that implements and enforces the California Consumer Privacy Act.',
    url: 'https://cppa.ca.gov/',
    host: 'cppa.ca.gov',
    group: 'intl-authority',
    tag: 'United States',
  },
  {
    title: 'Personal Data Protection Commission (Singapore)',
    description: 'Singapore’s regulator under the Personal Data Protection Act 2012.',
    url: 'https://www.pdpc.gov.sg/',
    host: 'pdpc.gov.sg',
    group: 'intl-authority',
    tag: 'Singapore',
  },
  {
    title: 'Office of the Australian Information Commissioner (OAIC)',
    description: 'Australia’s privacy and freedom of information regulator.',
    url: 'https://www.oaic.gov.au/',
    host: 'oaic.gov.au',
    group: 'intl-authority',
    tag: 'Australia',
  },
  {
    title: 'Office of the Privacy Commissioner of Canada',
    description: 'Canada’s federal privacy regulator.',
    url: 'https://www.priv.gc.ca/en/',
    host: 'priv.gc.ca',
    group: 'intl-authority',
    tag: 'Canada',
  },
  {
    title: 'Personal Information Protection Commission (Japan)',
    description: 'Japan’s regulator under the Act on the Protection of Personal Information.',
    url: 'https://www.ppc.go.jp/en/',
    host: 'ppc.go.jp',
    group: 'intl-authority',
    tag: 'Japan',
  },
  {
    title: 'ANPD (Brazil)',
    description: 'Brazil’s National Data Protection Authority under the LGPD (site in Portuguese).',
    url: 'https://www.gov.br/anpd/pt-br',
    host: 'gov.br',
    group: 'intl-authority',
    tag: 'Brazil',
  },
  {
    title: 'Information Regulator (South Africa)',
    description: 'Official website of the Information Regulator of South Africa.',
    url: 'https://www.justice.gov.za/inforeg/',
    host: 'justice.gov.za',
    group: 'intl-authority',
    tag: 'South Africa',
  },

  // ───── Global ─────
  {
    title: 'UNCTAD Data Protection Laws',
    description: 'Global overview of data protection laws by country.',
    url: 'https://unctad.org/page/data-protection-and-privacy-legislation-worldwide',
    host: 'unctad.org',
    group: 'global',
    tag: 'United Nations',
  },
  {
    title: 'OECD Privacy Guidelines',
    description: 'The OECD Recommendation on the Protection of Privacy and Transborder Flows of Personal Data.',
    url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0188',
    host: 'oecd.org',
    group: 'global',
    tag: 'OECD',
  },
  {
    title: 'Council of Europe — Convention 108 and 108+',
    description: 'The first binding international treaty on data protection, and its modernised protocol.',
    url: 'https://www.coe.int/en/web/data-protection/convention108-and-protocol',
    host: 'coe.int',
    group: 'global',
    tag: 'Council of Europe',
  },
];

export const LINKS_CHECKED = '22 December 2026';
