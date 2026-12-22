// Official forms, filing portals and complaint channels relevant to data
// protection, cyber security and privacy in India. Every link goes to the
// issuing authority's own website (or another Government website where noted).
// Legal Galaxy does not host these forms. Add a new entry to OFFICIAL_FORMS.

export type FormAuthorityId =
  | 'dpb'
  | 'certin'
  | 'nciipc'
  | 'dot'
  | 'i4c'
  | 'meity'
  | 'rbi'
  | 'sebi'
  | 'irdai'
  | 'dopt'
  | 'uidai';

export type FormAuthority = {
  id: FormAuthorityId;
  short: string;
  name: string;
  /** Our own badge colour; not the authority's logo or emblem. */
  color: string;
  ring: string;
};

export const FORM_AUTHORITIES: FormAuthority[] = [
  { id: 'dpb', short: 'DPBI', name: 'Data Protection Board of India', color: '#0d9488', ring: 'rgba(13,148,136,.45)' },
  { id: 'certin', short: 'CERT-In', name: 'Indian Computer Emergency Response Team', color: '#dc2626', ring: 'rgba(220,38,38,.45)' },
  { id: 'nciipc', short: 'NCIIPC', name: 'National Critical Information Infrastructure Protection Centre', color: '#be123c', ring: 'rgba(190,18,60,.45)' },
  { id: 'dot', short: 'DoT', name: 'Department of Telecommunications', color: '#4f46e5', ring: 'rgba(79,70,229,.45)' },
  { id: 'i4c', short: 'I4C', name: 'Indian Cyber Crime Coordination Centre (Ministry of Home Affairs)', color: '#ea580c', ring: 'rgba(234,88,12,.45)' },
  { id: 'meity', short: 'MeitY', name: 'Ministry of Electronics and Information Technology', color: '#2563eb', ring: 'rgba(37,99,235,.45)' },
  { id: 'rbi', short: 'RBI', name: 'Reserve Bank of India', color: '#b45309', ring: 'rgba(180,83,9,.5)' },
  { id: 'sebi', short: 'SEBI', name: 'Securities and Exchange Board of India', color: '#7c3aed', ring: 'rgba(124,58,237,.45)' },
  { id: 'irdai', short: 'IRDAI', name: 'Insurance Regulatory and Development Authority of India', color: '#0891b2', ring: 'rgba(8,145,178,.45)' },
  { id: 'dopt', short: 'DoPT', name: 'Department of Personnel and Training', color: '#475569', ring: 'rgba(71,85,105,.5)' },
  { id: 'uidai', short: 'UIDAI', name: 'Unique Identification Authority of India', color: '#ca8a04', ring: 'rgba(202,138,4,.5)' },
];

export const FORM_AUTHORITY_MAP = Object.fromEntries(FORM_AUTHORITIES.map((a) => [a.id, a])) as Record<
  FormAuthorityId,
  FormAuthority
>;

export type Audience = 'Businesses' | 'Individuals';
export type FormKind = 'Online portal' | 'Form (PDF)' | 'Email / helpline';

export type OfficialForm = {
  id: string;
  title: string;
  authority: FormAuthorityId;
  audience: Audience;
  kind: FormKind;
  /** What it is for, in one or two sentences. */
  use: string;
  /** Who can file and when (short, factual). */
  when?: string;
  /** Legal basis, if useful. */
  basis?: string;
  /** Direct contacts published by the authority. */
  contacts?: string[];
  /** Official portal / page. */
  url: string;
  urlLabel: string;
  /** Official downloadable form, if any. */
  pdf?: string;
  pdfHost?: string;
  /** Extra official page (FAQ / guidance). */
  help?: string;
  helpLabel?: string;
  caution?: string;
};

export const OFFICIAL_FORMS: OfficialForm[] = [
  // ───────── Businesses ─────────
  {
    id: 'dpbi-consent-manager',
    title: 'Consent Manager registration — application',
    authority: 'dpb',
    audience: 'Businesses',
    kind: 'Online portal',
    use: 'Online application for an Indian company to register with the Data Protection Board as a Consent Manager.',
    when: 'Open since the registration framework took effect in November 2026. Minimum net worth requirement: ₹2 crore.',
    basis: 'DPDP Act s. 6(9); DPDP Rules, Rule 4 and First Schedule',
    url: 'https://dpbi.gov.in/',
    urlLabel: 'Apply on dpbi.gov.in',
    help: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151',
    helpLabel: 'Government announcement',
  },
  {
    id: 'certin-incident-form',
    title: 'Cyber security incident reporting form',
    authority: 'certin',
    audience: 'Businesses',
    kind: 'Form (PDF)',
    use: 'Report cyber security incidents to CERT-In. The form is guidance on what to include; the report can also be sent in the email itself.',
    when: 'Specified incidents must be reported within 6 hours of noticing them.',
    basis: 'CERT-In Directions of 28.04.2022 under s. 70B(6), IT Act',
    contacts: ['incident@cert-in.org.in', 'Helpdesk 1800-11-4949'],
    url: 'https://www.cert-in.org.in/Directions70B.jsp',
    urlLabel: 'CERT-In Directions & FAQs',
    pdf: 'https://cscoe.itewb.gov.in/upload/pages/certinirform.pdf',
    pdfHost: 'Copy published by the Govt. of West Bengal IT Department',
  },
  {
    id: 'nciipc-incident-form',
    title: 'Incident report form for Critical Information Infrastructure',
    authority: 'nciipc',
    audience: 'Businesses',
    kind: 'Form (PDF)',
    use: 'Incidents affecting notified Critical Information Infrastructure are reported to NCIIPC with its incident response form.',
    contacts: ['ir@nciipc.gov.in', 'Helpline 1800114430'],
    url: 'https://www.nciipc.gov.in/documents/SOP-Incident_Response.pdf',
    urlLabel: 'NCIIPC incident response SOP',
    pdf: 'https://cscoe.itewb.gov.in/upload/pages/incidence_report_form.pdf',
    pdfHost: 'Copy published by the Govt. of West Bengal IT Department',
  },
  {
    id: 'dot-telecom-cyber-security',
    title: 'Telecom Cyber Security portal (telecom entities)',
    authority: 'dot',
    audience: 'Businesses',
    kind: 'Online portal',
    use: 'DoT portal for telecom entities under the Telecom Cyber Security Rules, 2024, with login for telecom service providers and citizens.',
    basis: 'Telecommunications (Telecom Cyber Security) Rules, 2024',
    url: 'https://eservices.dot.gov.in/telecom-cyber-security',
    urlLabel: 'Open DoT portal',
    pdf: 'https://eservices.dot.gov.in/sites/default/files/circular-notifications/cybersecurity-rules-2024.pdf',
  },

  // ───────── Individuals ─────────
  {
    id: 'dpbi-complaints',
    title: 'Complaints under the DPDP Act — Data Protection Board',
    authority: 'dpb',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'The Board is a digital office: complaints by Data Principals will be filed with it online. First use the grievance channel of the business concerned (DPDP Act s. 13).',
    when: 'The Board’s complaint functions (s. 27) start in a later phase under G.S.R. 843(E). Check dpbi.gov.in for when filing opens.',
    basis: 'DPDP Act ss. 13, 27 and 28',
    url: 'https://dpbi.gov.in/',
    urlLabel: 'Open dpbi.gov.in',
  },
  {
    id: 'cybercrime-portal',
    title: 'National Cyber Crime Reporting Portal',
    authority: 'i4c',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Report cyber crime, including online financial fraud. If money has been lost, call 1930 as soon as possible.',
    contacts: ['Helpline 1930'],
    url: 'https://cybercrime.gov.in/',
    urlLabel: 'Report on cybercrime.gov.in',
  },
  {
    id: 'chakshu',
    title: 'Chakshu — report suspected fraud calls, SMS or WhatsApp',
    authority: 'dot',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Report suspected fraud communication and spam received in the last 30 days, on the Sanchar Saathi portal or app.',
    when: 'Not for cases where money is already lost; use cybercrime.gov.in or 1930 for those.',
    url: 'https://sancharsaathi.gov.in/',
    urlLabel: 'Open Sanchar Saathi',
  },
  {
    id: 'gac-appeal',
    title: 'Grievance Appellate Committee — appeal against a platform',
    authority: 'meity',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Appeal a decision of a social media or other intermediary’s Grievance Officer. The whole process is online.',
    when: 'Contact the platform’s Grievance Officer first; appeal within 30 days of their decision (or of no reply within 30 days). Not for financial fraud or cyber crime.',
    basis: 'IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, Rule 3A',
    url: 'https://gac.gov.in/',
    urlLabel: 'File appeal on gac.gov.in',
    help: 'https://gac.gov.in/CMSData/FAQS',
    helpLabel: 'GAC FAQs',
  },
  {
    id: 'rbi-cms',
    title: 'RBI Ombudsman complaint (banks, NBFCs, payment apps)',
    authority: 'rbi',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Complaint about deficiency in service by a bank, covered NBFC, non-bank PPI issuer or credit information company.',
    when: 'Approach the regulated entity first. Scheme: Reserve Bank – Integrated Ombudsman Scheme, 2026 (from 1 July 2026).',
    contacts: ['crpc@rbi.org.in'],
    url: 'https://cms.rbi.org.in/',
    urlLabel: 'File on cms.rbi.org.in',
    help: 'https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/RBIOS01072026.pdf',
    helpLabel: 'RB-IOS 2026 FAQs (PDF)',
  },
  {
    id: 'sebi-scores',
    title: 'SEBI SCORES 2.0 — investor complaint',
    authority: 'sebi',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Lodge and track complaints against listed companies, registered intermediaries and other securities market entities.',
    when: 'Within one year of the cause of action. Only SCORES 2.0 accepts new complaints (since 1 April 2024).',
    contacts: ['1800 22 7575', '1800 266 7575'],
    url: 'https://scores.sebi.gov.in/',
    urlLabel: 'File on scores.sebi.gov.in',
    help: 'https://scores.sebi.gov.in/faqs',
    helpLabel: 'SCORES FAQs',
  },
  {
    id: 'irdai-bima-bharosa',
    title: 'IRDAI Bima Bharosa — insurance complaint',
    authority: 'irdai',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Register and track complaints against insurance companies. A Complaint Registration Form is also available for email or post.',
    contacts: ['complaints@irdai.gov.in', 'Toll-free 155255 / 1800 4254 732'],
    url: 'https://bimabharosa.irdai.gov.in/',
    urlLabel: 'Open Bima Bharosa',
    help: 'https://policyholder.gov.in/complaint-channels',
    helpLabel: 'Complaint channels & form',
    caution: 'IRDAI has warned about fake look-alike sites. Use only bimabharosa.irdai.gov.in.',
  },
  {
    id: 'rti-online',
    title: 'RTI Online — application and first appeal',
    authority: 'dopt',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'File RTI applications and first appeals to Central Government ministries, departments and public authorities, with online fee payment.',
    when: 'Not for State Government authorities; use the state’s own RTI portal.',
    url: 'https://rtionline.gov.in/',
    urlLabel: 'File on rtionline.gov.in',
    help: 'https://rtionline.gov.in/faq.php?pageid=',
    helpLabel: 'RTI Online FAQs',
  },
  {
    id: 'uidai-lock',
    title: 'Aadhaar lock / biometric lock and authentication history',
    authority: 'uidai',
    audience: 'Individuals',
    kind: 'Online portal',
    use: 'Lock or unlock your Aadhaar number or biometrics, and check where your Aadhaar was used for authentication.',
    url: 'https://myaadhaar.uidai.gov.in/',
    urlLabel: 'Open myAadhaar',
    help: 'https://uidai.gov.in/en/contact-support/have-any-question.html',
    helpLabel: 'UIDAI FAQs',
  },
];

export const FORMS_LAST_REVIEWED = '22 December 2026';
