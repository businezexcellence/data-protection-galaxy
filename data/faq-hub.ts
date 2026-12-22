// FAQ hub for /resources/faqs.
// The eight original FAQs (data/faqs.ts) are used exactly as written; the
// others were added in December 2026 and are based on the DPDP Act, 2023 and
// the DPDP Rules, 2025 (G.S.R. 846(E)) as summarised in data/dpdp-law.
// Section and rule pages keep their own FAQs; the page lists those separately.

import { DPDPA_FAQS } from './faqs';

export type HubRef = { label: string; href: string };
export type HubFaq = { q: string; a: string; refs?: HubRef[] };
export type HubCategory = {
  id: string;
  title: string;
  blurb: string;
  faqs: HubFaq[];
};

const S = (n: number): HubRef => ({ label: `Section ${n}`, href: `/dpdpa-act/section-${n}` });
const R = (n: number): HubRef => ({ label: `Rule ${n}`, href: `/dpdp-rules/rule-${n}` });

const orig = (i: number, refs?: HubRef[]): HubFaq => ({ ...DPDPA_FAQS[i], refs });

export const FAQ_CATEGORIES: HubCategory[] = [
  {
    id: 'basics',
    title: 'Basics',
    blurb: 'What the law is, who it covers and the key terms.',
    faqs: [
      orig(0, [S(1), S(2)]),
      orig(1, [S(2)]),
      orig(2, [S(2), S(8)]),
      {
        q: 'What is a Data Processor?',
        a: 'A Data Processor is any person who processes personal data on behalf of a Data Fiduciary. The Data Fiduciary stays responsible for compliance, including for processing done by its processors, and may engage a processor only under a valid contract (section 8(2)).',
        refs: [S(2), S(8)],
      },
      {
        q: 'What counts as personal data under the DPDP Act?',
        a: 'Personal data is any data about an individual who is identifiable by or in relation to that data. The Act applies to digital personal data: data collected in digital form, or collected offline and later digitised. The Act does not create a separate category of "sensitive" personal data.',
        refs: [S(2), S(3)],
      },
      {
        q: 'Does the Act apply to companies outside India?',
        a: 'Yes, in part. It applies to processing of digital personal data within India, and to processing outside India if it is connected with offering goods or services to Data Principals in India (section 3).',
        refs: [S(3)],
      },
      {
        q: 'What is not covered by the Act?',
        a: 'Section 3 excludes personal data processed by an individual for a personal or domestic purpose, and personal data made publicly available by the Data Principal herself or by someone under a legal duty to publish it.',
        refs: [S(3)],
      },
    ],
  },
  {
    id: 'timeline',
    title: 'Timeline & enforcement dates',
    blurb: 'When each part of the Act and Rules applies.',
    faqs: [
      {
        q: 'Is the DPDP Act in force now?',
        a: 'Partly. The Act commences in three phases under notification G.S.R. 843(E) of 13 November 2025. The provisions setting up the Data Protection Board applied from 13 November 2025, registration of Consent Managers from November 2026, and most obligations of Data Fiduciaries and the rights of Data Principals from May 2027, 18 months after notification.',
        refs: [S(1), R(1)],
      },
      {
        q: 'When were the DPDP Rules notified?',
        a: 'The Digital Personal Data Protection Rules, 2025 were notified on 13 November 2025 as G.S.R. 846(E). Rules 1, 2 and 17 to 21 applied at once, Rule 4 (Consent Managers) one year later, and Rules 3, 5 to 16, 22 and 23 apply 18 months after notification.',
        refs: [R(1)],
      },
      {
        q: 'What should a business do before May 2027?',
        a: 'Use the transition period to map the personal data you hold, rewrite notices and consent flows, put security safeguards and breach procedures in place, set up a way for people to exercise their rights and complain, review processor contracts and train staff. Our free Generator can help with the documents.',
        refs: [{ label: 'Generator', href: '/generator' }],
      },
    ],
  },
  {
    id: 'consent',
    title: 'Consent, notice & legitimate uses',
    blurb: 'When you may process data and what you must tell people.',
    faqs: [
      {
        q: 'On what grounds can personal data be processed?',
        a: 'Only for a lawful purpose, and either with the Data Principal’s consent or for one of the "certain legitimate uses" listed in section 7. The Act has no general "legitimate interests" or "contract" ground like the GDPR.',
        refs: [S(4), S(7)],
      },
      {
        q: 'What makes consent valid?',
        a: 'Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the personal data necessary for the specified purpose. The Data Fiduciary must be able to prove that notice was given and consent was obtained.',
        refs: [S(6)],
      },
      {
        q: 'What must a privacy notice contain?',
        a: 'Section 5 and Rule 3 require a notice that can be understood on its own, in clear and plain language, giving an itemised description of the personal data, the specific purposes and the goods or services involved, and a link or method to withdraw consent, exercise rights and complain to the Board. The Data Principal can ask for it in English or any language in the Eighth Schedule to the Constitution.',
        refs: [S(5), R(3)],
      },
      {
        q: 'Can consent be withdrawn?',
        a: 'Yes, at any time, and withdrawing must be as easy as giving consent (section 6(4)). After withdrawal the Data Fiduciary, and its processors, must stop processing within a reasonable time unless the law requires or allows otherwise. Processing done before withdrawal stays valid.',
        refs: [S(6)],
      },
      {
        q: 'What are the "certain legitimate uses" in section 7?',
        a: 'Section 7 allows processing without consent in listed cases, for example where the Data Principal voluntarily provides data for a specified purpose and has not objected, for State functions, subsidies and services, to comply with a law or court order, in medical emergencies, epidemics and disasters, and for employment-related purposes.',
        refs: [S(7), R(5)],
      },
      {
        q: 'What is a Consent Manager?',
        a: 'A Consent Manager is a company registered with the Data Protection Board that acts as a single point of contact for Data Principals to give, manage, review and withdraw consent through an accessible, transparent and interoperable platform. Registration opened in November 2026 under Rule 4 and the First Schedule, which require, among other things, incorporation in India and a net worth of at least ₹2 crore.',
        refs: [S(6), R(4)],
      },
    ],
  },
  {
    id: 'rights',
    title: 'Rights of Data Principals',
    blurb: 'What individuals can ask for, and how quickly.',
    faqs: [
      orig(6, [S(11), S(12), S(13), S(14)]),
      {
        q: 'How does a person exercise these rights?',
        a: 'Each Data Fiduciary and Consent Manager must publish on its website or app how requests can be made and the identifiers it needs, such as a customer ID or registered email (Rule 14). The request is made to the Data Fiduciary first.',
        refs: [R(14)],
      },
      {
        q: 'How quickly must a grievance be answered?',
        a: 'Data Fiduciaries and Consent Managers must publish the period within which they will respond to grievances and must respond within it. That period must be reasonable and cannot exceed 90 days (Rule 14(3)).',
        refs: [S(13), R(14)],
      },
      {
        q: 'Can a person complain directly to the Data Protection Board?',
        a: 'A Data Principal must first exhaust the grievance redressal channel of the Data Fiduciary or Consent Manager (section 13(3)). After that, a complaint can be made to the Board, which works as a digital office. The Board’s complaint functions apply in the May 2027 phase.',
        refs: [S(13), S(27), S(28)],
      },
      {
        q: 'Do Data Principals have duties too?',
        a: 'Yes. Section 15 requires them to follow applicable laws, not impersonate anyone, not suppress material information, not file false or frivolous complaints, and give only verifiably authentic information when correcting data. A breach can attract a penalty of up to ₹10,000.',
        refs: [S(15)],
      },
      {
        q: 'Can a person get compensation for a data breach under the Act?',
        a: 'No. Penalties imposed by the Board go to the Consolidated Fund of India (section 34). The DPDP Act does not provide compensation to affected individuals, and section 44(2) omits section 43A of the IT Act from May 2027.',
        refs: [S(34), S(44)],
      },
    ],
  },
  {
    id: 'obligations',
    title: 'Obligations of Data Fiduciaries',
    blurb: 'Security, accuracy, retention and contact details.',
    faqs: [
      {
        q: 'What are the core obligations of every Data Fiduciary?',
        a: 'Section 8 makes the Data Fiduciary accountable for compliance, including by its processors. It must ensure data accuracy where it is used for decisions or shared, take reasonable security safeguards, report breaches, erase data when no longer needed, publish contact details and run an effective grievance mechanism.',
        refs: [S(8)],
      },
      {
        q: 'What are "reasonable security safeguards" under the Rules?',
        a: 'Rule 6 sets minimum measures: encryption, obfuscation, masking or virtual tokens; access control; logs and monitoring to detect unauthorised access; backups to keep processing going; retaining such logs and personal data for one year for detection, investigation and remediation, unless another law requires otherwise; and suitable contract terms with Data Processors.',
        refs: [S(8), R(6)],
      },
      orig(7, [S(8), R(8)]),
      {
        q: 'Do large platforms have to delete inactive users’ data?',
        a: 'Yes. Under Rule 8 and the Third Schedule, e-commerce entities and social media intermediaries with at least 2 crore registered users in India, and online gaming intermediaries with at least 50 lakh, must erase personal data after three years of inactivity, unless the law requires retention. The user must be told at least 48 hours before erasure.',
        refs: [R(8)],
      },
      {
        q: 'Must every business appoint a Data Protection Officer?',
        a: 'No. Only Significant Data Fiduciaries must appoint a DPO based in India. Every other Data Fiduciary must publish the business contact information of a DPO, if it has one, or of a person who can answer Data Principals’ questions about processing (section 8(9) and Rule 9).',
        refs: [S(8), S(10), R(9)],
      },
    ],
  },
  {
    id: 'breach',
    title: 'Personal data breaches',
    blurb: 'What to report, to whom and by when.',
    faqs: [
      {
        q: 'What is a personal data breach?',
        a: 'Any unauthorised processing, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises its confidentiality, integrity or availability (section 2(u)).',
        refs: [S(2)],
      },
      {
        q: 'Who must be told about a breach, and when?',
        a: 'On becoming aware of a breach, the Data Fiduciary must inform each affected Data Principal and the Board without delay (Rule 7). Within 72 hours, or a longer period the Board allows on request, it must send the Board a detailed report covering the facts, the cause, mitigation, any findings about the person responsible, remedial steps and the reports sent to affected people.',
        refs: [S(8), R(7)],
      },
      {
        q: 'Is a breach also reportable to CERT-In?',
        a: 'It may be. CERT-In’s Directions of 28 April 2022 under the IT Act require specified cyber security incidents to be reported to CERT-In within 6 hours of noticing them. This is a separate duty from DPDP breach intimation.',
        refs: [{ label: 'Guidelines & Circulars', href: '/resources/guidelines' }],
      },
      {
        q: 'What is the penalty for not notifying a breach?',
        a: 'Up to ₹200 crore for failing to give the Board or affected Data Principals intimation of a personal data breach, under the Schedule to the Act. Failing to take reasonable security safeguards to prevent a breach can attract up to ₹250 crore.',
        refs: [S(33)],
      },
    ],
  },
  {
    id: 'children',
    title: 'Children & persons with disability',
    blurb: 'Parental consent and the limits on tracking.',
    faqs: [
      {
        q: 'Who is a child under the DPDP Act?',
        a: 'Anyone who has not completed 18 years of age (section 2(f)).',
        refs: [S(2), S(9)],
      },
      {
        q: 'What is verifiable parental consent?',
        a: 'Before processing a child’s personal data, the Data Fiduciary must obtain verifiable consent of the parent. Rule 10 requires it to check that the person identifying as the parent is an identifiable adult, using reliable identity and age details it already holds or details provided voluntarily, including through a virtual token such as a Digital Locker service.',
        refs: [S(9), R(10)],
      },
      {
        q: 'Is tracking or targeted advertising to children allowed?',
        a: 'No. Section 9(3) bars tracking, behavioural monitoring and targeted advertising directed at children, and section 9(2) bars any processing likely to cause a detrimental effect on a child’s well-being. Rule 12 and the Fourth Schedule exempt certain bodies and purposes, such as healthcare providers, educational institutions, crèches and child transport, to the extent needed.',
        refs: [S(9), R(12)],
      },
      {
        q: 'What about persons with disability?',
        a: 'For a person with disability who has a lawful guardian, consent must come from the guardian. Rule 11 requires the Data Fiduciary to verify that the guardian was appointed by a court, a designated authority or a local level committee under the applicable law.',
        refs: [S(9), R(11)],
      },
    ],
  },
  {
    id: 'sdf',
    title: 'Significant Data Fiduciaries',
    blurb: 'Who they are and what extra they must do.',
    faqs: [
      orig(4, [S(10)]),
      orig(5, [S(10), R(13)]),
      {
        q: 'How often must a Significant Data Fiduciary do a DPIA and audit?',
        a: 'Once every 12 months from the date it is notified as an SDF (Rule 13). The person carrying out the DPIA and audit must report significant observations to the Board. SDFs must also check that their algorithmic software does not pose risks to Data Principals’ rights, and may be required to keep specified personal data and traffic data within India.',
        refs: [S(10), R(13)],
      },
    ],
  },
  {
    id: 'cross-border',
    title: 'Cross-border transfers & exemptions',
    blurb: 'Sending data abroad and when the Act does not apply.',
    faqs: [
      {
        q: 'Can personal data be transferred outside India?',
        a: 'Yes. Section 16 allows transfers to any country except those the Central Government restricts by notification. Rule 15 adds that transfers are subject to requirements the Government may specify on making data available to a foreign State. Stricter sectoral rules, such as RBI’s payment data localisation, continue to apply.',
        refs: [S(16), R(15)],
      },
      {
        q: 'What exemptions does the Act provide?',
        a: 'Section 17 exempts processing for enforcing legal rights or claims, by courts and tribunals, for preventing or investigating offences, for processing non-residents’ data in India under a contract with a foreign person, for court-approved mergers and similar schemes, and for ascertaining the finances of loan defaulters. The Government may exempt State instrumentalities and notified Data Fiduciaries, including startups, from some provisions. Research, archiving and statistics are exempt if they meet the Second Schedule standards (Rule 16).',
        refs: [S(17), R(16)],
      },
    ],
  },
  {
    id: 'board',
    title: 'Data Protection Board, penalties & appeals',
    blurb: 'Enforcement, penalties and how to appeal.',
    faqs: [
      {
        q: 'What is the Data Protection Board of India?',
        a: 'The Board is the independent body that enforces the Act. It was established by notification G.S.R. 844(E) on 13 November 2025, with four Members fixed by G.S.R. 845(E). It works as a digital office (Rule 20), inquires into breaches and complaints, imposes penalties and can issue directions. Its portal is dpbi.gov.in.',
        refs: [S(18), S(27), R(20)],
      },
      orig(3, [S(33)]),
      {
        q: 'How does the Board decide the amount of a penalty?',
        a: 'Section 33 requires the Board to consider the nature, gravity and duration of the breach, the type of personal data affected, repetition, any gain or loss avoided, mitigation, whether the penalty is proportionate and effective, and its likely impact on the person.',
        refs: [S(33)],
      },
      {
        q: 'What is a voluntary undertaking?',
        a: 'At any stage of proceedings, the Board may accept a voluntary undertaking from a person to take, or stop, specified actions. Once accepted, it bars proceedings on the same matter unless the undertaking is breached (section 32).',
        refs: [S(32)],
      },
      {
        q: 'How can a Board order be challenged?',
        a: 'By appeal to the Telecom Disputes Settlement and Appellate Tribunal (TDSAT) within 60 days of receiving the order. TDSAT aims to decide appeals within six months. Appeals are filed digitally (Rule 22). Civil courts cannot hear matters the Board is empowered to decide (section 39).',
        refs: [S(29), R(22), S(39)],
      },
      {
        q: 'Can the Government block a platform under the Act?',
        a: 'Section 37 lets the Central Government, on a reference from the Board and after a hearing, direct blocking of public access to a Data Fiduciary’s information in India if it has been penalised in two or more instances and blocking is in the interests of the general public.',
        refs: [S(37)],
      },
    ],
  },
];

/** Flat list (used for the FAQPage schema and llms text). */
export const HUB_FAQS: HubFaq[] = FAQ_CATEGORIES.flatMap((c) => c.faqs);
