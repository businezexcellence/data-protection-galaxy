import { AUTHOR_PHOTOS } from './author-photos';
// data/authors.ts

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Path to a profile photo; empty string shows initials instead */
  image: string;
  credentials: string[];
  /** Topics shown on the profile and in Person schema */
  knowsAbout?: string[];
  linkedin?: string;
  publications?: string[];
  speakingEngagements?: string[];
  /** Work history, newest first (from the author's public LinkedIn profile) */
  experience?: { title: string; org: string; period: string }[];
  /** Degrees and professional qualifications */
  education?: { name: string; institution: string; period?: string }[];
}

export const authors: Record<string, Author> = {
  'shilpi-kulshrestha': {
    id: 'shilpi-kulshrestha',
    name: 'Shilpi Kulshrestha',
    role: 'Founder Partner, BusinezExcellence StartX LLP — Corporate Lawyer & Company Secretary',
    bio: 'Shilpi is a corporate lawyer with over a decade of experience in data protection, company law, and regulatory compliance. She has advised 50+ startups and enterprises on DPDPA readiness, privacy governance, and AI compliance. She is a Company Secretary and holds an LLB degree, and writes regularly on India\'s evolving data protection landscape. She founded BusinezExcellence StartX LLP in 2021, where she advises founders, CXOs and in-house teams on AI governance, SaaS contracts, data protection, cross-border structuring and FEMA, and regulatory work for fintech and manufacturing. Before that she was Senior Manager – Legal and Company Secretary at VWO, Legal Counsel and Company Secretary (India) at Thales Digital Identity and Security (formerly Gemalto), and handled legal and corporate affairs as Company Secretary at Systemair. She mentors early-stage founders with the Stanford Seed Spark programme and the WEneurs Forum.',
    image: AUTHOR_PHOTOS['shilpi-kulshrestha'] ?? '/images/profileoffounder.jpeg',
    credentials: ['Company Secretary (CS) — Associate Member, ICSI', 'LLB — University of Delhi', 'M.Com', 'DPDPA Specialist'],
    knowsAbout: ['DPDP Act compliance', 'AI governance', 'SaaS contracts', 'Data protection', 'Cross-border structuring and FEMA', 'Corporate law', 'Startup legal'],
    linkedin: 'https://www.linkedin.com/in/shilpikulshrestha/',
    publications: [
      'DPDPA 2023 Director Liability — Analysis of Board Responsibilities',
      'Data Breach Response under DPDP Rules 2025 — 72-Hour Playbook',
      'GDPR vs DPDPA — Consent Frameworks Compared',
    ],
    speakingEngagements: [
      'WSP-3.0 MOOC — Privacy Awareness Program',
      'Corporate Law Workshops — DPDPA Readiness for Enterprises',
      'SAMANVAY, Institute of Information Technology & Management — "Future Trends of AI in Business & Career Opportunities" (2026)',
      'DPDP live session series — "Please delete my data": following an erasure request end to end (10 November 2026)',
      'Mentor, Stanford Seed Spark programme (since 2022) and WEneurs Forum (since 2023)',
    ],
    experience: [
      { title: 'Founder Partner — Corporate Lawyer & Company Secretary', org: 'BusinezExcellence StartX LLP', period: 'Feb 2021 – present' },
      { title: 'Mentor', org: 'Stanford Seed (Seed Spark programme)', period: '2022 – present' },
      { title: 'Senior Manager – Legal and Company Secretary', org: 'VWO', period: 'Sep 2018 – Feb 2021' },
      { title: 'Legal Counsel & Company Secretary, India', org: 'Thales Digital Identity and Security (formerly Gemalto)', period: 'Aug 2016 – Sep 2018' },
      { title: 'Assistant Manager – Legal and Corporate Affairs & Company Secretary', org: 'Systemair', period: 'Apr 2012 – Aug 2016' },
      { title: 'Management Trainee – Corporate Secretarial and Legal', org: 'Uflex Ltd.', period: 'Jul 2010 – Oct 2011' },
    ],
    education: [
      { name: 'Bachelor of Laws (LLB)', institution: 'Campus Law Centre, Faculty of Law, University of Delhi', period: '2011 – 2015' },
      { name: 'Company Secretary — Associate Member', institution: 'The Institute of Company Secretaries of India', period: '2007 – 2011' },
      { name: 'Master of Commerce', institution: 'Indira Gandhi National Open University', period: '2017 – 2018' },
      { name: 'Bachelor of Commerce', institution: 'Dr. B. R. Ambedkar University, Agra', period: '2007 – 2010' },
      { name: 'Women Startup Programme', institution: 'Indian Institute of Management Bangalore', period: '2020' },
      { name: 'Certification in Technology Contracts', institution: 'LawSikho', period: '2018' },
    ],
  },
  'rojalin-panda': {
    id: 'rojalin-panda',
    name: 'Rojalin Panda',
    role: 'Executive, Legal and Corporate Affairs — BusinezExcellence StartX LLP',
    bio: 'Rojalin Panda writes for Legal Galaxy on putting the Digital Personal Data Protection Act, 2023 into practice. Articles by Rojalin cover DPDP compliance programmes for businesses and for startups and small businesses, the rights of Data Principals and how Data Fiduciaries should handle them, records of processing, grievance redressal roles, and consent for SMS, WhatsApp and email marketing. She trained as a Company Secretary with the Institute of Company Secretaries of India and did her CS training at A. K. Nair & Co, working on annual filings for private companies, drafting agreements and minutes, and company incorporations, before moving into legal and corporate affairs.',
    image: AUTHOR_PHOTOS['rojalin-panda'] ?? '',
    credentials: ['Semi-qualified Company Secretary (ICSI)', 'B.Com (Accounting and Finance) — University of Delhi'],
    knowsAbout: ['DPDP Act compliance', 'Data Principal rights', 'Grievance redressal', 'Records of processing', 'Marketing consent'],
    linkedin: 'https://www.linkedin.com/in/rojalin-panda-423bb9134/',
    experience: [
      { title: 'Executive — Legal and Corporate Affairs', org: 'MsCorpres Automation Pvt. Ltd.', period: 'Aug 2025 – present' },
      { title: 'Assistant Executive', org: 'MsCorpres Automation Pvt. Ltd.', period: 'Jun 2024 – Aug 2025' },
      { title: 'Company Secretary Trainee (ICSI)', org: 'A. K. Nair & Co', period: 'Jul 2022 – Jun 2024' },
    ],
    education: [
      { name: 'Company Secretary (semi-qualified)', institution: 'The Institute of Company Secretaries of India', period: '2018 – 2025' },
      { name: 'Bachelor of Commerce, Accounting and Finance', institution: 'School of Open Learning, University of Delhi', period: '2015 – 2018' },
    ],
  },
  'vaibhav-pasrija': {
    id: 'vaibhav-pasrija',
    name: 'Vaibhav Pasrija',
    role: 'Partner, BusinezExcellence StartX LLP — Company Secretary & Corporate Lawyer',
    bio: 'Vaibhav Pasrija writes for Legal Galaxy on governance and the wider legal framework around the Digital Personal Data Protection Act, 2023. Articles by Vaibhav cover director liability and board responsibilities, Data Protection Officer services, Consent Managers, data processing agreements, employee data, the move from the IT Act SPDI Rules to the DPDP Act, and global data protection laws compared. A Company Secretary and corporate lawyer, he is a Partner at BusinezExcellence StartX LLP and works across corporate, labour, environment and technology laws. He has handled legal and secretarial work at MsCorpres Automation, where he is an Assistant Manager, and earlier at Infocom (India).',
    image: AUTHOR_PHOTOS['vaibhav-pasrija'] ?? '',
    credentials: ['Company Secretary (ICSI)', 'B.Com'],
    knowsAbout: ['DPDP Act governance', 'Director liability', 'Data Protection Officers', 'Consent Managers', 'Data processing agreements', 'Global data protection laws'],
    linkedin: 'https://www.linkedin.com/in/vaibhav-pasrija/',
    experience: [
      { title: 'Partner', org: 'BusinezExcellence StartX LLP', period: 'Apr 2025 – present' },
      { title: 'Assistant Manager', org: 'MsCorpres Automation Pvt. Ltd.', period: 'Sep 2024 – present' },
      { title: 'Executive — Legal & Secretarial', org: 'MsCorpres Automation Pvt. Ltd.', period: 'Jan 2023 – Sep 2024' },
      { title: 'Executive — Legal and Secretarial', org: 'Infocom (India) Pvt. Ltd.', period: 'Jul 2022 – Jan 2023' },
      { title: 'Management Trainee', org: 'Infocom (India) Pvt. Ltd.', period: 'Jul 2020 – Jul 2022' },
    ],
  },
};

export const getAuthorById = (id: string): Author | undefined => {
  return authors[id];
};

/** Find an author profile from the display name used on insights */
export const getAuthorByName = (name: string): Author | undefined => {
  const n = name.trim().toLowerCase();
  return Object.values(authors).find((a) => a.name.toLowerCase() === n);
};

/** Initials for profiles without a photo */
export const authorInitials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

export const defaultAuthor = authors['shilpi-kulshrestha'];
