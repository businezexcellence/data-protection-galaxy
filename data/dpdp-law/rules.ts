// data/dpdp-law/rules.ts
// The Digital Personal Data Protection Rules, 2025 (G.S.R. 846(E), 13 November 2025), rule by rule.
import type { DpdpRule } from "./types";
import { callout, table } from "../guide-content/html";

export const DPDP_RULES: DpdpRule[] = [
  {
    n: 1,
    heading: "Short title and commencement",
    phase: "nov2025",
    sections: [1, 40],
    summary:
      "Rule 1 names the DPDP Rules, 2025 and sets their three start dates: November 2025, November 2026 (Rule 4) and May 2027 (most duties).",
    text: [
      "(1) These rules may be called the Digital Personal Data Protection Rules, 2025.",
      "(2) Rules 1, 2 and 17 to 21 come into force on the date of publication in the Official Gazette (13 November 2025).",
      "(3) Rule 4 comes into force one year after publication.",
      "(4) Rules 3, 5 to 16, 22 and 23 come into force eighteen months after publication.",
    ],
    meaning: `
${table(
  ["From", "Rules", "Covers"],
  [
    ["13 November 2025", "1, 2, 17–21", "Title, definitions, and setting up the Data Protection Board"],
    ["November 2026 (one year)", "4", "Registration and obligations of Consent Managers"],
    ["May 2027 (18 months)", "3, 5–16, 22, 23", "Notice, security, breach intimation, erasure, children, SDFs, rights, transfers, research, appeals, calls for information"],
  ],
  "Commencement of the DPDP Rules, 2025"
)}
<p>The Rules' phases line up with the Act's commencement under <a href="/dpdpa-act/section-1">section 1</a>. The 18-month window is the time organisations have to build notices, consent records, security controls, breach processes and rights-handling before enforcement begins.</p>`,
    links: [{ href: "/insight/dpdp-compliance-guide", label: "DPDP compliance guide and 2027 plan" }],
    faqs: [
      { q: "When do the DPDP Rules come into force?", a: "Rules 1, 2 and 17–21 from 13 November 2025; Rule 4 one year later; Rules 3, 5–16, 22 and 23 eighteen months later, in May 2027 (Rule 1)." },
    ],
  },
  {
    n: 2,
    heading: "Definitions",
    phase: "nov2025",
    sections: [2],
    summary:
      "Rule 2 defines four terms used in the DPDP Rules — Act, techno-legal measures, user account and verifiable consent — and borrows the rest from the Act.",
    text: [
      "(1)(a) \"Act\" means the Digital Personal Data Protection Act, 2023 (22 of 2023).",
      "(1)(b) \"techno-legal measures\" has the meaning used in rules 20 and 22.",
      "(1)(c) \"user account\" means the online account a Data Principal registers with a Data Fiduciary, including profiles, pages, handles, email addresses, mobile numbers and other identifiers through which she accesses its services.",
      "(1)(d) \"verifiable consent\" means consent obtained under rule 10 or rule 11.",
      "(2) Words not defined in the Rules but defined in the Act have the meanings in the Act.",
    ],
    meaning: `
<p>The definition of <strong>user account</strong> matters in practice. Rule 7 requires breach notices to reach each person "through her user account" or registered contact, and Rule 8 counts inactivity by whether the person used her account. Because the term includes email addresses and mobile numbers, a company can usually rely on its registered contact details for these communications.</p>
<p>All other terms — Data Fiduciary, Data Principal, personal data and so on — come from <a href="/dpdpa-act/section-2">section 2 of the Act</a>.</p>`,
    links: [{ href: "/glossary", label: "DPDP glossary" }],
    faqs: [
      { q: "What is a user account under the DPDP Rules?", a: "An online account a Data Principal registers with a Data Fiduciary, including profiles, pages, handles, email addresses, mobile numbers and other identifiers used to access its services (Rule 2(1)(c))." },
    ],
  },
  {
    n: 3,
    heading: "Notice given by Data Fiduciary to Data Principal",
    phase: "may2027",
    sections: [5, 6],
    summary:
      "Rule 3 sets the DPDP notice standard: stand-alone, plain language, itemised data, specific purposes, and links to withdraw, use rights and complain.",
    text: [
      "(a) The notice must be presented and understandable independently of any other information the Data Fiduciary has made available.",
      "(b) It must give, in clear and plain language, a fair account of the details needed for specific and informed consent, including at least (i) an itemised description of the personal data and (ii) the specified purpose and a description of the goods, services or uses enabled by the processing.",
      "(c) It must give the specific communication link to the Data Fiduciary's website or app, and a description of other means, by which the Data Principal may (i) withdraw consent, as easily as she gave it, (ii) exercise her rights under the Act, and (iii) complain to the Board.",
    ],
    meaning: `
<p>Rule 3 turns <a href="/dpdpa-act/section-5">section 5</a> into a design brief. A privacy policy buried behind a link does not meet clause (a); a short, self-contained notice at the point of collection does.</p>
<p>A practical layout that meets Rule 3:</p>
<ol>
  <li>A heading such as "How we use your data".</li>
  <li>A list of data items (name, mobile number, delivery address, payment status…).</li>
  <li>The purpose for each, in plain words, and what it lets the person do.</li>
  <li>Links: "Withdraw consent", "Your rights", "Complain to the Data Protection Board".</li>
  <li>A language selector (English or an Eighth Schedule language, under section 5(3)).</li>
</ol>`,
    links: [
      { href: "/consent-notice", label: "DPDP consent notice builder" },
      { href: "/generator", label: "Privacy notice generator" },
    ],
    faqs: [
      { q: "What must a notice under Rule 3 include?", a: "An itemised description of the personal data, the specified purpose and the goods, services or uses it enables, and the link and means to withdraw consent, exercise rights and complain to the Board. It must be understandable on its own and in plain language." },
      { q: "Is a privacy policy enough under the DPDP Rules?", a: "Not by itself. Rule 3(a) requires the notice to be understandable independently of other information, so a short notice at the point of consent is needed; the full policy can sit behind it." },
    ],
  },
  {
    n: 4,
    heading: "Registration and obligations of Consent Manager",
    phase: "nov2026",
    sections: [6],
    summary:
      "Rule 4 sets how Consent Managers register with the Data Protection Board, the eligibility conditions, their obligations, and suspension or cancellation.",
    text: [
      "(1) A person meeting the conditions in Part A of the First Schedule may apply to the Board for registration, with the particulars the Board publishes on its website.",
      "(2) The Board may make inquiries; if satisfied, it registers the applicant and publishes its details, and otherwise rejects the application with reasons.",
      "(3) A Consent Manager must meet the obligations in Part B of the First Schedule.",
      "(4) If the Board finds non-adherence, it may, after a hearing, direct corrective measures.",
      "(5) In the interests of Data Principals, the Board may, after a hearing and by a reasoned order, suspend or cancel registration and give directions to protect Data Principals.",
      "(6) The Board may call for information from a Consent Manager.",
    ],
    meaning: `
<p>Consent Managers are registered platforms that let people give, review and withdraw consent across many Data Fiduciaries in one place. Rule 4 is the first DPDP Rule to start after the Board itself — in November 2026.</p>
<h3>Where Rule 4 fits in the Act</h3>
<p>Section 6(7) of the Act lets a Data Principal give, manage, review or withdraw consent through a Consent Manager. Section 6(8) makes the Consent Manager accountable to the Data Principal and requires it to act on her behalf, and section 6(9) says every Consent Manager must be registered with the Board. Rule 4 and the First Schedule supply the detail: who may register, what the Board checks, and the duties that continue after registration.</p>
<h3>How registration works, step by step</h3>
<ol>
<li><strong>Check eligibility.</strong> The applicant tests itself against the nine conditions in Part A of the First Schedule, including incorporation in India and a net worth of at least ₹2 crore.</li>
<li><strong>Apply to the Board.</strong> The application carries the particulars, information and documents the Board publishes on its website (Rule 4(1)).</li>
<li><strong>Board inquiry.</strong> The Board may make inquiries and ask for more information. If satisfied, it registers the applicant and publishes its particulars; if not, it rejects the application and records its reasons (Rule 4(2)).</li>
<li><strong>Ongoing duties.</strong> Once registered, the Consent Manager must meet every obligation in Part B of the First Schedule (Rule 4(3)).</li>
<li><strong>Oversight.</strong> The Board may call for information at any time (Rule 4(6)), direct corrective measures after a hearing (Rule 4(4)), and suspend or cancel registration by a reasoned order in the interests of Data Principals (Rule 4(5)).</li>
</ol>
<h3>Consent Manager or consent management platform?</h3>
<p>The two are often confused. A <strong>Consent Manager</strong> is a body registered with the Board that acts for the Data Principal. A <strong>consent management platform (CMP)</strong> is software a Data Fiduciary buys to run its own consent notices, records and withdrawals; it needs no registration and acts for the business, not the individual.</p>
${table(
  ["", "Consent Manager (Rule 4)", "Consent management platform (CMP)"],
  [
    ["Acts for", "The Data Principal, in a fiduciary capacity", "The Data Fiduciary that buys it"],
    ["Registration", "Must be registered with the Data Protection Board", "None required"],
    ["Who can run it", "A company incorporated in India meeting Part A (net worth of at least ₹2 crore and more)", "Any vendor, Indian or foreign"],
    ["Can read the data?", "No — it must not be able to read the personal data it carries", "Usually holds consent records and identifiers for its client"],
    ["Records", "Consents, notices and sharing kept for at least 7 years", "As long as the Data Fiduciary's own policy and Rule 8 require"],
  ],
  "Consent Manager vs consent management platform"
)}
<h3>What a Data Fiduciary should do now</h3>
<ul>
<li>Make sure your consent and withdrawal flows can accept a consent given or withdrawn through a registered Consent Manager, not only through your own website or app.</li>
<li>Keep the same purpose-wise notice and consent records whichever route the consent arrives by.</li>
<li>If you buy a CMP, do not describe it as a \"Consent Manager\" unless the vendor is registered with the Board.</li>
<li>Watch the Board's website for the list of registered Consent Managers and the application particulars it publishes.</li>
</ul>
${callout("info", "Penalty exposure", "<p>The Board can act on a complaint that a Consent Manager has breached its obligations, or on an intimation that it has breached a condition of its registration (section 27(1)(c) and (d) of the Act). Clause (d), on breaches of registration conditions, started with Rule 4 on 13 November 2026; clause (c), on complaints, starts on 13 May 2027. A breach of the Act or Rules not listed elsewhere in the Schedule falls under item 7: up to ₹50 crore.</p>")}`,
    schedule: table(
      ["First Schedule", "Key requirements"],
      [
        ["Part A — eligibility", "Company incorporated in India; sufficient technical, operational and financial capacity; net worth of at least ₹2 crore; directors and senior management with a record of fairness and integrity; interoperable platform independently certified"],
        ["Part B — obligations", "Must not be able to read the personal data it carries; keep records of consents, notices and sharing for at least 7 years and give them to the Data Principal, in machine-readable form on request; act in a fiduciary capacity and avoid conflicts of interest; not sub-contract its obligations; publish details of promoters, directors and shareholders above 2%; get Board approval before any transfer of control"],
      ],
      "Consent Manager conditions (summary)"
    ),
    links: [
      { href: "/dpdpa-act/section-6", label: "Section 6: consent and Consent Managers" },
      { href: "/resources/case-studies/consent-management-ecommerce", label: "Case study: consent management in e-commerce" },
      { href: "/insight/consent-managers-india", label: "Consent Managers in India: how they work" },
      { href: "/insight/consent-management-platform-dpdp", label: "Choosing a consent management platform under the DPDP Act" },
      { href: "/dpdp-rules/rule-3", label: "Rule 3: notice to the Data Principal" },
    ],
    faqs: [
      { q: "What is Rule 4 of the DPDP Rules, 2025?", a: "Rule 4 governs Consent Managers: who can apply to the Data Protection Board for registration (conditions in Part A of the First Schedule), how the Board decides, the obligations a registered Consent Manager must meet (Part B), and when the Board can direct corrective measures or suspend or cancel a registration. It comes into force on 13 November 2026." },
      { q: "What is a consent artefact?", a: "A consent artefact is a machine-readable electronic record of a consent: who gave it, to whom, for what purpose and data, and for how long. The term comes from India's Account Aggregator framework and its DEPA design. Under the DPDP Rules, the practical equivalent is the record a Consent Manager must keep of consents, notices and data sharing for at least seven years and give to the Data Principal in machine-readable form on request." },
      { q: "Who can become a Consent Manager in India?", a: "A company incorporated in India with a net worth of at least ₹2 crore and the other conditions in Part A of the First Schedule, once registered by the Data Protection Board under Rule 4." },
      { q: "How long must a Consent Manager keep records?", a: "At least seven years, under Part B of the First Schedule to the DPDP Rules." },
      { q: "When does Rule 4 come into force?", a: "On 13 November 2026, one year after the DPDP Rules were notified on 13 November 2025." },
      { q: "Is a Consent Manager the same as a consent management platform (CMP)?", a: "No. A Consent Manager is registered with the Data Protection Board and acts for the Data Principal. A CMP is software a business uses to manage its own consents; it needs no registration." },
      { q: "Must every business use a Consent Manager?", a: "No. Using a Consent Manager is an option for the Data Principal under section 6(7). A Data Fiduciary still needs its own notice and consent process, and should be able to honour consents given or withdrawn through a registered Consent Manager." },
      { q: "Can a Consent Manager see the personal data it handles?", a: "No. Part B of the First Schedule requires the platform to be built so that the Consent Manager cannot read the contents of the personal data shared through it." },
      { q: "Can the Board cancel a Consent Manager's registration?", a: "Yes. Under Rule 4(5) the Board may, after giving an opportunity of being heard and by a reasoned order, suspend or cancel the registration in the interests of Data Principals, and give directions to protect them." },
    ],
  },
  {
    n: 5,
    heading: "Processing for subsidy, benefit, service, certificate, licence or permit by State",
    phase: "may2027",
    sections: [7],
    summary:
      "Rule 5 sets the standards the State must follow when it processes personal data without fresh consent to deliver subsidies, benefits, licences or permits.",
    text: [
      "(1) The State and its instrumentalities may process personal data under section 7(b) to provide or issue subsidies, benefits, services, certificates, licences or permits, following the standards in the Second Schedule.",
      "(2) For this rule, provision \"under law\" means in exercise of any power or function under a law in force; \"under policy\" means under a policy or instruction issued by the Central or a State Government in exercise of executive power; and \"using public funds\" means funded by, or generating receipts for, the Consolidated Fund or public account of India or a State, or funds of a local or other authority.",
    ],
    meaning: `
<p>Rule 5 lets government departments reuse data across schemes — for example using an existing database to deliver a new benefit — without asking for consent each time, provided they follow the Second Schedule standards:</p>
<ul>
  <li>lawful processing, only for the specified uses, limited to necessary data;</li>
  <li>reasonable efforts at accuracy; retention only as long as needed or required by law;</li>
  <li>reasonable security safeguards;</li>
  <li>an intimation to the Data Principal with a contact person and a link to exercise rights;</li>
  <li>accountability of whoever decides the purpose and means.</li>
</ul>`,
    links: [{ href: "/dpdpa-act/section-7", label: "Section 7: legitimate uses" }],
    faqs: [
      { q: "Can the government use my data for welfare schemes without consent?", a: "Yes, under section 7(b) and Rule 5, for prescribed subsidies, benefits, services, certificates, licences or permits, subject to the standards in the Second Schedule, including notice of a contact person and a way to exercise rights." },
    ],
  },
  {
    n: 6,
    heading: "Reasonable security safeguards",
    phase: "may2027",
    sections: [8],
    summary:
      "Rule 6 sets minimum DPDP security safeguards: encryption or masking, access control, logging, backups, one-year log retention and processor contracts.",
    text: [
      "(1) A Data Fiduciary must protect personal data in its possession or control, including data processed by its Data Processor, by reasonable security safeguards that include at least: (a) encryption, obfuscation, masking or virtual tokens; (b) measures to control access to the computer resources used; (c) visibility of access through logs, monitoring and review, to detect, investigate and remediate unauthorised access and prevent recurrence; (d) measures for continued processing if confidentiality, integrity or availability is compromised, such as data backups; (e) retention of such logs and personal data for one year for detection, investigation, remediation and continuity, unless another law requires otherwise; (f) provisions in contracts with Data Processors requiring reasonable security safeguards; and (g) appropriate technical and organisational measures to ensure the safeguards are observed.",
      "(2) \"Computer resource\" has the meaning in the IT Act, 2000.",
    ],
    meaning: `
<p>Rule 6 is the minimum baseline behind <a href="/dpdpa-act/section-8">section 8(5)</a> — the duty that carries the Act's highest penalty, up to ₹250 crore.</p>
${table(
  ["Clause", "Control", "Typical evidence"],
  [
    ["(a)", "Encryption, masking, tokenisation", "Encryption at rest and in transit; masked fields in non-production"],
    ["(b)", "Access control", "Role-based access, MFA, joiner–mover–leaver process"],
    ["(c)", "Logging and monitoring", "Central logs, alerts for unusual access, periodic review"],
    ["(d)", "Continuity", "Tested backups and recovery plan"],
    ["(e)", "One-year retention of logs", "Log retention policy and storage"],
    ["(f)", "Processor contracts", "Security clauses in every vendor agreement"],
    ["(g)", "Organisational measures", "Security policy, training, audits"],
  ],
  "Rule 6 checklist"
)}
${callout("info", "Overlap with CERT-In", "<p>CERT-In's 2022 directions separately require 180-day log retention and incident reporting within 6 hours. Meeting both means keeping logs for at least one year.</p>")}`,
    links: [
      { href: "/insight/data-breach-response-dpdp", label: "Breach response under the DPDP Act" },
      { href: "/resources/case-studies/data-breach-healthcare", label: "Case study: healthcare breach" },
    ],
    faqs: [
      { q: "What are reasonable security safeguards under the DPDP Rules?", a: "At minimum: encryption, obfuscation, masking or tokens; access control; logs and monitoring; backups and continuity measures; one-year retention of logs; security clauses in processor contracts; and organisational measures to enforce them (Rule 6)." },
      { q: "How long must logs be kept under the DPDP Rules?", a: "One year, for detecting, investigating and remediating unauthorised access, unless another law requires a different period (Rule 6(1)(e)). Rule 8(3) separately requires one-year retention of logs for the Seventh Schedule purposes." },
    ],
  },
  {
    n: 7,
    heading: "Intimation of personal data breach",
    phase: "may2027",
    sections: [8],
    summary:
      "Rule 7 sets DPDP breach reporting: tell each affected person and the Board without delay, then send the Board a detailed report within 72 hours.",
    text: [
      "(1) On becoming aware of a personal data breach, the Data Fiduciary must, to the best of its knowledge, intimate each affected Data Principal without delay, in a concise, clear and plain manner, through her user account or registered mode of communication, covering: (a) a description of the breach, including its nature, extent, timing and location; (b) the consequences relevant to her that are likely to arise; (c) the mitigation measures implemented or being implemented; (d) the safety measures she may take to protect her interests; and (e) business contact information of a person able to respond to her queries.",
      "(2)(a) It must intimate the Board without delay, with a description of the breach, including its nature, extent, timing, location and likely impact.",
      "(2)(b) Within seventy-two hours of becoming aware of the breach, or a longer period the Board allows on a written request, it must give the Board: (i) updated and detailed information; (ii) the broad facts, circumstances and reasons leading to the breach; (iii) mitigation measures taken or proposed; (iv) any findings about the person who caused the breach; (v) remedial measures to prevent recurrence; and (vi) a report on the intimations given to affected Data Principals.",
    ],
    meaning: `
<p>Breach reporting under the DPDP Rules has three steps and no materiality threshold — every personal data breach counts.</p>
${table(
  ["Step", "To whom", "When", "Content"],
  [
    ["1", "Each affected Data Principal", "Without delay", "What happened, likely consequences, what you are doing, what she can do, whom to contact"],
    ["2", "Data Protection Board", "Without delay", "Nature, extent, timing, location and likely impact"],
    ["3", "Data Protection Board", "Within 72 hours (or longer if the Board allows)", "Detailed report: facts and causes, mitigation, findings about who caused it, prevention measures, report on notices to individuals"],
  ],
  "Rule 7 breach timeline"
)}
<p>Most organisations will also need to report to CERT-In within 6 hours under the 2022 directions, and to sector regulators such as RBI where applicable. Build one runbook that covers all of them.</p>`,
    links: [
      { href: "/insight/data-breach-response-dpdp", label: "Breach response under the DPDP Act" },
      { href: "/resources/case-studies/data-breach-healthcare", label: "Case study: a vendor breach in healthcare" },
    ],
    faqs: [
      { q: "What is the breach notification time under the DPDP Rules?", a: "Affected people and the Board must be told without delay. A detailed report must reach the Board within 72 hours of becoming aware of the breach, or a longer period the Board allows on written request (Rule 7)." },
      { q: "Must every breach be reported, even a small one?", a: "Yes. Section 8(6) and Rule 7 have no harm or size threshold, so every personal data breach must be intimated." },
      { q: "What is the penalty for not reporting a breach?", a: "Up to ₹200 crore under item 2 of the Schedule to the DPDP Act." },
    ],
  },
  {
    n: 8,
    heading: "Time period for specified purpose to be deemed as no longer being served",
    phase: "may2027",
    sections: [8, 36],
    summary:
      "Rule 8 sets DPDP erasure deadlines: 3 years' inactivity for large e-commerce, gaming and social platforms, 48 hours' notice, and 1-year log retention.",
    text: [
      "(1) A Data Fiduciary of a class in the Third Schedule, processing for a purpose listed there, must erase personal data after the period in that Schedule if the Data Principal neither approaches it for the purpose nor exercises her rights — unless retention is needed to comply with law.",
      "(2) At least forty-eight hours before the period ends, it must inform the Data Principal that the data will be erased unless she logs in, contacts the Data Fiduciary or exercises her rights.",
      "(3) Regardless of (1) and (2), every Data Fiduciary must retain personal data, associated traffic data and other logs of processing for at least one year from the processing, for the purposes in the Seventh Schedule, and then erase them unless another law or a government direction requires longer retention. This also applies to processing by its Data Processors.",
    ],
    meaning: `
<p>Rule 8 does two opposite things: it forces deletion of inactive users' data for some platforms, and it forces a minimum one-year retention of processing records for everyone.</p>`,
    schedule: table(
      ["Class of Data Fiduciary", "Purposes", "Erase after"],
      [
        ["E-commerce entity with at least 2 crore registered users in India", "All purposes except giving access to the user account and to virtual tokens usable for money, goods or services", "3 years from the later of the user's last contact or exercise of rights, or the commencement of the Rules"],
        ["Online gaming intermediary with at least 50 lakh registered users in India", "Same", "Same"],
        ["Social media intermediary with at least 2 crore registered users in India", "Same", "Same"],
      ],
      "Third Schedule to the DPDP Rules"
    ),
    links: [
      { href: "/dpdpa-act/section-8", label: "Section 8: erasure duty" },
      { href: "/resources/case-studies/consent-management-ecommerce", label: "Case study: e-commerce consent and erasure" },
    ],
    faqs: [
      { q: "When must large platforms delete inactive users' data?", a: "E-commerce and social media platforms with at least 2 crore registered users, and online gaming intermediaries with at least 50 lakh, must erase data after three years of inactivity, with 48 hours' notice, under Rule 8 and the Third Schedule." },
      { q: "Do all companies have to keep logs for one year?", a: "Yes. Rule 8(3) requires every Data Fiduciary to retain personal data, traffic data and processing logs for at least one year for the Seventh Schedule purposes, then erase them unless another law requires longer." },
    ],
  },
  {
    n: 9,
    heading: "Contact information of person to answer questions about processing",
    phase: "may2027",
    sections: [8],
    summary:
      "Rule 9 requires every Data Fiduciary to publish the contact details of its DPO or a responsible person on its website or app and in every rights reply.",
    text: [
      "Every Data Fiduciary must prominently publish on its website or app, and mention in every response to a communication for the exercise of rights under the Act, the business contact information of the Data Protection Officer (if applicable) or of a person able to answer, on its behalf, the Data Principal's questions about the processing of her personal data.",
    ],
    meaning: `
<p>Every Data Fiduciary needs a named contact point, not only Significant Data Fiduciaries. Two places are mandatory: a prominent spot on the website or app (for example the footer and privacy page), and every reply to a rights request.</p>
<p>A role-based email address (privacy@…) with a named owner meets the rule and survives staff changes.</p>`,
    links: [
      { href: "/insight/dpo-services-india", label: "DPO services in India" },
      { href: "/resources/guides/dpo-handbook", label: "DPO handbook" },
    ],
    faqs: [
      { q: "Does every company need a DPO under the DPDP Act?", a: "No. Only Significant Data Fiduciaries must appoint a DPO. Every other Data Fiduciary must publish the business contact details of a person who can answer questions about processing (Rule 9)." },
    ],
  },
  {
    n: 10,
    heading: "Verifiable consent for processing of personal data of child",
    phase: "may2027",
    sections: [9],
    summary:
      "Rule 10 explains verifiable parental consent for children's data: confirm the parent is an identifiable adult using reliable identity and age details.",
    text: [
      "(1) A Data Fiduciary must adopt appropriate technical and organisational measures to ensure verifiable consent of the parent is obtained before processing a child's personal data, and must observe due diligence to check that the individual identifying herself as the parent is an adult who is identifiable, if required for compliance with any law in India, by reference to (a) reliable details of identity and age available with the Data Fiduciary, or (b) voluntarily provided details of identity and age, or a virtual token mapped to them, issued by an authorised entity — including details or tokens verified and made available by a Digital Locker service provider.",
      "(2) \"Adult\" means an individual who has completed eighteen years; \"authorised entity\" means an entity entrusted by law or by the Central or a State Government with issuing identity and age details, or a person it appoints or permits; \"Digital Locker service provider\" means an intermediary notified under the IT Act rules.",
    ],
    meaning: `
<p>Rule 10 does not prescribe one method. The Data Fiduciary chooses measures that fit its service, but must be able to show that a real adult parent gave consent.</p>
<p>The Rules' illustrations describe two paths:</p>
<ul>
  <li><strong>Parent already a user:</strong> rely on reliable identity and age details the platform already holds.</li>
  <li><strong>Parent not a user:</strong> use identity and age details, or a virtual token, from an authorised entity — for example through DigiLocker.</li>
</ul>
<p>Rule 10 also implies an age-gating step: the service must find out whether a user is a child before it can know that parental consent is needed. Confirming that a user is not a child is itself an exempt purpose under Part B of the Fourth Schedule.</p>`,
    links: [
      { href: "/dpdpa-act/section-9", label: "Section 9: children's data" },
      { href: "/dpdp-rules/rule-12", label: "Rule 12: exemptions for children's data" },
    ],
    faqs: [
      { q: "How do you get verifiable parental consent under the DPDP Rules?", a: "Check that the person consenting is an identifiable adult, using reliable identity and age details already held, or details or a virtual token from an authorised entity such as a DigiLocker service provider (Rule 10)." },
      { q: "Is DigiLocker mandatory for parental consent?", a: "No. DigiLocker is one example of a source of verified identity and age details or tokens. Rule 10 lets the Data Fiduciary choose appropriate measures." },
    ],
  },
  {
    n: 11,
    heading: "Verifiable consent for processing of personal data of person with disability who has lawful guardian",
    phase: "may2027",
    sections: [9],
    summary:
      "Rule 11 requires Data Fiduciaries to verify that a person claiming to be the lawful guardian of a person with disability was appointed by a court or authority.",
    text: [
      "(1) The Data Fiduciary must observe due diligence to verify that the lawful guardian who consents on behalf of a person with disability has been appointed by a court, a designated authority or a local level committee under the law applicable to guardianship.",
      "(2) The rule defines \"designated authority\" (under section 15 of the Rights of Persons with Disabilities Act, 2016), \"law applicable to guardianship\" (that Act, or the National Trust Act, 1999 for autism, cerebral palsy, mental retardation and multiple disabilities), \"local level committee\" (under section 13 of the National Trust Act, 1999), and \"person with disability\" (a person who, despite adequate support, cannot take legally binding decisions).",
    ],
    meaning: `
<p>Rule 11 applies only to persons with disability who cannot take legally binding decisions even with support, and who have a lawful guardian. It does not apply to every person with a disability.</p>
<p>The check is documentary: ask for the court order or the certificate of appointment by the designated authority or local level committee, and record that it was verified.</p>`,
    links: [{ href: "/dpdpa-act/section-9", label: "Section 9: children and persons with disability" }],
    faqs: [
      { q: "Does Rule 11 apply to every person with a disability?", a: "No. It covers persons with disability who, despite adequate support, cannot take legally binding decisions and who have a lawful guardian appointed under the applicable guardianship law." },
    ],
  },
  {
    n: 12,
    heading: "Exemptions from certain obligations applicable to processing of personal data of child",
    phase: "may2027",
    sections: [9],
    summary:
      "Rule 12 and the Fourth Schedule exempt health providers, schools, crèches, school transport and set purposes from parental consent and the tracking ban.",
    text: [
      "(1) Section 9(1) and (3) do not apply to the classes of Data Fiduciaries in Part A of the Fourth Schedule, subject to the conditions there.",
      "(2) Section 9(1) and (3) do not apply to the purposes in Part B of the Fourth Schedule, subject to the conditions there.",
    ],
    meaning: `
<p>The exemptions switch off parental consent (section 9(1)) and the ban on tracking, monitoring and targeted ads (section 9(3)), but only within tight limits. The duty not to harm a child's well-being (section 9(2)) always applies.</p>`,
    schedule: table(
      ["Fourth Schedule", "Exempt class or purpose", "Limit"],
      [
        ["Part A, 1–2", "Clinical and mental health establishments, healthcare and allied healthcare professionals", "Only to provide or support health services, to the extent needed to protect the child's health"],
        ["Part A, 3", "Educational institutions", "Only tracking and behavioural monitoring for educational activities or the child's safety"],
        ["Part A, 4", "Crèches and child day-care centres", "Only tracking and monitoring for the child's safety"],
        ["Part A, 5", "Transport providers engaged by schools or crèches", "Only location tracking for safety during travel"],
        ["Part B, 1–2", "Exercising a legal power, or giving a subsidy or benefit, in the child's interest", "Only to the extent necessary"],
        ["Part B, 3", "Creating an email-only user account", "Only for email communication"],
        ["Part B, 4", "Determining real-time location for the child's safety", "Only that purpose"],
        ["Part B, 5", "Keeping harmful information, services or ads away from the child", "Only that purpose"],
        ["Part B, 6", "Confirming that a user is not a child, and Rule 10 due diligence", "Only that purpose"],
      ],
      "Fourth Schedule to the DPDP Rules (summary)"
    ),
    links: [
      { href: "/dpdpa-act/section-9", label: "Section 9: children's data" },
      { href: "/insight/sector-specific-data-protection", label: "Sector rules for education and health" },
    ],
    faqs: [
      { q: "Do schools need parental consent under the DPDP Act?", a: "Educational institutions are exempt from parental consent and the tracking ban only for tracking and behavioural monitoring for educational activities or the child's safety (Fourth Schedule, Part A). Other processing still needs verifiable parental consent." },
      { q: "Are hospitals exempt from parental consent for children?", a: "Yes, to the extent needed to provide health services to protect the child's health (Fourth Schedule, Part A)." },
    ],
  },
  {
    n: 13,
    heading: "Additional obligations of Significant Data Fiduciary",
    phase: "may2027",
    sections: [10, 16],
    summary:
      "Rule 13 requires Significant Data Fiduciaries to run a DPIA and audit every 12 months, report to the Board, check algorithms and keep specified data in India.",
    text: [
      "(1) A Significant Data Fiduciary must, once every twelve months from the date it is notified as such, undertake a Data Protection Impact Assessment and an audit to ensure effective compliance.",
      "(2) It must ensure that the person carrying out the DPIA and audit furnishes to the Board a report containing significant observations.",
      "(3) It must observe due diligence to verify that technical measures, including algorithmic software, adopted by it for hosting, display, uploading, modification, publishing, transmission, storage, updating or sharing of personal data are not likely to pose a risk to the rights of Data Principals.",
      "(4) It must ensure that personal data specified by the Central Government on the basis of a committee's recommendations is processed subject to the restriction that it, and the traffic data pertaining to it, is not transferred outside India.",
      "(5) The committee is constituted by the Central Government and includes officials of the Ministry of Electronics and Information Technology, and may include officials of other ministries or departments.",
    ],
    meaning: `
<p>Rule 13 turns the general duties in <a href="/dpdpa-act/section-10">section 10</a> into an annual cycle:</p>
<ol>
  <li>Run a DPIA and an independent audit within 12 months of notification, and every 12 months after.</li>
  <li>Have the assessor send significant observations directly to the Data Protection Board.</li>
  <li>Check algorithms and automated systems for risks to people's rights — a duty that reaches AI models, recommendation engines and content moderation tools.</li>
  <li>Keep any categories of personal data the Government specifies, with their traffic data, inside India.</li>
</ol>
${callout("warn", "Direct reporting to the Board", "<p>Because the auditor reports significant observations straight to the Board, findings cannot be quietly fixed and forgotten. Remediation plans should be ready before the report goes in.</p>")}`,
    links: [
      { href: "/insight/significant-data-fiduciary-readiness", label: "SDF readiness programme" },
      { href: "/resources/guides/dpia-guide", label: "DPIA guide" },
      { href: "/resources/case-studies/dpia-implementation-finance", label: "Case study: a DPIA for a lending model" },
    ],
    faqs: [
      { q: "How often must a Significant Data Fiduciary do a DPIA?", a: "Once every twelve months from the date of its notification as a Significant Data Fiduciary, together with an audit (Rule 13(1))." },
      { q: "Does Rule 13 require data localisation?", a: "Only for personal data the Central Government specifies on a committee's recommendation. That data and its traffic data must not be transferred outside India by a Significant Data Fiduciary (Rule 13(4))." },
    ],
  },
  {
    n: 14,
    heading: "Rights of Data Principals",
    phase: "may2027",
    sections: [11, 12, 13, 14],
    summary:
      "Rule 14 says how Data Principals exercise DPDP rights: published request methods and identifiers, grievance replies within 90 days, and nomination.",
    text: [
      "(1) The Data Fiduciary and, where applicable, the Consent Manager must prominently publish on its website or app, or both, the means by which a Data Principal may make a request to exercise her rights, and the particulars (such as a username or identifier) needed to identify her.",
      "(2) To exercise her rights, the Data Principal may make a request to the Data Fiduciary to which she gave consent, using the means it has published.",
      "(3) Every Data Fiduciary and Consent Manager must publish the period within which it will respond to grievances and implement technical and organisational measures to respond within that period, which must be reasonable and not exceed ninety days.",
      "(4) The Data Principal may nominate one or more individuals, in line with the Data Fiduciary's terms of service and applicable law.",
      "(5) \"Identifier\" means any sequence of characters issued by the Data Fiduciary to identify the Data Principal, such as a customer identification file number, application reference number, enrolment ID, email address, mobile number or licence number.",
    ],
    meaning: `
<p>Rule 14 is the operating manual for <a href="/dpdpa-act/section-11">sections 11 to 14</a>. Before May 2027, every Data Fiduciary should have:</p>
<ul>
  <li>a published request channel (form, email or in-app option) and a list of the identifiers needed;</li>
  <li>a published response period for grievances — 90 days at most, though much shorter targets are better practice;</li>
  <li>a way to record nominees;</li>
  <li>replies that include the contact person required by Rule 9.</li>
</ul>`,
    links: [
      { href: "/rights", label: "Data Principal rights" },
      { href: "/insight/data-subject-rights-guide", label: "How to handle rights requests" },
      { href: "/data-principal-rights", label: "Make a rights request" },
    ],
    faqs: [
      { q: "What is the response time for DPDP rights requests?", a: "Each Data Fiduciary must publish its response period for grievances, which must be reasonable and not exceed 90 days (Rule 14(3))." },
      { q: "What identifier can a company ask for in a rights request?", a: "An identifier it issued, such as a customer ID, application reference number, enrolment ID, email address, mobile number or licence number (Rule 14(5))." },
    ],
  },
  {
    n: 15,
    heading: "Transfer of personal data outside the territory of India",
    phase: "may2027",
    sections: [16],
    summary:
      "Rule 15 lets personal data leave India subject to government requirements on making it available to a foreign State or entities under its control.",
    text: [
      "Any personal data processed by a Data Fiduciary within India, or outside India in connection with offering goods or services to Data Principals in India, may be transferred outside India subject to the requirements the Central Government may specify by general or special order regarding making such data available to any foreign State, or to any person or entity under the control of or acting as an agency of such a State.",
    ],
    meaning: `
<p>Rule 15 adds one layer to <a href="/dpdpa-act/section-16">section 16</a>'s negative-list model. Transfers remain allowed, but the Government can set conditions on data being made available to foreign governments or their agencies — for example foreign law-enforcement access.</p>
<p>No such order had been reported as of December 2026, as far as we could find. Companies should still map where their data goes and which foreign laws could compel access, so they can respond quickly if an order is issued.</p>`,
    links: [
      { href: "/cross-border", label: "Cross-border transfers" },
      { href: "/resources/guides/cross-border-data-transfer", label: "Cross-border data transfer guide" },
    ],
    faqs: [
      { q: "Do the DPDP Rules restrict cross-border data transfers?", a: "Transfers are allowed, but Rule 15 lets the Central Government set requirements by order on making personal data available to a foreign State or entities it controls. Section 16 restrictions and sector rules also apply." },
    ],
  },
  {
    n: 16,
    heading: "Exemption from Act for research, archiving or statistical purposes",
    phase: "may2027",
    sections: [17],
    summary:
      "Rule 16 exempts research, archiving and statistical processing from the DPDP Act if it meets the Second Schedule standards.",
    text: [
      "The Act does not apply to processing of personal data necessary for research, archiving or statistical purposes if it is carried out in accordance with the standards in the Second Schedule.",
    ],
    meaning: `
<p>Rule 16 completes <a href="/dpdpa-act/section-17">section 17(2)(b)</a>. Two conditions must both be met: the data is not used for any decision specific to a Data Principal (from the Act), and the Second Schedule standards are followed (from the Rule):</p>
<ul>
  <li>lawful processing, only for the stated purpose, limited to necessary data;</li>
  <li>reasonable accuracy and retention only as long as needed;</li>
  <li>reasonable security safeguards;</li>
  <li>accountability of the person deciding the purpose and means.</li>
</ul>
<p>Commercial "research" that feeds decisions about individuals — for example credit scoring or targeted marketing — does not qualify.</p>`,
    links: [{ href: "/dpdpa-act/section-17", label: "Section 17: exemptions" }],
    faqs: [
      { q: "Is academic research exempt from the DPDP Act?", a: "Yes, if the processing is necessary for research, archiving or statistics, is not used for decisions about specific individuals, and follows the Second Schedule standards (section 17(2)(b) and Rule 16)." },
    ],
  },
  {
    n: 17,
    heading: "Appointment of Chairperson and other Members",
    phase: "nov2025",
    sections: [19],
    summary:
      "Rule 17 sets up search-cum-selection committees, led by the Cabinet Secretary and the MeitY Secretary, to recommend the Data Protection Board's members.",
    text: [
      "(1) For the Chairperson, a Search-cum-Selection Committee chaired by the Cabinet Secretary, with the Secretaries of the Department of Legal Affairs and of MeitY and two experts, recommends individuals.",
      "(2) For other Members, a Search-cum-Selection Committee chaired by the Secretary of MeitY, with the Secretary of the Department of Legal Affairs and two experts, recommends individuals.",
      "(3) The Central Government appoints after considering the recommendations and the individual's suitability.",
      "(4) A vacancy, absence or defect in a committee does not invalidate its proceedings.",
    ],
    meaning: `
<p>All selection committee members are serving government officials or experts chosen by the Government. Supporters see this as practical; critics argue it gives the executive too much say over a body that will also hear complaints against government departments.</p>`,
    links: [{ href: "/board", label: "Data Protection Board of India" }],
    faqs: [
      { q: "Who appoints the Data Protection Board?", a: "The Central Government, after recommendations from search-cum-selection committees chaired by the Cabinet Secretary (for the Chairperson) and the MeitY Secretary (for other Members) under Rule 17." },
    ],
  },
  {
    n: 18,
    heading: "Salary, allowances and other terms and conditions of service of Chairperson and other Members",
    phase: "nov2025",
    sections: [20],
    summary:
      "Rule 18 applies the Fifth Schedule: ₹4.5 lakh a month for the Board's Chairperson and ₹4 lakh for Members, with no house or car.",
    text: [
      "The salary, allowances and other terms and conditions of service of the Chairperson and other Members are as specified in the Fifth Schedule.",
    ],
    meaning: `
<p>Under the Fifth Schedule, the Chairperson receives a consolidated salary of ₹4,50,000 a month and other Members ₹4,00,000, without house or car facilities. Members are eligible for provident fund but not pension or gratuity, and receive travel, medical and leave benefits under Central Government rules.</p>
<p>The Schedule also rules out a sitting fee and sumptuary allowance, applies the Central Civil Services (Leave) Rules, 1972, with the Chairperson's leave sanctioned by the Central Government, and refers any matter not covered to the Central Government, whose decision is final.</p>`,
    links: [{ href: "/dpdpa-act/section-20", label: "Section 20: term of office" }],
    faqs: [
      { q: "Do Data Protection Board Members get a pension?", a: "No. Under the Fifth Schedule they are eligible for provident fund but not pension or gratuity." },
      { q: "What is the salary of a Data Protection Board Member?", a: "₹4,00,000 per month consolidated; the Chairperson receives ₹4,50,000 (Fifth Schedule, applied by Rule 18)." },
    ],
  },
  {
    n: 19,
    heading: "Procedure for meetings of Board and authentication of its orders, directions and instruments",
    phase: "nov2025",
    sections: [23, 28],
    summary:
      "Rule 19 sets how the Data Protection Board meets and decides, and requires inquiries to finish within six months, extendable by three months at a time.",
    text: [
      "(1)–(2) The Chairperson fixes the date, time and place of meetings and the agenda, and presides; in her absence the Members present choose one of themselves to preside.",
      "(3) Quorum is one-third of the membership.",
      "(4) Decisions are by majority of Members present and voting; the presiding person has a casting vote in a tie.",
      "(5) A Member with an interest in an item must not take part or vote.",
      "(6) In an emergency, the Chairperson may act alone with recorded reasons, inform all Members within seven days and place the action before the next meeting for ratification.",
      "(7) Items may be decided by circulation if the Chairperson directs.",
      "(8) Orders, directions and instruments may be authenticated by the Chairperson, any Member or an authorised individual.",
      "(9) An inquiry must be completed within six months of receiving the intimation, complaint, reference or direction under section 27, extendable by up to three months at a time for reasons recorded in writing.",
    ],
    meaning: `
<p>For organisations facing the Board, sub-rule (9) is the one to note: an inquiry has a six-month target from the trigger date, though extensions are possible. Plan for evidence requests and hearings within that window.</p>`,
    links: [
      { href: "/dpdpa-act/section-28", label: "Section 28: Board procedure" },
      { href: "/board", label: "Data Protection Board of India" },
    ],
    faqs: [
      { q: "How long does the Data Protection Board have to complete an inquiry?", a: "Six months from receiving the intimation, complaint, reference or direction, extendable by up to three months at a time for recorded reasons (Rule 19(9))." },
    ],
  },
  {
    n: 20,
    heading: "Functioning of Board as digital office",
    phase: "nov2025",
    sections: [28],
    summary:
      "Rule 20 makes the Data Protection Board a digital office that can hold proceedings without physical presence, while keeping its power to summon.",
    text: [
      "The Board functions as a digital office and may adopt techno-legal measures to conduct proceedings in a manner that does not require the physical presence of any individual, without affecting its power to summon and enforce attendance and examine persons on oath.",
    ],
    meaning: `
<p>Complaints, filings, hearings and orders are expected to be online. In practice this means a company's responses and evidence should be ready in digital form, and its DPO or legal team should be able to appear in virtual hearings at short notice.</p>
<p>Digital-by-design proceedings also fit section 28(1) of the Act, which asks the Board to make receipt of complaints, allocation, hearings and decisions digital as far as practicable. Keep a single digital case file for each matter: the original intimation, all correspondence, evidence and internal decisions.</p>`,
    links: [{ href: "/insight/data-protection-board-portal-launch-2026", label: "Data Protection Board portal launch" }],
    faqs: [
      { q: "Can the Board still require someone to appear in person?", a: "Yes. Rule 20 keeps the Board's power to summon and enforce the attendance of any person and examine her on oath." },
      { q: "Do I need to appear in person before the Data Protection Board?", a: "Usually not. The Board works as a digital office and may conduct proceedings without physical presence (Rule 20), but it keeps the power to summon people." },
    ],
  },
  {
    n: 21,
    heading: "Terms and conditions of appointment and service of officers and employees of Board",
    phase: "nov2025",
    sections: [24],
    summary:
      "Rule 21 and the Sixth Schedule set how the Data Protection Board's officers and employees are appointed, mainly on deputation for up to five years.",
    text: [
      "(1) The Board may, with prior approval of the Central Government, appoint officers and employees it considers necessary.",
      "(2) Their terms and conditions of service are as specified in the Sixth Schedule.",
    ],
    meaning: `
<p>The Sixth Schedule provides for deputation of up to five years from the Central or State Governments, autonomous or statutory bodies, public sector enterprises, or the National Institute for Smart Government, with Central Government service rules on conduct, discipline, leave and benefits.</p>
<p>The Sixth Schedule also extends gratuity under the Payment of Gratuity Act, 1972, a group health scheme, leave travel concession and Central Government travel allowance rules to Board staff, and applies the Central Civil Services conduct and disciplinary rules.</p>`,
    links: [{ href: "/dpdpa-act/section-24", label: "Section 24: Board staff" }],
    faqs: [
      { q: "Does the Board recruit directly from the private sector?", a: "The Sixth Schedule describes officers and employees on deputation from government bodies, statutory and autonomous bodies, public sector enterprises and the National Institute for Smart Government. It does not set out a separate route for direct private-sector recruitment." },
      { q: "How are Data Protection Board staff appointed?", a: "With Central Government approval, mainly on deputation for up to five years from government bodies, under Rule 21 and the Sixth Schedule." },
    ],
  },
  {
    n: 22,
    heading: "Appeal to Appellate Tribunal",
    phase: "may2027",
    sections: [29],
    summary:
      "Rule 22 sets how appeals against Data Protection Board orders are filed with TDSAT: digitally, with the TRAI Act fee, under natural justice.",
    text: [
      "(1) An appeal against an order or direction of the Board is filed digitally, in the form decided by the Appellate Tribunal.",
      "(2) The fee is the same as for an appeal under the TRAI Act, 1997, unless reduced or waived by the Tribunal's Chairperson, and is paid digitally through UPI or another RBI-authorised payment system.",
      "(3) The Tribunal is not bound by the Code of Civil Procedure, 1908, follows natural justice, may regulate its own procedure, and functions as a digital office without requiring physical presence, while keeping its power to summon.",
    ],
    meaning: `
<p>Together with <a href="/dpdpa-act/section-29">section 29</a>, the appeal path is: file digitally with TDSAT within 60 days of the Board's order, pay the TRAI-equivalent fee online, and expect a decision target of six months.</p>`,
    links: [{ href: "/dpdpa-act/section-29", label: "Section 29: appeals" }],
    faqs: [
      { q: "How do I file an appeal against a Data Protection Board order?", a: "Digitally with TDSAT, within 60 days, paying the same fee as for appeals under the TRAI Act through UPI or another RBI-authorised system (section 29 and Rule 22)." },
    ],
  },
  {
    n: 23,
    heading: "Calling for information from Data Fiduciary or intermediary",
    phase: "may2027",
    sections: [36, 10],
    summary:
      "Rule 23 lets the Government call for information from Data Fiduciaries and intermediaries for security, legal functions or assessing SDF status.",
    text: [
      "(1) For the purposes in the Seventh Schedule, the Central Government, through the authorised person named there, may require a Data Fiduciary or intermediary to furnish information within the period it specifies.",
      "(2) Where disclosure would likely prejudice the sovereignty and integrity of India or the security of the State, the Government may require the Data Fiduciary or intermediary not to disclose the request to the Data Principal or anyone else without the authorised person's prior written permission.",
      "(3) \"Intermediary\" has the meaning in the IT Act, 2000.",
    ],
    meaning: `
<p>Rule 23 gives effect to <a href="/dpdpa-act/section-36">section 36</a>. The Seventh Schedule limits the purposes to three:</p>
${table(
  ["Purpose", "Authorised person"],
  [
    ["Use by the State in the interest of sovereignty, integrity or security", "An officer notified under section 17(2)(a), as designated"],
    ["Use by the State for a function under law or a legal disclosure obligation", "A person authorised under that law"],
    ["Assessing whether a Data Fiduciary should be notified as a Significant Data Fiduciary", "A MeitY officer designated by the Secretary"],
  ],
  "Seventh Schedule to the DPDP Rules"
)}
<p>Set up a process for verifying and logging such requests, and for gag orders under sub-rule (2), alongside the existing process for law-enforcement requests.</p>`,
    links: [{ href: "/dpdpa-act/section-36", label: "Section 36: power to call for information" }],
    faqs: [
      { q: "Can the government ask a company for user data under the DPDP Rules?", a: "Yes, for the three purposes in the Seventh Schedule — State security, legal functions, and assessing Significant Data Fiduciary status — through an authorised person, under Rule 23." },
    ],
  },
];
