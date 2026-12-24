// data/insight-content/ropa-under-dpdp-act.ts
// Long-form guide: record of processing activities (ROPA) under India's DPDP Act.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { ROPA_PART_2 } from "./ropa-under-dpdp-act-part2";
import { ROPA_PART_3 } from "./ropa-under-dpdp-act-part3";
import { ROPA_PART_4 } from "./ropa-under-dpdp-act-part4";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 CERT-In directions · 5 record-retention analysis · 6 RBI Digital Lending Directions
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.certIn, SRC.recordRetention, SRC.rbiDigitalLending];

const faqs = [
  {
    q: "What is the full form of ROPA in the DPDP context?",
    a: "ROPA stands for Record of Processing Activities. The term comes from Article 30 of the GDPR. Indian privacy teams use it for the register of processing activities they keep to meet DPDP Act duties, also called a data inventory, processing register or data map.",
  },
  {
    q: "What is ROPA in DPDP compliance?",
    a: "It is a register that lists each processing activity: its purpose, the personal data and Data Principals involved, the lawful ground (consent or a section 7 legitimate use), systems, Data Processors and recipients, retention period and security controls. The DPDP Act does not use the term, but the register is how a Data Fiduciary proves consent (section 6(10)), answers access requests (section 11) and erases data on time (section 8(7)).",
  },
  {
    q: "Is a ROPA mandatory under the DPDP Act?",
    a: "No provision of the DPDP Act or the DPDP Rules, 2025 uses the term \"record of processing activities\" or requires one by name, unlike Article 30 of the GDPR. In practice, a Data Fiduciary needs an equivalent inventory to prove consent (section 6(10)), answer access requests (section 11), apply erasure periods (section 8(7) and Rule 8) and show its technical and organisational measures (section 8(4)).",
  },
  {
    q: "What should a DPDP data inventory contain?",
    a: "For each processing activity: the purpose, the personal data items, the Data Principals concerned, the lawful ground (consent or a section 7 use), the notice version, systems, Data Processors and recipients, countries, retention period and trigger, security controls, and the owner.",
  },
  {
    q: "Can we reuse our GDPR Article 30 record for India?",
    a: "Yes, as a starting point. Add DPDP-specific fields — the section 4 ground (there is no legitimate-interests basis), the notice and its language, children's data and verifiable consent, Rule 8 erasure periods and the one-year log retention in Rules 6 and 8(3).",
  },
  {
    q: "How often should the inventory be updated?",
    a: "Whenever a new product, vendor or purpose is introduced, and in a full review at least once a year. A Significant Data Fiduciary should align the review with its annual DPIA and audit under Rule 13.",
  },
  {
    q: "Should a Data Processor keep its own ROPA?",
    a: "The DPDP Act places its duties on Data Fiduciaries, so a processor has no statutory ROPA duty in India. But customers will ask processors to support their records, rights requests and breach reporting, and processors serving EU clients must keep a processor record under GDPR Article 30(2). A short processor register — clients, categories of processing, sub-processors, locations and security measures — answers both.",
  },
  {
    q: "Does the ROPA have to list every individual?",
    a: "No. A ROPA describes processing activities and categories of data and people, not individual records. Finding one person's data for an access request is done in the systems the ROPA points to.",
  },
  {
    q: "Who should own the ROPA?",
    a: "A central privacy owner — the DPO in a Significant Data Fiduciary, otherwise the person named under Rule 9 — maintains the register, while each business owner is accountable for the accuracy of their own rows.",
  },
  {
    q: "Is employee data part of the ROPA?",
    a: "Yes. Payroll, attendance, recruitment, background checks and monitoring are processing activities. They usually rely on section 7(i) rather than consent, which should be recorded as the ground.",
  },
  {
    q: "Can the ROPA help during a data breach?",
    a: "Yes — it is one of the fastest ways to scope a breach. From the affected system, the ROPA shows which activities, data items and Data Principals are involved, which processors hold copies, and whose contact details are needed for Rule 7 notices.",
  },
  {
    q: "Does the ROPA have to be in a particular format?",
    a: "No format is prescribed in India. A spreadsheet, a database or privacy software all work, as long as the record is complete, current, owned and can be produced quickly. Keep a change log so you can show how the record evolved.",
  },
  {
    q: "Do we have to file the ROPA with the Data Protection Board?",
    a: "No. There is no filing requirement. But in an inquiry the Board has civil-court powers under section 28(7) to require documents and inspect records, so the ROPA should be ready to produce as evidence of your compliance measures under section 8(4).",
  },
  {
    q: "Do paper records belong in the ROPA?",
    a: "The DPDP Act covers personal data collected in digital form, or collected on paper and later digitised (section 3(a)). Purely paper records are outside it, but it is still sensible to list them, because most paper forms are scanned or keyed into a system at some point, and other laws may apply to them.",
  },
  {
    q: "What retention periods should Indian companies record?",
    a: "Common legal minimums include eight financial years for books of account under section 128(5) of the Companies Act, 2013, six years from the end of the relevant assessment year under Rule 6F of the Income-tax Rules, 1962 (check the equivalent provision under the Income-tax Act, 2025), and 72 months from the due date of the annual return under the CGST Act. Sector rules add more. Record the legal source next to each period.",
  },
];

const PART_1 = `
<p class="lg-lead">"ROPA" — a record of processing activities — is a GDPR term that Indian privacy teams search for constantly. The Digital Personal Data Protection Act, 2023 does not use it. Yet almost every duty in the Act is hard to meet, and harder to prove, without one. This guide explains what Indian law actually requires, why a processing inventory is the practical answer, exactly which fields it should contain, how to fill it for four very different organisations, and how to keep it alive once it exists.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the short answer · seven duties that depend on a ROPA · field-by-field anatomy · lawful-ground decision table · retention schedules under Indian law · a completed row · worked examples (e-commerce, hospital, lender, EdTech, SaaS, HR) · GDPR Article 30 comparison · data-flow maps · maturity model · audit tests · processor registers · data discovery · governance · using the ROPA in breaches, rights requests and DPIAs · tools · mistakes · a 90-day plan · FAQs</nav>

<h2 id="short-answer">The short answer</h2>
<p>Neither the DPDP Act nor the DPDP Rules, 2025 contain a provision titled "records of processing" or a duty to keep one in a set format.${cite(1, 2)} That is different from Article 30 of the GDPR, which lists the content of a ROPA and requires both controllers and processors to keep it in writing and make it available to the supervisory authority on request.${cite(3)}</p>
<p>But the DPDP Act does three things that make an inventory unavoidable in practice:</p>
<ol>
  <li>it puts the <strong>burden of proof</strong> on the Data Fiduciary — for consent (section 6(10)) and, in any inquiry, for the reasonableness of its safeguards;</li>
  <li>it gives individuals a right to a <strong>summary of the processing</strong> and a list of <strong>every recipient</strong> (section 11);</li>
  <li>it imposes <strong>time-bound duties</strong> — erasure when the purpose ends (section 8(7)), one-year log retention (Rules 6 and 8(3)), and breach intimation without delay and within 72 hours (Rule 7) — that cannot be met without knowing where data sits and why.</li>
</ol>
<p>A ROPA — call it a data inventory, processing register or data map — is the document that lets you do all of this from one place. The rest of this guide shows how to build one that is specific to Indian law rather than a copy of a European template.</p>

<h2 id="why-needed">Why you still need one: seven duties that depend on it</h2>
${table(
  ["Duty", "Where", "What the inventory gives you"],
  [
    ["Prove notice and consent", "Section 6(10)", "Which notice version and consent record supports each purpose"],
    ["Give a summary of processing on request", "Section 11(1)(a)–(b)", "The data held about a person, the processing activities, and every Data Fiduciary and Processor it was shared with"],
    ["Erase when the purpose ends", "Section 8(7), Rule 8", "Retention period and trigger per purpose; Third Schedule periods for large platforms"],
    ["Keep logs for one year", "Rules 6(1)(e) and 8(3)", "Which systems produce processing logs and where they are stored"],
    ["Run reasonable security safeguards", "Section 8(5), Rule 6", "Which systems hold which data, and the controls on each"],
    ["Manage processors under contract", "Section 8(1)–(2)", "A list of every Data Processor and its contract"],
    ["Show effective compliance measures", "Section 8(4)", "Evidence of a structured compliance programme"],
  ],
  "DPDP duties that depend on a processing inventory"
)}

<h3 id="duty-consent">1. Proving consent — section 6(10)</h3>
<p>Where consent is the basis of processing and it is questioned in any proceeding, the Data Fiduciary must prove that it gave a notice and obtained consent in accordance with the Act and the Rules.${cite(1)} Proof has two halves. The consent log shows that a particular person clicked a particular button at a particular time. The ROPA shows <em>what that consent covered</em>: which purpose, which data items, which notice version and which downstream recipients. Without the second half, a consent record proves only that someone agreed to something.</p>
<p>In practice, link each consent-based row of the ROPA to a notice ID. When the notice changes, the ROPA row records the new version and the date it went live, so you can always reconstruct what a person was told on the day they agreed.</p>

<h3 id="duty-access">2. Answering access requests — section 11</h3>
<p>Section 11(1) gives a Data Principal who gave consent (including under section 7(a)) the right to obtain a summary of her personal data and the processing activities, and the identities of all other Data Fiduciaries and Data Processors with whom it has been shared, with a description of what was shared.${cite(1)} The word "all" is the problem for most organisations. Marketing tools, analytics SDKs, payment gateways, courier partners, support desks, cloud hosts — each is a recipient. The ROPA's "processors" and "other Data Fiduciaries" columns are the source for that list.</p>
${callout("key", "The access right is the strongest reason", "<p>Without an up-to-date map of recipients, a company cannot give a complete answer to a section 11 request — and an incomplete answer is itself a failure that can lead to a grievance and then a complaint to the Board.</p>")}

<h3 id="duty-erasure">3. Erasing on time — section 8(7) and Rule 8</h3>
<p>Unless the law requires retention, a Data Fiduciary must erase personal data when consent is withdrawn or as soon as it is reasonable to assume the specified purpose is no longer served, whichever is earlier, and must make its processors erase it too.${cite(1)} Rule 8 and the Third Schedule turn this into hard deadlines for large e-commerce, online gaming and social media platforms — three years of inactivity, with 48 hours' warning — and Rule 8(3) adds a minimum one-year retention of personal data, traffic data and logs for the purposes in the Seventh Schedule.${cite(2)} The ROPA is where each purpose's retention period, legal basis for retention and erasure trigger are written down.</p>

<h3 id="duty-logs">4. Keeping logs for a year — Rules 6(1)(e) and 8(3)</h3>
<p>Rule 6 requires logs, monitoring and review to detect unauthorised access, and retention of those logs and personal data for one year for detection, investigation, remediation and continuity, unless another law requires otherwise. Rule 8(3) separately requires one-year retention of processing logs for the Seventh Schedule purposes.${cite(2)} CERT-In's 2022 directions add a 180-day retention requirement for ICT system logs.${cite(4)} Recording, against each system in the ROPA, whether it produces processing logs and where they are kept is the simplest way to show compliance.</p>

<h3 id="duty-security">5. Securing what you hold — section 8(5) and Rule 6</h3>
<p>The highest penalty in the Act — up to ₹250 crore — is for failing to take reasonable security safeguards to prevent a personal data breach.${cite(1)} "Reasonable" depends on what the data is and where it sits. A ROPA that records data sensitivity, systems and the key controls on each makes the security programme risk-based and defensible, rather than a generic list of policies.</p>

<h3 id="duty-processors">6. Controlling processors — sections 8(1) and 8(2)</h3>
<p>The Data Fiduciary stays responsible for processing done on its behalf by a Data Processor, and may engage one only under a valid contract.${cite(1)} Rule 6(1)(f) requires that contract to include reasonable security safeguards.${cite(2)} The ROPA's processor column, cross-referenced to a contract register, is how you show that every processor is under contract.</p>

<h3 id="duty-measures">7. Showing an effective programme — section 8(4)</h3>
<p>Section 8(4) requires appropriate technical and organisational measures to ensure effective observance of the Act and Rules. In a Board inquiry, the first request is likely to be for evidence of those measures. A current, owned and reviewed ROPA is among the most persuasive pieces of evidence an organisation can produce, because it shows that compliance is built on knowledge of the organisation's own processing.</p>
`;

const PART_1_FIELDS = `
<h2 id="fields">Field-by-field anatomy of an Indian ROPA</h2>
<p>Keep one row per <strong>processing activity</strong> — for example "order fulfilment", "marketing emails", "payroll" — not one row per system. The law is organised around purposes: consent is given for a specified purpose, legitimate uses are defined by purpose, and erasure is triggered when the purpose ends. Systems become columns.</p>
${table(
  ["Field", "Why it matters under Indian law"],
  [
    ["Activity name and business owner", "Accountability under section 8(1)"],
    ["Specified purpose", "Consent and section 7(a) are tied to the purpose in the notice (section 2(za))"],
    ["Categories of Data Principals", "Customers, employees, candidates, children, persons with disability"],
    ["Personal data items", "Rule 3(b) requires an itemised description in the notice"],
    ["Lawful ground", "Consent (section 6) or the specific clause of section 7 — there is no legitimate-interests basis"],
    ["Notice version and languages", "Section 5 and Rule 3; English or Eighth Schedule languages"],
    ["Children's data? Verifiable consent method", "Section 9 and Rules 10–12"],
    ["Source of the data", "Directly from the person, a partner, or a public source (section 3(c)(ii))"],
    ["Systems and storage locations", "Security safeguards under Rule 6"],
    ["Data Processors (with contract reference)", "Section 8(2) and Rule 6(1)(f)"],
    ["Other Data Fiduciaries data is shared with", "Section 11(1)(b)"],
    ["Countries where data is processed", "Section 16 restrictions, Rule 15, sector rules"],
    ["Retention period and erasure trigger", "Section 8(7)–(8), Rule 8, plus laws that require retention"],
    ["Log retention", "One year under Rules 6(1)(e) and 8(3)"],
    ["Key security controls", "Encryption, access control, monitoring and backups (Rule 6)"],
    ["Date last reviewed", "Shows the record is maintained"],
  ],
  "Recommended ROPA fields for the DPDP Act"
)}
<p>Each field deserves a short explanation, because the way it is filled decides whether the ROPA is useful.</p>

<h3>Activity name and business owner</h3>
<p>Use names the business recognises ("Abandoned-cart reminders", not "Process 14"). The owner is a person in the business who decides how the activity runs — the head of growth for marketing, the HR head for payroll — not the privacy team. Ownership is what makes updates happen.</p>

<h3>Specified purpose</h3>
<p>Write the purpose the way it appears, or should appear, in the notice: "to deliver orders you place and keep you informed about delivery", not "operations". Vague purposes fail twice — they cannot support specific consent under section 6(1), and they make it impossible to tell when the purpose has ended.</p>

<h3>Categories of Data Principals</h3>
<p>Distinguish customers, prospects, website visitors, employees, candidates, contractors, vendor contacts, patients, students and so on. Flag any group that may include <strong>children (under 18)</strong> or <strong>persons with disability who have a lawful guardian</strong>, because section 9 and Rules 10 and 11 then apply.</p>

<h3>Personal data items</h3>
<p>List items, not categories: "name, mobile number, delivery address, order items, payment status (not card number)". Itemisation is required in the notice by Rule 3(b), so the ROPA and the notice should match line for line. Note items that are especially sensitive in practice — health information, financial account details, government identifiers, precise location, biometric data — even though the Act has no separate sensitive category, because they raise security expectations and penalty risk.</p>

<h3>Lawful ground</h3>
<p>Record either "consent" with the notice reference, or the precise clause of section 7 — for example "7(a) voluntarily provided for this purpose", "7(i) employment", "7(d) legal disclosure obligation". Never record "legitimate interest" or "contract": neither is a ground under the DPDP Act. A decision table for choosing the ground follows below.</p>

<h3>Notice version and languages</h3>
<p>Record the notice ID, version, date and the languages in which it is available. Section 5(3) lets the Data Principal choose English or any Eighth Schedule language, so a consumer business should know which languages each notice exists in.</p>

<h3>Children's data</h3>
<p>Mark "yes", "possible" or "no", and for "yes" or "possible" record the age-assurance step and the verifiable consent method used under Rule 10, or the Fourth Schedule exemption relied on under Rule 12.</p>

<h3>Source</h3>
<p>Directly from the person, generated by your systems (logs, scores), obtained from a partner, or taken from a public source. Data made public by the person herself is outside the Act under section 3(c)(ii), but data published by others is not — so the source matters.</p>

<h3>Systems and storage locations</h3>
<p>Name the applications and databases, including shadow systems such as shared drives and spreadsheets. Most breaches start in the system nobody listed.</p>

<h3>Data Processors and contract reference</h3>
<p>Every vendor that touches the data on your behalf, with a link to the contract and the date of the data processing terms. If there is no contract, write "none" — that is a finding, not a blank.</p>

<h3>Other Data Fiduciaries</h3>
<p>Recipients that decide their own purposes — insurers, lenders, logistics partners using data for their own operations, group companies — must be listed separately from processors, because section 11(1)(b) asks for both.</p>

<h3>Countries</h3>
<p>Where the data is stored and from where it is accessed, including remote support access. Transfers are allowed unless a country is restricted under section 16, but Rule 15 and sector rules (for example RBI directions) may still apply.</p>

<h3>Retention period and erasure trigger</h3>
<p>Write a period <em>and</em> a trigger: "8 financial years after the financial year of the invoice (Companies Act s.128(5))" or "24 months after last purchase, then delete". The section on Indian retention periods below gives common legal minimums.</p>

<h3>Log retention</h3>
<p>Whether the system produces processing logs, where they are kept and for how long — at least one year under the Rules.</p>

<h3>Key security controls</h3>
<p>Encryption at rest and in transit, access model, MFA, monitoring, backups — the Rule 6 items — in a few words, with a link to fuller security documentation.</p>

<h3>Date last reviewed</h3>
<p>A row not reviewed for more than a year should be treated as unreliable.</p>
`;

const body = PART_1 + PART_1_FIELDS + ROPA_PART_2 + ROPA_PART_4 + ROPA_PART_3;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const ropaDpdp: InsightUpdate = {
  excerpt:
    "Does the DPDP Act require a ROPA? Not by name — but proving consent, answering access requests and erasing on time depend on one. A complete guide: fields, worked examples, Indian retention periods, governance and a 90-day plan.",
  content,
  readTime: readTimeOf(content),
  updated: "24 Dec 2026",
  faqs,
  sources,
};

