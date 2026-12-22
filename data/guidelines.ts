// Official guidelines, circulars, rules and notifications on data protection,
// cyber security and AI in India. Every link points to the issuing authority's
// own website (or another Government of India website where the authority
// does not host the file itself). Legal Galaxy does not host or alter these
// documents; always rely on the official source.
//
// To add a document: add one object to OFFICIAL_DOCS. Keep `date` as YYYY-MM-DD.

export type AuthorityId =
  | 'meity'
  | 'dpb'
  | 'certin'
  | 'rbi'
  | 'sebi'
  | 'irdai'
  | 'dot'
  | 'nha';

export type Authority = {
  id: AuthorityId;
  short: string;
  name: string;
  /** Badge colours (our own design, not the authority's logo). */
  color: string;
  ring: string;
  site: string;
  siteLabel: string;
};

export const AUTHORITIES: Authority[] = [
  {
    id: 'meity',
    short: 'MeitY',
    name: 'Ministry of Electronics and Information Technology',
    color: '#2563eb',
    ring: 'rgba(37,99,235,.45)',
    site: 'https://www.meity.gov.in/documents/act-and-policies',
    siteLabel: 'meity.gov.in',
  },
  {
    id: 'dpb',
    short: 'DPBI',
    name: 'Data Protection Board of India',
    color: '#0d9488',
    ring: 'rgba(13,148,136,.45)',
    site: 'https://dpbi.gov.in/',
    siteLabel: 'dpbi.gov.in',
  },
  {
    id: 'certin',
    short: 'CERT-In',
    name: 'Indian Computer Emergency Response Team',
    color: '#dc2626',
    ring: 'rgba(220,38,38,.45)',
    site: 'https://www.cert-in.org.in/',
    siteLabel: 'cert-in.org.in',
  },
  {
    id: 'rbi',
    short: 'RBI',
    name: 'Reserve Bank of India',
    color: '#b45309',
    ring: 'rgba(180,83,9,.5)',
    site: 'https://www.rbi.org.in/',
    siteLabel: 'rbi.org.in',
  },
  {
    id: 'sebi',
    short: 'SEBI',
    name: 'Securities and Exchange Board of India',
    color: '#7c3aed',
    ring: 'rgba(124,58,237,.45)',
    site: 'https://www.sebi.gov.in/',
    siteLabel: 'sebi.gov.in',
  },
  {
    id: 'irdai',
    short: 'IRDAI',
    name: 'Insurance Regulatory and Development Authority of India',
    color: '#0891b2',
    ring: 'rgba(8,145,178,.45)',
    site: 'https://irdai.gov.in/',
    siteLabel: 'irdai.gov.in',
  },
  {
    id: 'dot',
    short: 'DoT',
    name: 'Department of Telecommunications',
    color: '#4f46e5',
    ring: 'rgba(79,70,229,.45)',
    site: 'https://eservices.dot.gov.in/telecom-cyber-security',
    siteLabel: 'dot.gov.in',
  },
  {
    id: 'nha',
    short: 'NHA',
    name: 'National Health Authority (Ayushman Bharat Digital Mission)',
    color: '#16a34a',
    ring: 'rgba(22,163,74,.45)',
    site: 'https://abdm.gov.in/',
    siteLabel: 'abdm.gov.in',
  },
];

export const AUTHORITY_MAP: Record<AuthorityId, Authority> = Object.fromEntries(
  AUTHORITIES.map((a) => [a.id, a]),
) as Record<AuthorityId, Authority>;

export type DocType =
  | 'Act'
  | 'Rules'
  | 'Notification'
  | 'Directions'
  | 'Circular'
  | 'Guidelines'
  | 'FAQs'
  | 'Framework'
  | 'Policy'
  | 'Report'
  | 'Explainer';

export type DocStatus = 'In force' | 'Phased' | 'Withdrawn' | 'Guidance';

export type Topic =
  | 'DPDP Act'
  | 'Data Protection Board'
  | 'Cyber Security'
  | 'Incident Reporting'
  | 'AI Governance'
  | 'Banking & Payments'
  | 'Securities'
  | 'Insurance'
  | 'Telecom'
  | 'Health Data'
  | 'Cloud & Outsourcing'
  | 'Intermediaries';

export type OfficialDoc = {
  id: string;
  title: string;
  authority: AuthorityId;
  type: DocType;
  /** Official reference / notification number, if any. */
  ref?: string;
  /** YYYY-MM-DD (day 01 when only the month is known; see dateLabel). */
  date: string;
  dateLabel?: string;
  status: DocStatus;
  statusNote?: string;
  topics: Topic[];
  summary: string;
  /** Official page for the document. */
  url: string;
  /** Direct official PDF, when one is published. */
  pdf?: string;
  /** Who hosts the PDF, if it is not the issuing authority. */
  pdfHost?: string;
};

export const OFFICIAL_DOCS: OfficialDoc[] = [
  // ───────────── MeitY: DPDP framework ─────────────
  {
    id: 'dpdp-act-2023',
    title: 'The Digital Personal Data Protection Act, 2023',
    authority: 'meity',
    type: 'Act',
    ref: 'Act No. 22 of 2023',
    date: '2023-08-11',
    status: 'Phased',
    statusNote: 'Provisions commence in phases under G.S.R. 843(E)',
    topics: ['DPDP Act'],
    summary:
      "India's law on processing digital personal data. Received Presidential assent on 11 August 2023 and was published in the Gazette of India the same day.",
    url: 'https://www.meity.gov.in/documents/act-and-policies',
    pdf: 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf',
  },
  {
    id: 'dpdp-rules-2025',
    title: 'Digital Personal Data Protection Rules, 2025',
    authority: 'meity',
    type: 'Rules',
    ref: 'G.S.R. 846(E)',
    date: '2025-11-13',
    status: 'Phased',
    statusNote: 'Rules 1, 2, 17–21 now; Rule 4 after 1 year; Rules 3, 5–16, 22, 23 after 18 months',
    topics: ['DPDP Act', 'Data Protection Board'],
    summary:
      'The final Rules under section 40 of the DPDP Act, notified after public consultation on the draft of 3 January 2025. Covers notice, consent managers, breach intimation, children’s data, the Board and more.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
    pdf: 'https://egazette.gov.in/WriteReadData/2025/267650.pdf',
    pdfHost: 'The Gazette of India',
  },
  {
    id: 'dpdp-commencement',
    title: 'Commencement of the DPDP Act, 2023 (enforcement timeline)',
    authority: 'meity',
    type: 'Notification',
    ref: 'G.S.R. 843(E)',
    date: '2025-11-13',
    status: 'In force',
    topics: ['DPDP Act'],
    summary:
      'Appoints the dates on which different provisions of the Act come into force, in three tiers: on publication, after one year and after eighteen months.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
  },
  {
    id: 'dpb-establishment',
    title: 'Establishment of the Data Protection Board of India',
    authority: 'meity',
    type: 'Notification',
    ref: 'G.S.R. 844(E)',
    date: '2025-11-13',
    status: 'In force',
    topics: ['Data Protection Board', 'DPDP Act'],
    summary:
      'Establishes the Data Protection Board of India under section 18 of the DPDP Act, with its head office in the National Capital Region.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
  },
  {
    id: 'dpb-members',
    title: 'Number of Members of the Data Protection Board of India',
    authority: 'meity',
    type: 'Notification',
    ref: 'G.S.R. 845(E)',
    date: '2025-11-13',
    status: 'In force',
    topics: ['Data Protection Board'],
    summary: 'Fixes the number of Members of the Data Protection Board of India at four.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
  },
  {
    id: 'dpdp-rules-corrigenda',
    title: 'Corrigenda to the Digital Personal Data Protection Rules, 2025',
    authority: 'meity',
    type: 'Notification',
    ref: 'G.S.R. 892(E)',
    date: '2025-12-10',
    status: 'In force',
    topics: ['DPDP Act'],
    summary:
      'Corrections to the text of the DPDP Rules, 2025, published in the Gazette in December 2025. Read the Rules together with this corrigendum.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
  },
  {
    id: 'dpdp-rules-draft-2025',
    title: 'Draft Digital Personal Data Protection Rules, 2025 (consultation)',
    authority: 'meity',
    type: 'Rules',
    ref: 'G.S.R. 02(E)',
    date: '2025-01-03',
    status: 'Guidance',
    statusNote: 'Superseded by the final Rules, G.S.R. 846(E)',
    topics: ['DPDP Act'],
    summary:
      'The draft Rules released for public consultation. Useful to compare with the final Rules; not the law in force.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
  },
  {
    id: 'pib-dpdp-rules-backgrounder',
    title: 'DPDP Rules, 2025 Notified — Government backgrounder',
    authority: 'meity',
    type: 'Explainer',
    ref: 'PIB Backgrounder',
    date: '2025-11-17',
    status: 'Guidance',
    topics: ['DPDP Act'],
    summary:
      'Official plain-language overview of the Act and Rules, published by the Press Information Bureau. Notes that the consultation received 6,915 inputs.',
    url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655',
    pdf: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf',
    pdfHost: 'Press Information Bureau',
  },

  // ───────────── MeitY: IT Rules and AI ─────────────
  {
    id: 'it-rules-amendment-2026',
    title: 'IT (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026',
    authority: 'meity',
    type: 'Rules',
    date: '2026-02-10',
    status: 'In force',
    statusNote: 'In force from 20 February 2026',
    topics: ['Intermediaries', 'AI Governance'],
    summary:
      'Brings “synthetically generated information” (deepfakes and other AI-made content) within the IT Rules, 2021: labelling duties for platforms and shorter takedown timelines.',
    url: 'https://www.meity.gov.in/documents/act-and-policies',
  },
  {
    id: 'india-ai-governance-guidelines',
    title: 'India AI Governance Guidelines',
    authority: 'meity',
    type: 'Guidelines',
    ref: 'IndiaAI Mission',
    date: '2025-11-05',
    status: 'Guidance',
    topics: ['AI Governance'],
    summary:
      'National framework for safe, inclusive and responsible AI adoption across sectors, unveiled by MeitY under the IndiaAI Mission.',
    url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639',
    pdf: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc2025115685601.pdf',
    pdfHost: 'Press Information Bureau',
  },

  // ───────────── Data Protection Board ─────────────
  {
    id: 'dpbi-portal',
    title: 'Data Protection Board of India — official portal',
    authority: 'dpb',
    type: 'Explainer',
    date: '2026-11-13',
    dateLabel: 'Live portal',
    status: 'Guidance',
    topics: ['Data Protection Board', 'DPDP Act'],
    summary:
      'The Board’s own website, including the online registration facility for Consent Managers. Check it for the Board’s notices and orders.',
    url: 'https://dpbi.gov.in/',
  },

  // ───────────── CERT-In ─────────────
  {
    id: 'certin-directions-2022',
    title: 'CERT-In Directions under Section 70B(6) of the IT Act, 2000',
    authority: 'certin',
    type: 'Directions',
    date: '2022-04-28',
    status: 'In force',
    statusNote: 'Effective 27 June 2022',
    topics: ['Cyber Security', 'Incident Reporting'],
    summary:
      'Information security practices and mandatory reporting of specified cyber incidents to CERT-In within 6 hours, log retention, clock synchronisation and more.',
    url: 'https://www.cert-in.org.in/Directions70B.jsp',
    pdf: 'https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf',
  },
  {
    id: 'certin-directions-faqs',
    title: 'FAQs on the Cyber Security Directions of 28.04.2022',
    authority: 'certin',
    type: 'FAQs',
    date: '2022-05-18',
    status: 'Guidance',
    topics: ['Cyber Security', 'Incident Reporting'],
    summary:
      'Official FAQs (44 questions) explaining scope, terms and the types of incidents to be reported under the 2022 Directions.',
    url: 'https://www.cert-in.org.in/Directions70B.jsp',
    pdf: 'https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf',
  },
  {
    id: 'certin-msme-extension',
    title: 'Extension of timelines for MSMEs under the 2022 Directions',
    authority: 'certin',
    type: 'Notification',
    date: '2022-06-27',
    status: 'In force',
    topics: ['Cyber Security'],
    summary:
      'Extended enforcement of the Directions till 25 September 2022 for MSMEs and for the subscriber/customer validation requirements.',
    url: 'https://www.cert-in.org.in/Directions70B.jsp',
  },
  {
    id: 'certin-bom-guidelines-v2',
    title: 'Technical Guidelines on SBOM, QBOM & CBOM, AIBOM and HBOM (Version 2.0)',
    authority: 'certin',
    type: 'Guidelines',
    date: '2025-07-09',
    status: 'Guidance',
    statusNote: 'Builds on the SBOM guidelines of 3 October 2024',
    topics: ['Cyber Security', 'AI Governance'],
    summary:
      'Bill of Materials guidance for software, cryptography, quantum, AI and hardware components to secure the supply chain.',
    url: 'https://www.cert-in.org.in/',
    pdf: 'https://cert-in.org.in/PDF/TechnicalGuidelines-on-SBOM,QBOM&CBOM,AIBOM_and_HBOM_ver2.0.pdf',
  },
  {
    id: 'certin-audit-policy-2025',
    title: 'Comprehensive Cyber Security Audit Policy Guidelines (Version 1.0)',
    authority: 'certin',
    type: 'Guidelines',
    date: '2025-07-25',
    status: 'Guidance',
    topics: ['Cyber Security'],
    summary:
      'Standard framework for planning, conducting and reporting cyber security audits, for CERT-In empanelled auditors and auditee organisations.',
    url: 'https://www.cert-in.org.in/',
    pdf: 'https://it.delhi.gov.in/sites/default/files/IT/generic_multiple_files/comprehensive.pdf',
    pdfHost: 'IT Department, Govt. of NCT of Delhi',
  },

  // ───────────── DoT ─────────────
  {
    id: 'dot-telecom-cyber-security-rules-2024',
    title: 'Telecommunications (Telecom Cyber Security) Rules, 2024',
    authority: 'dot',
    type: 'Rules',
    ref: 'G.S.R. 720(E)',
    date: '2024-11-21',
    status: 'In force',
    topics: ['Telecom', 'Cyber Security', 'Incident Reporting'],
    summary:
      'Rules under section 22(1) of the Telecommunications Act, 2023 to protect telecom networks and services, including security policy and incident reporting duties for telecom entities.',
    url: 'https://eservices.dot.gov.in/telecom-cyber-security',
    pdf: 'https://eservices.dot.gov.in/sites/default/files/circular-notifications/cybersecurity-rules-2024.pdf',
  },

  // ───────────── RBI ─────────────
  {
    id: 'rbi-payment-data-storage',
    title: 'Storage of Payment System Data (circular and FAQs)',
    authority: 'rbi',
    type: 'Circular',
    ref: 'DPSS.CO.OD.No 2785/06.08.005/2017-18',
    date: '2018-04-06',
    status: 'In force',
    statusNote: 'FAQs issued 26 June 2019',
    topics: ['Banking & Payments', 'Cloud & Outsourcing'],
    summary:
      'Requires payment system providers to store the entire payment data in systems only in India. The FAQs clarify scope, cross-border transactions and processing abroad.',
    url: 'https://www.rbi.org.in/Scripts/FAQView.aspx?Id=130',
  },
  {
    id: 'rbi-free-ai-report',
    title: 'FREE-AI Committee Report — Responsible and Ethical Enablement of AI',
    authority: 'rbi',
    type: 'Report',
    date: '2025-08-13',
    status: 'Guidance',
    topics: ['AI Governance', 'Banking & Payments'],
    summary:
      'Committee report setting out seven guiding “Sutras” and 26 recommendations for AI adoption in the financial sector.',
    url: 'https://rbi.org.in/Scripts/PublicationReportDetails.aspx?ID=1306',
    pdf: 'https://website.rbi.org.in/documents/d/rbi/rbi-free-ai-committee-report_13082025',
  },
  {
    id: 'rbi-consolidation-2025',
    title: 'Consolidation of Regulations — Withdrawal of circulars',
    authority: 'rbi',
    type: 'Circular',
    ref: 'RBI/2025-26/100 · DOR.RRC.REC.302/33-01-010/2025-26',
    date: '2025-11-28',
    status: 'In force',
    topics: ['Banking & Payments'],
    summary:
      'Withdraws 9,445 circulars after RBI issued consolidated Master Directions. Check the new Master Directions before relying on any older RBI circular.',
    url: 'https://rbi.org.in/scripts/NotificationUser.aspx?Id=13170&Mode=0',
  },
  {
    id: 'rbi-digital-lending-2025',
    title: 'Reserve Bank of India (Digital Lending) Directions, 2025',
    authority: 'rbi',
    type: 'Directions',
    ref: 'RBI/2025-26/36 · DOR.STR.REC.19/21.07.001/2025-26',
    date: '2025-05-08',
    status: 'Withdrawn',
    statusNote: 'Withdrawn on 28 Nov 2025; consolidated into Master Directions',
    topics: ['Banking & Payments'],
    summary:
      'Consolidated digital lending rules, including collection, use and storage of borrower data and a comprehensive privacy policy for lending apps. Listed here for reference.',
    url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12848',
  },

  // ───────────── SEBI ─────────────
  {
    id: 'sebi-cscrf-2024',
    title: 'Cybersecurity and Cyber Resilience Framework (CSCRF) for SEBI Regulated Entities',
    authority: 'sebi',
    type: 'Framework',
    ref: 'SEBI/HO/ITD-1/ITD_CSC_EXT/P/CIR/2024/113',
    date: '2024-08-20',
    status: 'In force',
    statusNote: 'Clarified by later SEBI circulars (Dec 2024, Mar 2025, Apr 2025)',
    topics: ['Securities', 'Cyber Security'],
    summary:
      'Single cyber security and cyber resilience framework for SEBI regulated entities, replacing earlier separate frameworks, with standards applied by entity category.',
    url: 'https://www.sebi.gov.in/legal/circulars/aug-2024/cybersecurity-and-cyber-resilience-framework-cscrf-for-sebi-regulated-entities-res-_85964.html',
  },
  {
    id: 'sebi-cloud-2023',
    title: 'Framework for Adoption of Cloud Services by SEBI Regulated Entities',
    authority: 'sebi',
    type: 'Framework',
    ref: 'SEBI/HO/ITD/ITD_VAPT/P/CIR/2023/033',
    date: '2023-03-06',
    status: 'In force',
    topics: ['Securities', 'Cloud & Outsourcing'],
    summary:
      'Key risks and mandatory controls that regulated entities must put in place before adopting cloud services, plus related legal and regulatory duties.',
    url: 'https://www.sebi.gov.in/legal/circulars/mar-2023/framework-for-adoption-of-cloud-services-by-sebi-regulated-entities-res-_68740.html',
  },

  // ───────────── IRDAI ─────────────
  {
    id: 'irdai-cyber-2023',
    title: 'IRDAI Information and Cyber Security Guidelines, 2023',
    authority: 'irdai',
    type: 'Guidelines',
    ref: 'IRDAI/GA&HR/GDL/MISC/88/04/2023',
    date: '2023-04-24',
    status: 'In force',
    topics: ['Insurance', 'Cyber Security'],
    summary:
      'Information and cyber security requirements for insurers, insurance intermediaries and IIB. Supersedes the 2017 guidelines and related circulars.',
    url: 'https://irdai.gov.in/document-detail?documentId=384901',
  },

  // ───────────── NHA / ABDM ─────────────
  {
    id: 'abdm-hdm-policy',
    title: 'Health Data Management Policy — Ayushman Bharat Digital Mission',
    authority: 'nha',
    type: 'Policy',
    date: '2020-12-01',
    dateLabel: 'Dec 2020',
    status: 'In force',
    statusNote: 'A revised draft (Version 2) was released for comments in April 2022',
    topics: ['Health Data'],
    summary:
      'Minimum data privacy standards for all participants in the ABDM digital health ecosystem, built on “Security and Privacy by Design”.',
    url: 'https://abdm.gov.in/',
    pdf: 'https://abdm.gov.in:8081/uploads/health_management_policy_bac9429a79.pdf',
  },
];

export const LAST_REVIEWED = '22 December 2026';
