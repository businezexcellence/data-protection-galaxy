// data/dpdp-law/sections-1-10.ts
// Chapter I (Preliminary) and Chapter II (Obligations of Data Fiduciary).
import type { ActSection } from "./types";
import { callout, table } from "../guide-content/html";

export const SECTIONS_1_10: ActSection[] = [
  {
    n: 1,
    chapter: 1,
    heading: "Short title and commencement",
    phase: "nov2025",
    summary:
      "Section 1 names the DPDP Act, 2023 and lets the Central Government bring different provisions into force on different dates. The phases end in May 2027.",
    text: [
      "(1) The Act may be cited as the Digital Personal Data Protection Act, 2023.",
      "(2) It comes into force on the date the Central Government notifies in the Official Gazette. Different dates may be set for different provisions, and a reference to commencement in any provision means the date that provision starts.",
    ],
    meaning: `
<p>Section 1 is why the DPDP Act did not apply all at once. Parliament passed the Act in August 2023, but section 1(2) left the start dates to the Central Government. On 13 November 2025 the Government used this power (notification G.S.R. 843(E)) to bring the Act into force in three phases.</p>
${table(
  ["Phase", "Date", "Provisions"],
  [
    ["1", "13 November 2025", "Sections 1(2), 2, 18 to 26, 35, 38 to 43, and 44(1) and (3): definitions, the Data Protection Board, rule-making and the RTI amendment"],
    ["2", "One year later (November 2026)", "Section 6(9) (registration of Consent Managers) and section 27(1)(d)"],
    ["3", "18 months later (May 2027)", "Sections 3 to 5, 6(1)–(8) and (10), 7 to 17, 27 (except 27(1)(d)), 28 to 34, 36, 37 and 44(2): all the duties of Data Fiduciaries, the rights of Data Principals and penalties"],
  ],
  "Commencement of the DPDP Act, 2023"
)}
<p>The practical result: until May 2027 the core duties (notice, consent, security, breach reporting, children's data, rights) are not yet enforceable, but the Board exists and the rules are final. Organisations are expected to use this period to get ready.</p>
<p>Because "commencement" means each provision's own start date, time limits that run "from commencement" — such as the five-year window in section 17(5) or the three-year limit in section 43(2) — are counted from the date the relevant provision began.</p>`,
    rules: [1],
    related: [2, 40, 43],
    links: [
      { href: "/dpdp-rules", label: "DPDP Rules 2025 and their start dates" },
      { href: "/insight/dpdp-compliance-guide", label: "DPDP compliance guide and timeline" },
    ],
    faqs: [
      { q: "When does the DPDP Act come into force?", a: "In three phases from 13 November 2025. Definitions and the Data Protection Board started that day; Consent Manager registration starts one year later; the main duties of Data Fiduciaries, Data Principal rights and penalties start 18 months later, in May 2027." },
      { q: "Is the DPDP Act enforceable today?", a: "Only partly. The Board and the rule-making provisions are in force, but sections 3 to 17 and the penalty provisions start in May 2027, so the Board cannot penalise a breach of those duties before then." },
    ],
  },
  {
    n: 2,
    chapter: 1,
    heading: "Definitions",
    phase: "nov2025",
    summary:
      "Section 2 defines the DPDP Act's key terms: personal data, Data Fiduciary, Data Principal, Data Processor, child, consent manager, breach and more.",
    text: [
      "(a) Appellate Tribunal — the Telecom Disputes Settlement and Appellate Tribunal (TDSAT) under section 14 of the TRAI Act, 1997.",
      "(b) automated — any digital process that can operate automatically in response to instructions or otherwise to process data.",
      "(c) Board — the Data Protection Board of India set up under section 18.",
      "(d) certain legitimate uses — the uses listed in section 7.",
      "(e) Chairperson — the Chairperson of the Board.",
      "(f) <span id=\"child\">child</span> — an individual who has not completed eighteen years of age.",
      "(g) <span id=\"consent-manager\">Consent Manager</span> — a person registered with the Board who acts as a single point of contact for a Data Principal to give, manage, review and withdraw consent through an accessible, transparent and interoperable platform.",
      "(h) data — a representation of information, facts, concepts, opinions or instructions suitable for communication, interpretation or processing by humans or automated means.",
      "(i) <span id=\"data-fiduciary\">Data Fiduciary</span> — any person who, alone or with others, decides the purpose and means of processing personal data.",
      "(j) <span id=\"data-principal\">Data Principal</span> — the individual to whom the personal data relates; for a child this includes the parents or lawful guardian, and for a person with disability it includes the lawful guardian acting on their behalf.",
      "(k) <span id=\"data-processor\">Data Processor</span> — any person who processes personal data on behalf of a Data Fiduciary.",
      "(l) <span id=\"data-protection-officer\">Data Protection Officer</span> — an individual appointed by a Significant Data Fiduciary under section 10(2)(a).",
      "(m) digital office — an office where proceedings, from receipt of an intimation, complaint, reference, direction or appeal to its disposal, are conducted online or in digital mode.",
      "(n) digital personal data — personal data in digital form.",
      "(o) gain and (p) loss — a temporary or permanent gain or loss in property or services, or a gain or loss of an opportunity to earn remuneration or financial advantage (other than legitimate remuneration).",
      "(q) Member — a Member of the Board, including the Chairperson.",
      "(r) notification — a notification published in the Official Gazette.",
      "(s) person — includes an individual, a Hindu undivided family, a company, a firm, an association or body of individuals (incorporated or not), the State, and every artificial juristic person.",
      "(t) <span id=\"personal-data\">personal data</span> — any data about an individual who is identifiable by or in relation to that data.",
      "(u) <span id=\"personal-data-breach\">personal data breach</span> — any unauthorised processing, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises its confidentiality, integrity or availability.",
      "(v) prescribed — prescribed by rules made under the Act.",
      "(w) proceeding — any action taken by the Board under the Act.",
      "(x) <span id=\"processing\">processing</span> — a wholly or partly automated operation or set of operations on digital personal data, such as collection, recording, organisation, structuring, storage, adaptation, retrieval, use, alignment or combination, indexing, sharing, disclosure, dissemination, restriction, erasure or destruction.",
      "(y) she — refers to an individual, irrespective of gender.",
      "(z) <span id=\"significant-data-fiduciary\">Significant Data Fiduciary</span> — a Data Fiduciary or class of Data Fiduciaries notified by the Central Government under section 10.",
      "(za) <span id=\"specified-purpose\">specified purpose</span> — the purpose stated in the notice given by the Data Fiduciary to the Data Principal under the Act and the rules.",
      "(zb) State — the State as defined in Article 12 of the Constitution.",
    ],
    meaning: `
<p>Most questions about the DPDP Act turn on four terms. Getting them right decides who has duties and what is covered.</p>
${table(
  ["Term", "In plain words", "Example"],
  [
    ["Data Fiduciary", "The organisation that decides why and how personal data is used. It carries the legal duties.", "An online store deciding to collect customers' addresses for delivery"],
    ["Data Processor", "A service provider that handles personal data only on the Fiduciary's instructions.", "The cloud host or courier software the store uses"],
    ["Data Principal", "The person the data is about. Parents or guardians act for children and some persons with disability.", "The customer"],
    ["Personal data", "Any data about an individual who can be identified from it or with it.", "Name, phone number, order history, device ID linked to a customer"],
  ],
  "The core roles under section 2"
)}
<p>Three points are easy to miss:</p>
<ul>
  <li><strong>"Fiduciary", not "controller".</strong> The word was chosen to signal a duty of trust towards the individual. Functionally it matches the GDPR's "controller".</li>
  <li><strong>A child is anyone under 18</strong>, not 13 or 16 as in many other laws. That widens the reach of the verifiable parental consent rule in section 9.</li>
  <li><strong>Only digital personal data is covered</strong> (clauses (n) and (x)). Paper records are outside the Act unless they are later digitised — see section 3.</li>
</ul>
<p>There is no separate category of "sensitive personal data" in the Act. Sensitivity matters only as a factor, for example in notifying Significant Data Fiduciaries (section 10) and in fixing penalties (section 33).</p>
<p>The DPDP Rules, 2025 add four definitions of their own — "Act", "techno-legal measures", "user account" and "verifiable consent" — in Rule 2.</p>`,
    rules: [2],
    related: [3, 4, 10],
    gdpr: "Article 4 (definitions). \"Data Fiduciary\" corresponds to \"controller\" and \"Data Principal\" to \"data subject\".",
    links: [
      { href: "/glossary", label: "DPDP glossary" },
      { href: "/obligations", label: "Data Fiduciary obligations" },
      { href: "/rights", label: "Data Principal rights" },
    ],
    faqs: [
      { q: "What is a Data Fiduciary under the DPDP Act?", a: "A Data Fiduciary is any person — a company, firm, individual, the State or other body — that alone or with others decides the purpose and means of processing personal data (section 2(i)). It is the party that must comply with the Act." },
      { q: "What does DPDPA stand for?", a: "DPDPA stands for the Digital Personal Data Protection Act, 2023 (Act No. 22 of 2023), India's data protection law. It is also written as the DPDP Act." },
      { q: "Who is a child under the DPDP Act?", a: "An individual who has not completed eighteen years of age (section 2(f)). Processing a child's personal data needs verifiable consent of a parent or lawful guardian under section 9." },
      { q: "Is there sensitive personal data under the DPDP Act?", a: "No. Unlike the earlier SPDI Rules under the IT Act or the GDPR's special categories, the DPDP Act treats all personal data in one category. Sensitivity is considered when notifying Significant Data Fiduciaries and when the Board fixes penalties." },
    ],
  },
  {
    n: 3,
    chapter: 1,
    heading: "Application of Act",
    phase: "may2027",
    summary:
      "Section 3 sets the DPDP Act's scope: digital personal data processed in India, offshore processing for offering goods or services in India, and the exclusions.",
    text: [
      "(a) The Act applies to processing of digital personal data within India, where the data is collected in digital form, or collected in non-digital form and digitised later.",
      "(b) It also applies to processing outside India if it is connected with offering goods or services to Data Principals within India.",
      "(c) It does not apply to (i) personal data processed by an individual for a personal or domestic purpose, or (ii) personal data made or caused to be made publicly available by the Data Principal herself, or by another person under a legal obligation to publish it.",
    ],
    meaning: `
<p>Section 3 answers "does the Act apply to us?" in three steps.</p>
<p><strong>Inside India:</strong> any processing of digital personal data, whoever the person is. Paper forms are covered once they are scanned or keyed into a system.</p>
<p><strong>Outside India:</strong> only if the processing is connected with offering goods or services to people in India. A foreign app that sells to Indian users is covered. A foreign company that merely <em>monitors</em> people in India without offering them anything is not caught by this clause — a narrower test than the GDPR's, which also covers monitoring behaviour.</p>
<p><strong>Not covered at all:</strong></p>
<ul>
  <li>Purely personal or domestic use, such as a family WhatsApp group or a personal phone book.</li>
  <li>Data the person made public herself (for example a public social media post), or data someone is legally required to publish (for example a list a regulator must disclose).</li>
</ul>
${callout("info", "Note on Indian companies serving foreign clients", "<p>Data about people outside India, processed in India under a contract with a foreign person, is exempt from most of the Act under section 17(1)(d). Security safeguards under section 8(5) still apply.</p>")}`,
    related: [2, 16, 17],
    penalty: "Not a duty in itself. Breaches of the duties it brings into scope are penalised under the Schedule.",
    gdpr: "Article 2 (material scope) and Article 3 (territorial scope). The DPDP Act has no \"monitoring of behaviour\" trigger for offshore processing.",
    links: [
      { href: "/insight/cross-border-data-transfer", label: "Cross-border data transfer under the DPDP Act" },
      { href: "/compare/dpdpa-vs-gdpr", label: "DPDPA vs GDPR comparison" },
    ],
    faqs: [
      { q: "Does the DPDP Act apply to foreign companies?", a: "Yes, if they process digital personal data in connection with offering goods or services to people in India (section 3(b)). Processing inside India is covered regardless of who does it." },
      { q: "Does the DPDP Act apply to paper records?", a: "Not to purely paper records. It covers personal data collected in digital form, and data collected on paper that is later digitised (section 3(a))." },
      { q: "Is publicly available personal data covered?", a: "Data made public by the Data Principal herself, or published by someone under a legal obligation, is outside the Act (section 3(c)(ii)). Other public data — for example data leaked or published by a third party without such an obligation — is still covered." },
    ],
  },
  {
    n: 4,
    chapter: 2,
    heading: "Grounds for processing personal data",
    phase: "may2027",
    summary:
      "Section 4 allows personal data to be processed only for a lawful purpose, with the Data Principal's consent or for a legitimate use listed in section 7.",
    text: [
      "(1) A person may process personal data only in accordance with the Act and for a lawful purpose, (a) for which the Data Principal has given consent, or (b) for certain legitimate uses.",
      "(2) A \"lawful purpose\" means any purpose not expressly forbidden by law.",
    ],
    meaning: `
<p>Section 4 is the gateway to all processing. There are only two lawful grounds:</p>
<ol>
  <li><strong>Consent</strong>, meeting the standard in section 6 and preceded by a notice under section 5; or</li>
  <li><strong>A legitimate use</strong> listed in section 7 — for example data voluntarily given for a purpose, State functions, legal duties, medical emergencies or employment.</li>
</ol>
<p>The GDPR has six bases, including contract and "legitimate interests". The DPDP Act has neither as such. Activities that a European company might base on legitimate interests — analytics, marketing, fraud scoring beyond what the customer asked for — generally need consent in India unless they fit a section 7 use.</p>
<p>The purpose must also be lawful, which section 4(2) defines broadly: anything not expressly forbidden by law.</p>
${callout("tip", "Practical step", "<p>Map every processing activity to one ground: consent (with the notice and record) or a specific clause of section 7. Activities that fit neither must stop or be redesigned.</p>")}`,
    related: [5, 6, 7],
    penalty: "Up to ₹50 crore (Schedule, item 7: breach of any other provision).",
    gdpr: "Article 6 (lawfulness of processing). The DPDP Act has no contract or legitimate-interests basis.",
    links: [
      { href: "/lawful-processing", label: "Consent and lawful processing" },
      { href: "/insight/click-wrap-agreements-consent", label: "Click-wrap agreements and consent" },
    ],
    faqs: [
      { q: "What are the lawful grounds for processing under the DPDP Act?", a: "Two: consent of the Data Principal under section 6, or one of the legitimate uses listed in section 7. The purpose must also be lawful, meaning not expressly forbidden by law." },
      { q: "Is there a legitimate interests basis in the DPDP Act?", a: "No. The Act lists specific legitimate uses in section 7 instead of a general legitimate-interests test. Processing that does not fit those uses needs consent." },
    ],
  },
  {
    n: 5,
    chapter: 2,
    heading: "Notice",
    phase: "may2027",
    summary:
      "Section 5 requires a notice with every consent request: the personal data, the purpose, how to withdraw or complain, in English or a scheduled language.",
    text: [
      "(1) Every request for consent must be accompanied or preceded by a notice informing the Data Principal of (i) the personal data and the purpose of processing, (ii) how she may exercise her rights under section 6(4) and section 13, and (iii) how she may complain to the Board.",
      "(2) Where consent was given before the Act's commencement, the Data Fiduciary must, as soon as reasonably practicable, give a notice with the same information, and may continue processing until the Data Principal withdraws consent.",
      "(3) The Data Principal may choose to read the notice in English or in any language in the Eighth Schedule to the Constitution.",
    ],
    meaning: `
<p>No notice, no valid consent. Section 5 makes the notice a pre-condition for every consent request, and Rule 3 of the DPDP Rules sets the standard it must meet.</p>
<p>A compliant notice must:</p>
<ul>
  <li>stand on its own — understandable without reading other documents (Rule 3(a));</li>
  <li>list the personal data in itemised form and the specific purpose, with a description of the goods, services or uses it enables (Rule 3(b));</li>
  <li>give the link and means to withdraw consent, exercise rights and complain to the Board (Rule 3(c)).</li>
</ul>
<p>The language option matters. The Eighth Schedule lists 22 languages, and the Data Principal — not the company — chooses which one to read. A consumer app with users across India should be ready to offer its notice in the major languages of its user base.</p>
<p><strong>Existing customers:</strong> section 5(2) catches consent collected before May 2027. Companies must send these users a fresh notice "as soon as reasonably practicable"; they can keep processing until a user withdraws.</p>`,
    rules: [3],
    related: [6, 13, 17],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "Articles 13 and 14 (information to be provided). The DPDP notice is shorter but is tied to each consent request.",
    links: [
      { href: "/consent-notice", label: "DPDP consent notice builder" },
      { href: "/generator", label: "Privacy notice generator" },
    ],
    faqs: [
      { q: "What must a DPDP consent notice contain?", a: "The personal data (itemised) and the specific purpose, how to withdraw consent and exercise rights, and how to complain to the Data Protection Board (section 5(1) and Rule 3). It must be understandable on its own and in clear, plain language." },
      { q: "Do existing users need a new notice under the DPDP Act?", a: "Yes. Under section 5(2), where consent was given before commencement, the Data Fiduciary must send a notice as soon as reasonably practicable. It may continue processing until the person withdraws consent." },
      { q: "In which languages must the notice be available?", a: "The Data Principal can choose English or any of the 22 languages in the Eighth Schedule to the Constitution (section 5(3))." },
    ],
  },
  {
    n: 6,
    chapter: 2,
    heading: "Consent",
    phase: "mixed",
    phaseNote:
      "Section 6(9) (registration of Consent Managers) applies from November 2026; the rest of section 6 from May 2027.",
    summary:
      "Section 6 defines valid consent under the DPDP Act: free, specific, informed, unconditional, unambiguous, easy to withdraw, and provable by the Data Fiduciary.",
    text: [
      "(1) Consent must be free, specific, informed, unconditional and unambiguous, with a clear affirmative action, signifying agreement to processing for the specified purpose and limited to the personal data necessary for it.",
      "(2) Any part of a consent that infringes the Act, the rules or any other law is invalid to that extent.",
      "(3) Every consent request must be in clear and plain language, available in English or an Eighth Schedule language, and give the contact details of the Data Protection Officer (where applicable) or another person authorised to respond to requests.",
      "(4) Where consent is the basis of processing, the Data Principal may withdraw it at any time, with ease comparable to giving it.",
      "(5) Withdrawal does not affect the legality of processing done before it, and its consequences are borne by the Data Principal.",
      "(6) After withdrawal, the Data Fiduciary must, within a reasonable time, stop processing and make its Data Processors stop, unless processing without consent is required or authorised by law.",
      "(7) The Data Principal may give, manage, review or withdraw consent through a Consent Manager.",
      "(8) The Consent Manager is accountable to the Data Principal and acts on her behalf as prescribed.",
      "(9) Every Consent Manager must be registered with the Board, subject to prescribed technical, operational, financial and other conditions.",
      "(10) Where consent is the basis of processing and it is questioned in a proceeding, the Data Fiduciary must prove that notice was given and consent obtained in line with the Act and rules.",
    ],
    meaning: `
<p>Section 6 sets one of the strictest consent standards in any data protection law. Each word in sub-section (1) rules out a common practice:</p>
${table(
  ["Requirement", "What it rules out"],
  [
    ["Free", "Consent forced as a condition of an unrelated service"],
    ["Specific", "One blanket \"I agree\" for many purposes"],
    ["Informed", "Consent without the section 5 notice"],
    ["Unconditional", "Bundling optional processing with the service itself"],
    ["Unambiguous, clear affirmative action", "Pre-ticked boxes, silence or continued browsing"],
    ["Limited to necessary data", "Collecting extra fields \"just in case\""],
  ],
  "The section 6(1) test"
)}
<p><strong>Withdrawal</strong> must be as easy as giving consent. If consent took one tap, withdrawal cannot require an email to support. After withdrawal the company and its processors must stop within a reasonable time (section 6(6)), and erase the data unless the law requires it to be kept (section 8(7)).</p>
<p><strong>Burden of proof</strong> is on the Data Fiduciary (section 6(10)). Keep a record of the notice version shown, the purposes agreed, the time and the channel.</p>
<p><strong>Consent Managers</strong> are a uniquely Indian feature: registered platforms through which people can give and withdraw consent across many companies. Their registration (section 6(9), Rule 4 and the First Schedule) starts in November 2026.</p>`,
    rules: [3, 4],
    related: [4, 5, 7, 8],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "Article 4(11) and Article 7 (conditions for consent).",
    links: [
      { href: "/lawful-processing", label: "Consent and lawful processing" },
      { href: "/insight/click-wrap-agreements-consent", label: "Click-wrap agreements and valid consent" },
      { href: "/resources/case-studies/consent-management-ecommerce", label: "Case study: consent management in e-commerce" },
    ],
    faqs: [
      { q: "What is valid consent under the DPDP Act?", a: "Consent that is free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, for a specified purpose and limited to the data necessary for that purpose (section 6(1))." },
      { q: "Can a user withdraw consent at any time?", a: "Yes. Withdrawal must be possible at any time and as easy as giving consent (section 6(4)). The Data Fiduciary and its processors must then stop processing within a reasonable time." },
      { q: "Who must prove consent was given?", a: "The Data Fiduciary. If consent is questioned in a proceeding, it must prove that a notice was given and consent was obtained as the Act requires (section 6(10))." },
    ],
  },
  {
    n: 7,
    chapter: 2,
    heading: "Certain legitimate uses",
    phase: "may2027",
    summary:
      "Section 7 lists when personal data may be processed without consent: voluntary disclosure, State functions, legal duties, emergencies and employment.",
    text: [
      "(a) For the specified purpose for which the Data Principal voluntarily provided her personal data, where she has not indicated that she does not consent to its use.",
      "(b) For the State or its instrumentalities to provide or issue a prescribed subsidy, benefit, service, certificate, licence or permit, where she has earlier consented to such processing by the State, or the data is in a notified State database, register or document — following government policy or law.",
      "(c) For the State or its instrumentalities to perform a function under law, or in the interest of the sovereignty and integrity of India or the security of the State.",
      "(d) To fulfil a legal obligation to disclose information to the State or its instrumentalities, subject to disclosure rules in other laws.",
      "(e) To comply with a judgment, decree or order under Indian law, or a foreign judgment or order relating to contractual or civil claims.",
      "(f) To respond to a medical emergency involving a threat to the life or immediate threat to the health of the Data Principal or any other individual.",
      "(g) To provide medical treatment or health services during an epidemic, outbreak of disease or other threat to public health.",
      "(h) To ensure safety of, or provide assistance or services to, any individual during a disaster (as defined in the Disaster Management Act, 2005) or breakdown of public order.",
      "(i) For the purposes of employment, or to safeguard the employer from loss or liability, such as preventing corporate espionage, keeping trade secrets, intellectual property or classified information confidential, or providing a service or benefit sought by an employee.",
    ],
    meaning: `
<p>Section 7 is the closed list of situations where consent is not needed. Businesses rely mostly on two clauses.</p>
<p><strong>Clause (a) — voluntary provision.</strong> If a person gives data for a specific purpose and does not object, it can be used for that purpose. The Act's own illustration: a buyer who gives her phone number to a pharmacy to receive a payment receipt can be sent the receipt. The clause does not stretch to new purposes such as marketing.</p>
<p><strong>Clause (i) — employment.</strong> Employers can process employee data for employment and to protect themselves from loss or liability — payroll, attendance, security monitoring, protecting trade secrets, and benefits an employee asks for. It does not cover every use: processing unrelated to employment still needs consent.</p>
<p>Clauses (b) to (h) mostly serve the State, courts and emergencies. For clause (b), Rule 5 and the Second Schedule set standards the State must follow.</p>
<p>Processing under section 7 is still subject to the Data Fiduciary's general duties in section 8, such as security, accuracy and erasure. Data processed under clause (a) also attracts the rights to access, correction and erasure (sections 11 and 12).</p>
<h3>All nine legitimate uses at a glance</h3>
${table(
  ["Clause", "When it applies", "Typical example", "Who relies on it"],
  [
    ["7(a)", "Data given voluntarily for a specified purpose, and the person has not objected", "A phone number given to get a payment receipt is used to send that receipt", "Any business"],
    ["7(b)", "A State subsidy, benefit, service, certificate, licence or permit, where the person consented to it earlier or the data is in a notified State database", "A department uses a ration-card database to deliver a scheme benefit", "Government and its instrumentalities"],
    ["7(c)", "A State function under law, or sovereignty, integrity or security of the State", "A regulator processes data to carry out its statutory functions", "Government and its instrumentalities"],
    ["7(d)", "A legal duty to disclose information to the State", "A bank shares information it is required by law to report", "Any business with a disclosure duty"],
    ["7(e)", "Complying with a judgment, decree or order", "A company produces records under a court order", "Any business"],
    ["7(f)", "A medical emergency threatening someone's life or immediate health", "A hotel shares a guest's details with an ambulance service", "Any business"],
    ["7(g)", "Treatment or health services during an epidemic or other threat to public health", "A hospital processes patient data during an outbreak", "Health providers"],
    ["7(h)", "Safety, help or services during a disaster or breakdown of public order", "A company locates staff during a flood", "Any business"],
    ["7(i)", "Employment, or protecting the employer from loss or liability", "Payroll, attendance, protecting trade secrets, benefits an employee asks for", "Every employer"],
  ],
  "Section 7 legitimate uses (plain-English summary)"
)}
<h3>Section 7 or consent? A quick test</h3>
<ol>
<li>Write down the exact purpose of the processing.</li>
<li>Check whether it fits one of the nine clauses above, read narrowly. If it does not fit clearly, it needs consent under section 6.</li>
<li>For clause (a), confirm the person gave the data for that very purpose and has not said she does not want it used.</li>
<li>Record the clause you rely on in your data inventory, so you can show it later.</li>
<li>Apply the section 8 duties anyway: security safeguards, accuracy, erasure when the purpose is served, and breach reporting.</li>
</ol>
${callout("warn", "Common mistakes", "<ul><li><strong>Assuming a \"legitimate interests\" ground exists.</strong> It does not; the list in section 7 is closed.</li><li><strong>Using clause (a) for new purposes.</strong> A number given for delivery updates cannot be used for marketing without consent.</li><li><strong>Treating clause (i) as covering everything about employees.</strong> Uses that have nothing to do with employment still need consent.</li><li><strong>Forgetting the section 8 duties.</strong> Section 7 removes the need for consent, not the duty to protect and erase data.</li></ul>")}
<p>Section 7 comes into force on 13 May 2027, together with the other duties of Data Fiduciaries.</p>`,
    rules: [5],
    related: [4, 6, 8, 11, 12],
    penalty: "Processing outside section 4 and 7 can attract up to ₹50 crore (Schedule, item 7).",
    gdpr: "Article 6(1)(b)–(f). There is no general legitimate-interests basis; the list in section 7 is closed.",
    links: [
      { href: "/lawful-processing", label: "Consent and lawful processing" },
      { href: "/insight/sector-specific-data-protection", label: "Sector rules: employment, fintech, health" },
      { href: "/insight/employee-data-dpdp-act", label: "Employee data under the DPDP Act" },
      { href: "/dpdpa-act/section-6", label: "Section 6: consent" },
      { href: "/dpdp-rules/rule-5", label: "Rule 5: State processing under section 7(b)" },
    ],
    faqs: [
      { q: "What is Section 7 of the DPDP Act?", a: "Section 7 of the Digital Personal Data Protection Act, 2023 lists the 'certain legitimate uses' for which personal data may be processed without consent. There are nine: (a) data the person voluntarily provided for a specified purpose, (b) State subsidies, benefits, services, certificates, licences and permits, (c) State functions under law and the security of the State, (d) legal duties to disclose information to the State, (e) compliance with court judgments and orders, (f) medical emergencies, (g) health services during an epidemic or other threat to public health, (h) safety and help during a disaster or breakdown of public order, and (i) employment purposes." },
      { q: "Can employers process employee data without consent under the DPDP Act?", a: "Yes, for purposes of employment or to protect the employer from loss or liability, such as preventing corporate espionage or protecting trade secrets, and for benefits the employee asks for (section 7(i)). Unrelated uses still need consent." },
      { q: "What is the 'voluntarily provided' legitimate use?", a: "Under section 7(a), if a person voluntarily gives personal data for a specified purpose and has not objected, the Data Fiduciary may use it for that purpose — for example sending a receipt to the phone number given for it." },
      { q: "Can personal data be used in a medical emergency without consent?", a: "Yes. Section 7(f) allows processing to respond to a medical emergency involving a threat to life or immediate health of the person or anyone else." },
      { q: "Is there a legitimate interests ground in the DPDP Act?", a: "No. Unlike Article 6(1)(f) of the GDPR, the DPDP Act has no general legitimate-interests basis. Processing without consent is allowed only in the situations listed in section 7." },
      { q: "Do we need to give a notice when we rely on section 7?", a: "The section 5 notice is tied to a request for consent, so it is not required for processing under section 7. Telling people what you do with their data is still good practice and helps when they ask for access or erasure." },
      { q: "Can a business use section 7 for marketing?", a: "No. Marketing is not one of the legitimate uses. Data given for one purpose under section 7(a), such as a receipt or delivery, cannot be used for marketing without consent." },
      { q: "Can a person stop processing under section 7(a)?", a: "Yes. Clause (a) applies only while the person has not indicated that she does not consent to the use. Once she objects, that use must stop unless another ground applies." },
      { q: "When does section 7 come into force?", a: "On 13 May 2027, eighteen months after the DPDP Rules were notified on 13 November 2025." },
    ],
  },
  {
    n: 8,
    chapter: 2,
    heading: "General obligations of Data Fiduciary",
    phase: "may2027",
    summary:
      "Section 8 sets the core duties of every Data Fiduciary: accountability, security, breach notice, accuracy, erasure, a contact person and grievances.",
    text: [
      "(1) The Data Fiduciary is responsible for complying with the Act for any processing by it or on its behalf by a Data Processor, regardless of any agreement to the contrary or any failure of the Data Principal to perform her duties.",
      "(2) It may engage a Data Processor to process personal data for offering goods or services only under a valid contract.",
      "(3) Where personal data is likely to be used to make a decision affecting the Data Principal, or disclosed to another Data Fiduciary, it must ensure the data is complete, accurate and consistent.",
      "(4) It must implement appropriate technical and organisational measures to ensure effective observance of the Act and rules.",
      "(5) It must protect personal data in its possession or control, including processing by its Data Processors, by taking reasonable security safeguards to prevent a personal data breach.",
      "(6) In the event of a personal data breach, it must intimate the Board and each affected Data Principal, in the prescribed form and manner.",
      "(7) Unless retention is required by law, it must (a) erase personal data when the Data Principal withdraws consent or as soon as it is reasonable to assume the specified purpose is no longer being served, whichever is earlier, and (b) make its Data Processor erase any data made available to it.",
      "(8) The specified purpose is deemed no longer served if the Data Principal does not approach the Data Fiduciary for that purpose or exercise her rights for a prescribed period; periods may differ by class of Data Fiduciary and purpose.",
      "(9) It must publish, as prescribed, the business contact information of a Data Protection Officer (if applicable) or of a person able to answer the Data Principal's questions about processing.",
      "(10) It must establish an effective mechanism to redress grievances of Data Principals.",
      "(11) A Data Principal is treated as not having approached the Data Fiduciary during any period in which she has not initiated contact, in person or by electronic or physical communication.",
    ],
    meaning: `
<p>Section 8 is the heart of the Act for businesses. It applies to every processing ground — consent and legitimate uses alike.</p>
${table(
  ["Duty", "Sub-section", "How the Rules fill it in"],
  [
    ["Stay accountable for processors", "8(1), 8(2)", "Rule 6(1)(f): processor contracts must require security safeguards"],
    ["Keep decision data accurate", "8(3)", "—"],
    ["Run a compliance programme", "8(4)", "—"],
    ["Reasonable security safeguards", "8(5)", "Rule 6: encryption or masking, access control, logs and monitoring, backups, 1-year log retention, contracts"],
    ["Report every breach", "8(6)", "Rule 7: tell each affected person without delay; Board without delay and a full report within 72 hours"],
    ["Erase when purpose ends", "8(7), 8(8), 8(11)", "Rule 8 and Third Schedule: 3-year inactivity for large e-commerce, gaming and social media platforms, with 48 hours' warning; 1-year minimum log retention"],
    ["Publish a contact person", "8(9)", "Rule 9: on the website or app and in every reply to a rights request"],
    ["Grievance redressal", "8(10)", "Rule 14(3): respond within a reasonable period not exceeding 90 days"],
  ],
  "Section 8 duties and the matching Rules"
)}
<p>Two features stand out. First, <strong>every</strong> personal data breach must be reported — there is no "risk to individuals" threshold as under the GDPR. Second, accountability cannot be contracted away: if a vendor causes a breach, the Data Fiduciary answers to the Board.</p>
${callout("warn", "Highest penalties in the Act", "<p>Failing to take reasonable security safeguards (8(5)) can cost up to ₹250 crore, and failing to report a breach (8(6)) up to ₹200 crore.</p>")}`,
    rules: [6, 7, 8, 9, 14],
    related: [6, 10, 13, 33],
    penalty: "8(5): up to ₹250 crore; 8(6): up to ₹200 crore; other sub-sections: up to ₹50 crore.",
    gdpr: "Articles 5(1)(d)–(f) and 5(2), 24, 28, 32, 33–34. Unlike Article 33, every breach is reportable.",
    links: [
      { href: "/obligations", label: "Data Fiduciary obligations explained" },
      { href: "/insight/data-breach-response-dpdp", label: "Breach response under the DPDP Act" },
      { href: "/resources/case-studies/data-breach-healthcare", label: "Case study: a vendor breach in healthcare" },
    ],
    faqs: [
      { q: "What are the obligations of a Data Fiduciary under section 8?", a: "Accountability for its processors, valid processor contracts, accurate data for decisions, a compliance programme, reasonable security safeguards, breach notice to the Board and affected people, erasure when the purpose ends, a published contact person and a grievance mechanism." },
      { q: "Does every data breach have to be reported under the DPDP Act?", a: "Yes. Section 8(6) requires intimation of every personal data breach to the Board and each affected Data Principal. Rule 7 adds a detailed report to the Board within 72 hours." },
      { q: "Is a company liable for a breach by its vendor?", a: "Yes. Under section 8(1) the Data Fiduciary is responsible for processing by its Data Processors, and under section 8(5) its security duty covers data they handle." },
    ],
  },
  {
    n: 9,
    chapter: 2,
    heading: "Processing of personal data of children",
    phase: "may2027",
    summary:
      "Section 9 requires verifiable parental consent for children's data (under 18) and bans tracking, behavioural monitoring and targeted ads aimed at children.",
    text: [
      "(1) Before processing a child's personal data, the Data Fiduciary must obtain verifiable consent of the parent, and for a person with disability who has a lawful guardian, of that guardian, in the prescribed manner.",
      "(2) It must not process personal data in a way likely to cause any detrimental effect on the well-being of a child.",
      "(3) It must not undertake tracking or behavioural monitoring of children, or targeted advertising directed at children.",
      "(4) Sub-sections (1) and (3) do not apply to prescribed classes of Data Fiduciaries or purposes, subject to prescribed conditions.",
      "(5) The Central Government may notify an age above which a Data Fiduciary is exempt from sub-sections (1) and (3), if it is satisfied that the Data Fiduciary processes children's data in a verifiably safe manner.",
    ],
    meaning: `
<p>Section 9 is one of the toughest children's-data rules anywhere, because "child" means anyone under 18 (section 2(f)).</p>
<p class="lg-source-note">The DPDP (Removal of Difficulties) Order, 2026 (S.O. 5458(E), 5 October 2026) inserted the word "of" in sub-section (1), so it now refers to personal data "of a child or of a person with disability", making clear that verifiable consent applies to each group separately.</p>
<p><strong>Verifiable parental consent.</strong> Rule 10 explains how: the Data Fiduciary must check that the person consenting is an identifiable adult, using identity and age details it already holds, or details or a virtual token from an authorised entity such as a DigiLocker service provider. Rule 11 sets a parallel process for lawful guardians of persons with disability.</p>
<p><strong>Absolute bans.</strong> Tracking, behavioural monitoring and targeted advertising directed at children are prohibited, and so is any processing likely to harm a child's well-being.</p>
<p><strong>Exemptions.</strong> Rule 12 and the Fourth Schedule switch off sub-sections (1) and (3) in defined cases:</p>
${table(
  ["Exempt class or purpose", "Limit"],
  [
    ["Clinical and mental health establishments, healthcare and allied professionals", "Only to provide or support health services to protect the child's health"],
    ["Educational institutions", "Only tracking and behavioural monitoring for educational activities or the child's safety"],
    ["Crèches and child day-care centres", "Only tracking and monitoring for the child's safety"],
    ["Transport providers engaged by schools or crèches", "Only location tracking for safety during travel"],
    ["Purposes such as real-time location for safety, an email-only account, blocking harmful content, or confirming a user is not a child", "Only for that purpose"],
  ],
  "Fourth Schedule to the DPDP Rules (summary)"
)}`,
    rules: [10, 11, 12],
    related: [2, 6, 33],
    penalty: "Up to ₹200 crore (Schedule, item 3).",
    gdpr: "Article 8 (child's consent for information society services), where the age limit is 13 to 16.",
    links: [
      { href: "/dpdp-rules/rule-10", label: "Rule 10: verifiable consent for children" },
      { href: "/insight/sector-specific-data-protection", label: "Sector-specific data protection, including EdTech" },
    ],
    faqs: [
      { q: "What is the age of a child under the DPDP Act?", a: "Below 18 years (section 2(f)). Processing personal data of anyone under 18 needs verifiable consent of a parent or lawful guardian, unless an exemption in the Fourth Schedule to the Rules applies." },
      { q: "Can apps show targeted ads to children in India?", a: "No. Section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at children, subject only to the exemptions notified in the Rules." },
      { q: "What is the penalty for breaching children's data rules?", a: "Up to ₹200 crore under item 3 of the Schedule to the Act." },
    ],
  },
  {
    n: 10,
    chapter: 2,
    heading: "Additional obligations of Significant Data Fiduciary",
    phase: "may2027",
    summary:
      "Section 10 lets the Government notify Significant Data Fiduciaries, which must appoint an India-based DPO and an auditor and carry out DPIAs.",
    text: [
      "(1) The Central Government may notify any Data Fiduciary or class of Data Fiduciaries as a Significant Data Fiduciary, on an assessment of relevant factors including (a) the volume and sensitivity of personal data processed, (b) risk to the rights of Data Principals, (c) potential impact on the sovereignty and integrity of India, (d) risk to electoral democracy, (e) security of the State, and (f) public order.",
      "(2)(a) A Significant Data Fiduciary must appoint a Data Protection Officer who represents it under the Act, is based in India, is responsible to its Board of Directors or similar governing body, and is the point of contact for grievance redressal.",
      "(2)(b) It must appoint an independent data auditor to carry out a data audit evaluating its compliance.",
      "(2)(c) It must undertake (i) periodic Data Protection Impact Assessments — describing the rights of Data Principals and the purpose of processing, and assessing and managing the risk — (ii) periodic data audits, and (iii) other prescribed measures.",
    ],
    meaning: `
<p>Not every company is a Significant Data Fiduciary (SDF). The status arises only when the Central Government notifies a company or a class of companies. We found no such notification published as of December 2026; check the e-Gazette for the latest position.</p>
<p>Once notified, an SDF has four extra duties on top of section 8, filled in by Rule 13:</p>
${table(
  ["Duty", "Section 10", "Rule 13"],
  [
    ["Data Protection Officer", "Based in India, reports to the Board of Directors, handles grievances", "—"],
    ["Independent data auditor", "Evaluates compliance", "Auditor reports significant observations to the Data Protection Board"],
    ["DPIA and audit", "Periodic", "Once every 12 months from notification"],
    ["Algorithmic due diligence", "\"Other measures\"", "Verify that technical measures, including algorithmic software, are not likely to risk Data Principals' rights"],
    ["Data localisation for specified data", "\"Other measures\"", "Personal data specified on a government committee's recommendation, with its traffic data, must not leave India"],
  ],
  "What a Significant Data Fiduciary must do"
)}
<p class="lg-source-note">The DPDP (Removal of Difficulties) Order, 2026 (S.O. 5458(E), 5 October 2026) replaced "audit" with "data audit" in section 10(2)(c)(ii), aligning it with the independent data auditor in section 10(2)(b).</p>
<p>Large platforms, banks, telecom operators, health networks and companies handling large volumes of sensitive data should plan as if they may be notified: the factors in section 10(1) point to them, and the Seventh Schedule to the Rules lets the Government call for information to assess SDF status.</p>`,
    rules: [13, 23],
    related: [2, 8, 33],
    penalty: "Up to ₹150 crore (Schedule, item 4).",
    gdpr: "Article 35 (DPIA) and Articles 37–39 (DPO). Under the GDPR these duties turn on the type of processing, not government notification.",
    links: [
      { href: "/insight/significant-data-fiduciary-readiness", label: "SDF readiness programme" },
      { href: "/resources/guides/dpia-guide", label: "DPIA guide" },
      { href: "/resources/guides/dpo-handbook", label: "DPO handbook" },
    ],
    faqs: [
      { q: "Who is a Significant Data Fiduciary?", a: "A Data Fiduciary or class of Data Fiduciaries notified by the Central Government under section 10, based on factors such as the volume and sensitivity of data, risk to people's rights, sovereignty, electoral democracy, State security and public order." },
      { q: "Is a DPO mandatory under the DPDP Act?", a: "Only for Significant Data Fiduciaries (section 10(2)(a)). Other Data Fiduciaries must publish the contact details of a person who can answer questions about processing (section 8(9) and Rule 9)." },
      { q: "How often must a Significant Data Fiduciary do a DPIA?", a: "Once every 12 months from the date of notification, together with an audit (Rule 13(1))." },
    ],
  },
];
