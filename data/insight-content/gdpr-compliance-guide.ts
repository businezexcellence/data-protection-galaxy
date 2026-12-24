// data/insight-content/gdpr-compliance-guide.ts
// Long-form playbook: GDPR compliance for Indian businesses.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { GDPR_PART_2 } from "./gdpr-compliance-guide-part2";
import { GDPR_PART_3 } from "./gdpr-compliance-guide-part3";
import { GDPR_PART_4 } from "./gdpr-compliance-guide-part4";
import { GDPR_PART_5 } from "./gdpr-compliance-guide-part5";
import { GDPR_PART_6 } from "./gdpr-compliance-guide-part6";
import { GDPR_PART_7 } from "./gdpr-compliance-guide-part7";
import { GDPR_PART_8 } from "./gdpr-compliance-guide-part8";

// Sources: 1 GDPR · 2 EDPB territorial scope · 3 EU adequacy list · 4 EU SCCs · 5 DPC TikTok decision · 6 DPDP Act
// · 7 Planet49 · 8 EDPB DPIA guidelines · 9 WP243 DPO guidelines · 10 UK DPA 2018 · 11 EU AI Act · 12 Meta transfers · 13 Uber transfers
const sources = [
  SRC.gdpr,
  SRC.edpbScope,
  SRC.euAdequacy,
  SRC.euScc,
  SRC.dpcTikTok,
  SRC.dpdpAct,
  SRC.planet49,
  SRC.edpbDpia,
  SRC.edpbDpo,
  SRC.ukDpa,
  SRC.euAiAct,
  SRC.metaTransfers2023,
  SRC.uberTransfers2024,
];

const faqs = [
  {
    q: "Is remote access from India to EU personal data a transfer under the GDPR?",
    a: "Yes. When staff or systems in India can view or access personal data held in the EU, EU regulators treat it as a transfer to a third country, so it needs a Chapter V tool such as Standard Contractual Clauses and a transfer impact assessment — even if the data is never copied to India.",
  },
  {
    q: "How long does GDPR compliance take for an Indian company?",
    a: "A focused first phase — scope decision, data inventory, notices, contracts and breach process — usually takes about three months. A complete programme with DPIAs, rights handling, training and audits typically takes six to twelve months, depending on size and data volume.",
  },
  {
    q: "Do Indian companies need an EU representative?",
    a: "Yes, if they fall under the GDPR through Article 3(2) — offering goods or services to, or monitoring, people in the EU — and have no EU establishment, unless their processing is occasional, low-risk and does not involve large-scale special-category or criminal-offence data (Article 27).",
  },
  {
    q: "What happens if an Indian company ignores the GDPR?",
    a: "EU authorities can fine up to €20 million or 4% of worldwide annual turnover, order processing or data flows to stop, and individuals can claim compensation. In practice, EU clients also stop sharing data with suppliers that cannot show compliance.",
  },
  {
    q: "Does the GDPR apply to an Indian website that EU residents can visit?",
    a: "Not merely because it is accessible. Article 3(2) applies where a company targets people in the EU — for example with EU languages or currencies, delivery to the EU, or EU-focused marketing — or monitors their behaviour, such as through tracking and profiling.",
  },
  {
    q: "Does India have an EU adequacy decision?",
    a: "No. Transfers of personal data from the EU to India therefore need another Chapter V tool, usually the Standard Contractual Clauses with a transfer impact assessment, or Binding Corporate Rules within a group.",
  },
  {
    q: "Which SCC module should an Indian vendor sign?",
    a: "Usually Module 2 (controller to processor) when an EU client sends data to an Indian processor, and Module 3 (processor to processor) when an EU processor engages an Indian sub-processor. Module 1 covers controller-to-controller and Module 4 processor-to-controller transfers.",
  },
  {
    q: "What are the six lawful bases under the GDPR?",
    a: "Consent, contract, legal obligation, vital interests, public task and legitimate interests (Article 6(1)). Special-category data also needs an Article 9 condition.",
  },
  {
    q: "How fast must a GDPR breach be reported?",
    a: "Controllers must notify the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to people (Article 33). High-risk breaches must also be communicated to the affected individuals without undue delay (Article 34). Processors must notify controllers without undue delay.",
  },
  {
    q: "How long do we have to answer a GDPR access request?",
    a: "One month from receipt, extendable by two further months where necessary given the complexity and number of requests, with the person told of the extension within the first month (Article 12(3)).",
  },
  {
    q: "Do small Indian companies need records of processing under the GDPR?",
    a: "Article 30(5) exempts organisations with fewer than 250 employees, unless the processing is likely to result in a risk, is not occasional, or includes special-category or criminal-offence data. Most companies processing customer data regularly will not qualify for the exemption.",
  },
  {
    q: "What is the age of consent for children under the GDPR?",
    a: "For information society services offered directly to a child on the basis of consent, 16, which member states may lower to no less than 13 (Article 8). The DPDP Act treats everyone under 18 as a child.",
  },
  {
    q: "Does the GDPR's one-stop shop help Indian companies?",
    a: "Only those with a main establishment in the EU. A company without an EU establishment deals with supervisory authorities in each member state where it has users, through its EU representative.",
  },
  {
    q: "Does the UK GDPR differ from the EU GDPR?",
    a: "The UK GDPR and the Data Protection Act 2018 kept most EU rules after Brexit, with UK-specific changes since, including those made by the Data (Use and Access) Act 2025. UK transfers use the International Data Transfer Agreement or the UK Addendum to the EU SCCs, and a UK representative may be needed.",
  },
  {
    q: "Can an Indian company use the EU-US Data Privacy Framework?",
    a: "No. The Data Privacy Framework covers transfers from the EU to certified US organisations. Indian recipients rely on SCCs or other Chapter V tools.",
  },
  {
    q: "How does the EU AI Act interact with the GDPR for Indian companies?",
    a: "The AI Act regulates AI systems placed on the EU market or used in the EU, including by providers outside the EU, on a phased timeline. Where those systems process personal data, the GDPR applies as well, so DPIAs, lawful bases and transparency must cover AI use.",
  },
  {
    q: "Can Indian companies rely on legitimate interests for EU users?",
    a: "Yes, where the three-part test is met and documented: a legitimate interest, necessary processing and a balance that does not override people's rights. The same activity may need consent or a section 7 legitimate use for Indian users, since the DPDP Act has no legitimate interests ground.",
  },
  {
    q: "Is B2B email marketing to EU contacts allowed?",
    a: "Often under legitimate interests, but national laws implementing the ePrivacy rules differ, and some require consent even for business addresses. Check the target countries' rules, offer an opt-out in every message and honour objections immediately.",
  },
  {
    q: "Can we use consent as the lawful basis for EU employees' data?",
    a: "Rarely. Regulators consider consent in employment seldom freely given because of the imbalance of power. Contract and legal obligation are the usual bases, with legitimate interests for some monitoring and security, and Article 9 conditions for health data.",
  },
  {
    q: "What do EU clients usually ask Indian vendors in due diligence?",
    a: "Whether the vendor will sign their DPA and SCCs, who in India can access the data and how, where data is stored, sub-processors, how government requests are handled, support for transfer impact assessments, breach notice timing, help with data subject requests, certifications and deletion at contract end.",
  },
  {
    q: "What does data protection by design mean for Indian product teams?",
    a: "Article 25 requires privacy measures when designing processing and minimal processing by default. In practice: privacy reviews in design, minimal default settings, short default retention, pseudonymisation where possible and opt-in for non-essential features.",
  },
  {
    q: "Does Article 22 affect Indian fintech or HR tech selling in Europe?",
    a: "Yes, where solely automated decisions have legal or similarly significant effects, such as credit or hiring decisions. An exception must apply, with safeguards including human intervention and the right to contest, plus clear explanations and usually a DPIA.",
  },
  {
    q: "How are GDPR fines calculated?",
    a: "Authorities weigh the Article 83(2) factors — nature, gravity and duration, intent or negligence, mitigation, measures in place, previous infringements, cooperation, data categories and more — within the Article 83 maximums. The EDPB has issued guidelines to make calculation more consistent.",
  },
  {
    q: "Who notifies the regulator when an Indian processor has a breach of EU data?",
    a: "The EU client, as controller, notifies its supervisory authority within 72 hours where required. The Indian processor must notify the client without undue delay and within any contractual deadline, and support the investigation; CERT-In reporting may also apply in India.",
  },
  {
    q: "What records must an Indian processor keep under the GDPR?",
    a: "Article 30(2) requires the processor's and representative's details, the controllers it works for, the categories of processing for each, transfers to third countries with safeguards, and a description of security measures.",
  },
  {
    q: "Should an Indian group use Binding Corporate Rules?",
    a: "BCRs under Article 47 suit large groups with many intra-group transfers, but approval by a supervisory authority takes significant effort. Most companies use the Standard Contractual Clauses instead.",
  },
  {
    q: "Do Swiss clients need different terms?",
    a: "Switzerland's revised Federal Act on Data Protection, in force since 1 September 2023, has its own transfer rules, including recognition of the EU SCCs with Swiss adjustments. Check Swiss-specific terms alongside the GDPR.",
  },
  {
    q: "Can our SCCs be governed by Indian law?",
    a: "No. The SCCs are governed by the law of an EU member state with their own jurisdiction clauses. The commercial agreement can be governed by Indian law, but the data protection terms must remain consistent with the SCCs.",
  },
  {
    q: "How often should GDPR transfer impact assessments be reviewed?",
    a: "At least annually and whenever something material changes — a new country, a new sub-processor, a change in law or practice in the destination, or a government access request.",
  },
  {
    q: "Does the GDPR apply to an Indian company's EU job applicants?",
    a: "If the company targets candidates in the EU — for example, recruiting for EU-based roles — the GDPR applies to that processing. Give applicants a notice, keep data only as long as needed, and protect transfers to India.",
  },
  {
    q: "Is pseudonymised data still personal data under the GDPR?",
    a: "Yes, if it can be attributed to a person using additional information. Pseudonymisation reduces risk and is encouraged by Articles 25 and 32, but transfer and other GDPR rules still apply. Only truly anonymous data falls outside the GDPR.",
  },
  {
    q: "Do we need consent to send EU customers service emails?",
    a: "No. Service messages needed to perform the contract, such as order confirmations, rely on the contract basis. Marketing emails generally need consent or, for existing customers in some member states, a soft opt-in with an easy opt-out.",
  },
  {
    q: "Can EU authorities enforce fines against an Indian company?",
    a: "Authorities can act against companies subject to the GDPR, including through their EU representative and any EU assets or establishments. Even where direct enforcement is difficult, orders to stop processing and the commercial effect on EU clients are powerful.",
  },
  {
    q: "What is the role of the EDPB?",
    a: "The European Data Protection Board brings together EU supervisory authorities, issues guidelines — such as on territorial scope, DPIAs and fine calculation — and adopts binding decisions in cross-border disputes, as in the Meta transfers case.",
  },
  {
    q: "Should Indian companies appoint one EU representative for all countries?",
    a: "One representative established in a member state where the people concerned are is usually enough, acting as the contact point for all authorities and individuals in the EU. The UK needs its own representative.",
  },
  {
    q: "Do Indian processors need a DPO under the GDPR?",
    a: "Only if their core activities involve large-scale regular and systematic monitoring or large-scale special-category data, which applies to some processors, for example in health or behavioural analytics. Many appoint one voluntarily or because clients require it.",
  },
  {
    q: "How can we quickly test our GDPR readiness?",
    a: "Ask whether you have a written scope decision, a complete map of EU data and access, lawful bases, compliant notices and cookies, a one-month rights process, Article 28 terms and SCCs, a TIA briefing on India, a breach process, decisions on DPO and representatives, and a programme joined up with the DPDP Act.",
  },
  {
    q: "Is a privacy notice on our website enough for GDPR transparency?",
    a: "Only if it contains everything Articles 13–14 require and people can see it when their data is collected. Layered notices at the point of collection, linked to a full policy, are the usual approach, with separate notices for employees and other groups where needed.",
  },
  {
    q: "Do we need a DPIA for every new feature?",
    a: "No — only where processing is likely to result in a high risk. Screen every project against the EDPB criteria and run a full DPIA when two or more apply or when processing falls within Article 35(3), such as large-scale special-category data or systematic monitoring.",
  },
  {
    q: "Can an Indian company's privacy policy cover both GDPR and DPDP?",
    a: "Yes, with care. Many companies publish one policy with sections for EU users and Indian users, because lawful bases, rights, complaint routes and children's rules differ. Short point-of-collection notices still need to match each regime.",
  },
  {
    q: "What is the first GDPR document an EU client will ask for?",
    a: "Usually the data processing agreement with the Standard Contractual Clauses, followed by the security summary and sub-processor list. Having these ready as a standard pack speeds up procurement considerably.",
  },
];

const PART_1 = `
<p class="lg-lead">For Indian businesses with European customers, staff or clients, the EU General Data Protection Regulation (GDPR) is not a one-time legal check — it is an operating discipline. This playbook explains how to decide what applies, what to do in the first 90 days, what a full programme looks like article by article, how transfers and remote access from India work, what enforcement teaches, how the UK differs, and how to run the GDPR alongside India's DPDP Act. For the legal basics, read our <a href="/resources/guides/gdpr-essentials-indian-companies">GDPR Essentials guide</a>.</p>

${callout(
  "tip",
  "Related reading",
  '<p>Comparing the two laws? See <a href="/compare/dpdpa-vs-gdpr">DPDPA vs GDPR: comparison and key differences</a>. For the GDPR basics every Indian company should know, read <a href="/resources/guides/gdpr-essentials-indian-companies">GDPR Essentials for Indian Companies</a>.</p>'
)}

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> how the GDPR reaches you · targeting and monitoring · controller or processor · the first 90 days · principles · lawful bases · special categories and children · notices · cookies · records of processing · rights · DPIAs · DPO and EU representative · lawful bases by scenario · legitimate interests assessment · retention · rights from India · supervisory authorities · B2B marketing · EU employees · processor contracts · security · breaches · transfers to India · SCC modules · transfer impact assessments · enforcement lessons · the UK · the EU AI Act · client due diligence · codes and certification · offshore delivery models · common mistakes · myths · governance · privacy by design · automated decisions · children · how fines are set · a breach scenario · a DPIA walkthrough · negotiating Article 28 · processor records · BCRs · Switzerland · governing law · annual calendar · ten readiness questions · running GDPR with the DPDP Act · full programme · fines · worked examples · checklist · FAQs</nav>

<h2 id="decide-scope">Step one: decide how the GDPR reaches you</h2>
<p>Your obligations depend on your role. Record the answer in writing — regulators and EU clients will ask for it.${cite(1, 2)}</p>
${table(
  ["Your situation", "How the GDPR applies", "Key documents"],
  [
    ["EU subsidiary or branch", "Directly, under Article 3(1), for processing in the context of that establishment", "Full controller programme for the EU entity"],
    ["Selling to or tracking people in the EU, no EU office", "Directly, under Article 3(2)", "Privacy notices, records, lawful bases, EU representative (Article 27)"],
    ["IT, BPO or SaaS vendor processing for EU clients", "Mainly through contracts with the EU controller; directly if Article 3 applies to the vendor", "Article 28 data processing agreement, Standard Contractual Clauses, security schedule"],
    ["Indian employer with EU-based staff", "Directly, for that employee data", "Employee notices, HR records, transfer safeguards"],
    ["Indian company with no EU users, clients or staff", "Generally not", "Document the reasoning"],
  ],
  "Mapping your GDPR role"
)}

<h2 id="targeting">Targeting and monitoring under Article 3(2)</h2>
<p>Article 3(2) applies to controllers and processors not established in the EU where processing relates to offering goods or services to people in the EU, or to monitoring their behaviour in the EU.${cite(1)} The EDPB's guidelines on territorial scope explain how to tell whether a business targets the EU.${cite(2)}</p>
${table(
  ["Signal", "Points towards targeting?"],
  [
    ["Website in an EU language not commonly used in India", "Yes"],
    ["Prices in euros or other EU currencies", "Yes"],
    ["Delivery to EU countries", "Yes"],
    ["EU phone numbers, EU-specific domains or EU-focused advertising", "Yes"],
    ["Customer testimonials or mentions of EU customers", "Supports it"],
    ["Website simply accessible from the EU, in English, priced in rupees", "Not on its own"],
    ["Tracking EU visitors with cookies for profiling or behavioural advertising", "Monitoring — yes"],
  ],
  "Indicators of targeting and monitoring"
)}
${callout("key", "Write the scope decision down", "<p>Whether the GDPR applies is the first question every EU client and regulator asks. A one-page scope memo — entities, activities, Article 3 analysis, conclusion — saves time and shows accountability under Article 5(2).</p>")}

<h2 id="roles">Controller or processor?</h2>
<p>The GDPR's controller and processor concepts map closely onto the DPDP Act's Data Fiduciary and Data Processor.${cite(1, 6)} An Indian IT company processing a European client's customer data on instructions is a processor; the same company deciding to use that data for its own analytics would become a controller for that purpose. Processors have direct duties too — security, records, breach notice to the controller, sub-processor rules and transfer rules — and can be fined.${cite(1)} See <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a> for the Indian side.</p>

<h2 id="first-90-days">The first 90 days</h2>
${table(
  ["Weeks", "Task", "Article"],
  [
    ["1–2", "Scope memo: entities, activities, controller or processor role", "3, 4(7)–(8)"],
    ["2–5", "Inventory EU personal data: systems, teams, vendors, remote access, backups", "30"],
    ["4–7", "Record lawful bases; write legitimate-interests assessments where used", "6, 9"],
    ["5–8", "Publish Article 13–14 notices; fix cookie consent", "13–14; ePrivacy"],
    ["6–10", "Article 28 terms with clients and sub-processors; SCCs for every transfer", "28, 44–49"],
    ["8–11", "Breach process meeting 72 hours (or a client's shorter deadline)", "33–34"],
    ["10–12", "Decide on DPO (Article 37) and EU representative (Article 27); name an owner", "27, 37"],
  ],
  "A 90-day GDPR plan"
)}
<p class="lg-source-note">Requirements from the GDPR articles listed.${cite(1)}</p>
`;

const body = PART_1 + GDPR_PART_2 + GDPR_PART_5 + GDPR_PART_3 + GDPR_PART_6 + GDPR_PART_7 + GDPR_PART_8 + GDPR_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const gdprComplianceGuide: InsightUpdate = {
  excerpt:
    "A complete GDPR playbook for Indian businesses: when the GDPR applies, controller or processor, the first 90 days, lawful bases, notices, rights, DPIAs, DPO and EU representative, processor contracts, breaches, transfers to India and SCCs, enforcement lessons, the UK, the AI Act and running GDPR with the DPDP Act.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
