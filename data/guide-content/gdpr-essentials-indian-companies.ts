// data/guide-content/gdpr-essentials-indian-companies.ts
import type { GuideContent } from "./types";
import { SRC } from "./sources";
import { cite, callout, table, checklist, readTimeOf } from "./html";
import { GDPRE_PART_2 } from "./gdpr-essentials-indian-companies-part2";
import { GDPRE_PART_3 } from "./gdpr-essentials-indian-companies-part3";
import { GDPRE_PART_4 } from "./gdpr-essentials-indian-companies-part4";
import { GDPRE_PART_5 } from "./gdpr-essentials-indian-companies-part5";
import { GDPRE_PART_6 } from "./gdpr-essentials-indian-companies-part6";
import { GDPRE_PART_7 } from "./gdpr-essentials-indian-companies-part7";

// Source numbers used in the text below (order of `sources`):
// 1 GDPR text · 2 EDPB territorial scope · 3 EU adequacy list · 4 SCC decision
// 5 DPDP Act · 6 WP243 DPO guidelines · 7 WP248 DPIA guidelines · 8 C-413/23 P SRB · 9 C-634/21 SCHUFA · 10 C-300/21 Österreichische Post
// 11 C-252/21 Meta v BKartA · 12 C-203/22 D&B · 13 C-383/23 ILVA · 14 T-354/22 Bindl · 15 T-553/23 Latombe · 16 Meta €1.2bn · 17 Uber €290m
// 18 TikTok €530m · 19 LinkedIn €310m · 20 Meta €251m · 21 C-673/17 Planet49 · 22 EU Digital Omnibus

const content = `
<p class="lg-lead">The EU General Data Protection Regulation (GDPR) reaches well beyond Europe. An Indian SaaS start-up with customers in Berlin, an e-commerce site that ships to Paris, or an IT services company that processes payroll for a Dutch client can all be affected — directly by the Regulation or indirectly through their contracts. This guide explains when the GDPR applies to an Indian business, what it requires, and how to build a programme that also fits India's Digital Personal Data Protection Act, 2023 (DPDPA).</p>

${callout(
  "tip",
  "Comparing GDPR with India's law?",
  '<p>See <a href="/compare/dpdpa-vs-gdpr">DPDPA vs GDPR: comparison and key differences</a> for a side-by-side table of both laws.</p>'
)}

<h2 id="why-care">Why Indian companies must care about the GDPR</h2>
<p>India is one of the world's largest destinations for outsourced technology and business-process work, and European clients are among its biggest buyers. Those clients are bound by the GDPR, so they pass its requirements down the supply chain through data processing agreements, security schedules and audit rights. At the same time, many Indian product companies now sell directly to European consumers and businesses, which can bring them inside the Regulation's territorial scope without any office in Europe.${cite(1, 2)}</p>
<p>The cost of getting this wrong is significant: administrative fines of up to <strong>€20 million or 4% of worldwide annual turnover</strong>, whichever is higher, plus compensation claims and the commercial cost of losing EU contracts.${cite(1)}</p>
${callout(
  "key",
  "In one line",
  "<p>If you <strong>sell to</strong>, <strong>track</strong> or <strong>process data for</strong> people or companies in the EU, assume GDPR questions will reach you — either from a regulator or from your client's procurement team.</p>"
)}

<h2 id="when-applies">When the GDPR applies to Indian businesses</h2>
<p>Article 3 sets out the territorial scope. Three routes matter for Indian organisations:${cite(1, 2)}</p>
${table(
  ["Route", "What triggers it", "Typical Indian example"],
  [
    ["Establishment — Art. 3(1)", "Processing in the context of the activities of an establishment (office, branch, subsidiary or other stable arrangement) in the EU, wherever the processing takes place.", "An Indian group with a sales subsidiary in Ireland; the subsidiary's customer data is in scope even if it is hosted in Mumbai."],
    ["Targeting — Art. 3(2)(a)", "Offering goods or services to individuals in the EU, whether or not payment is required.", "A website priced in euros, shipping to EU countries, with German or French language pages."],
    ["Monitoring — Art. 3(2)(b)", "Monitoring the behaviour of individuals in the EU, as far as that behaviour takes place in the EU.", "An Indian ad-tech or analytics company profiling EU users through cookies, SDKs or location data."],
  ],
  "The three routes into GDPR scope"
)}
<p>Mere accessibility of a website from Europe is not enough for targeting. The European Data Protection Board (EDPB) looks for signs of intention, such as EU currencies, EU languages, delivery to EU addresses, EU-specific marketing or references to EU customers.${cite(2)}</p>

<h3>What about Indian IT and BPO service providers?</h3>
<p>An Indian company that only processes personal data <em>on behalf of</em> an EU client is usually acting as a <strong>processor</strong>. According to the EDPB, a non-EU processor does not become directly subject to the GDPR merely because it works for an EU controller; instead, the controller must impose GDPR-level obligations on it by contract under Article 28 and must cover the international transfer under Chapter V.${cite(1, 2)} In practice that means the obligations reach the Indian vendor anyway — through the data processing agreement and the Standard Contractual Clauses it signs.</p>
${callout(
  "tip",
  "Indian law angle",
  `<p>Section 17(1)(d) of the DPDPA exempts processing in India of personal data of people <strong>outside India</strong> under a contract with a foreign person from most of the Act's obligations — but the Data Fiduciary's overall accountability under section 8(1) and the security-safeguards duty in section 8(5) still apply.${cite(5)} So GDPR contractual duties and DPDPA security duties run side by side.</p>`
)}

<h2 id="key-definitions">Key definitions</h2>
<p>Article 4 defines the vocabulary used throughout the Regulation:${cite(1)}</p>
<ul>
  <li><strong>Personal data</strong> — any information relating to an identified or identifiable natural person ("data subject"), including online identifiers such as IP addresses and cookie IDs.</li>
  <li><strong>Processing</strong> — any operation on personal data: collection, storage, consultation, use, disclosure, erasure and so on.</li>
  <li><strong>Controller</strong> — the body that decides the purposes and means of processing. Under the DPDPA the equivalent term is <a href="/glossary">Data Fiduciary</a>.</li>
  <li><strong>Processor</strong> — the body that processes personal data on behalf of the controller (DPDPA: Data Processor).</li>
  <li><strong>Pseudonymisation</strong> — processing so that data can no longer be attributed to a person without additional information kept separately. Pseudonymised data is still personal data; truly anonymous data is not.</li>
  <li><strong>Special categories</strong> (Article 9) — racial or ethnic origin, political opinions, religious or philosophical beliefs, trade-union membership, genetic data, biometric data for identification, health data, and data on sex life or sexual orientation.</li>
</ul>

<h2 id="key-principles">The seven GDPR principles</h2>
<p>Article 5 is the backbone of the Regulation. Every processing activity must meet these principles, and the controller must be able to <em>demonstrate</em> that it does.${cite(1)}</p>
${table(
  ["Principle", "What it means in practice"],
  [
    ["Lawfulness, fairness and transparency", "Have a lawful basis, avoid hidden or unexpected uses, and tell people clearly what you do."],
    ["Purpose limitation", "Collect for specified, explicit and legitimate purposes and do not reuse data for incompatible purposes."],
    ["Data minimisation", "Collect only what is adequate, relevant and necessary for the purpose."],
    ["Accuracy", "Keep data accurate and up to date; correct or erase inaccurate data without delay."],
    ["Storage limitation", "Keep identifiable data no longer than necessary — define and enforce retention periods."],
    ["Integrity and confidentiality", "Protect data with appropriate technical and organisational security measures."],
    ["Accountability — Art. 5(2)", "Be able to prove compliance: policies, records, assessments, training and audit trails."],
  ]
)}

<h2 id="lawful-bases">The six lawful bases for processing</h2>
<p>Under Article 6(1), processing is lawful only if at least one of six bases applies. Choose and document the basis <em>before</em> processing starts, because switching later is difficult to justify.${cite(1)}</p>
<ol>
  <li><strong>Consent</strong> — freely given, specific, informed and unambiguous, given by a clear affirmative act; as easy to withdraw as to give (Article 7). Pre-ticked boxes do not count.</li>
  <li><strong>Contract</strong> — necessary to perform a contract with the individual or to take steps at their request before entering one.</li>
  <li><strong>Legal obligation</strong> — necessary to comply with an EU or Member State law that binds the controller.</li>
  <li><strong>Vital interests</strong> — necessary to protect someone's life.</li>
  <li><strong>Public task</strong> — necessary for a task in the public interest or in the exercise of official authority.</li>
  <li><strong>Legitimate interests</strong> — necessary for the legitimate interests of the controller or a third party, unless overridden by the individual's interests or rights. Document a balancing test (often called a Legitimate Interests Assessment).</li>
</ol>
<p>Special-category data needs an additional condition under Article 9(2), such as explicit consent or employment-law obligations. For online services offered directly to children, consent is valid only from age 16, although Member States may lower this to as young as 13 (Article 8).${cite(1)}</p>
${callout(
  "info",
  "Key difference from India",
  `<p>The DPDPA has no "legitimate interests" basis. It relies on consent plus a closed list of "certain legitimate uses" in section 7.${cite(5)} A processing activity that rests on legitimate interests under the GDPR may need consent, or a specific legitimate use, under Indian law. See <a href="/lawful-processing">Lawful Processing under the DPDPA</a>.</p>`
)}

<h2 id="data-rights">Data subject rights</h2>
<p>Chapter III gives individuals a set of enforceable rights. The controller must respond <strong>without undue delay and within one month</strong> of receiving a request, extendable by two further months for complex or numerous requests, and generally free of charge (Article 12(3) and (5)).${cite(1)}</p>
${table(
  ["Right", "Article", "Practical note"],
  [
    ["To be informed", "13–14", "Privacy notices at collection, or within a month when data comes from a third party."],
    ["Access", "15", "Copy of the data plus purposes, recipients, retention, source and safeguards for transfers."],
    ["Rectification", "16", "Correct inaccurate data and complete incomplete data."],
    ["Erasure ('right to be forgotten')", "17", "Applies on specified grounds, with exceptions such as legal obligations."],
    ["Restriction", "18", "Store but stop using data while accuracy or an objection is checked."],
    ["Data portability", "20", "Machine-readable copy where processing is by consent or contract and automated."],
    ["Objection", "21", "Absolute right to object to direct marketing; qualified right against legitimate-interest processing."],
    ["Automated decisions", "22", "Right not to be subject to solely automated decisions with legal or similarly significant effects, subject to exceptions."],
  ]
)}
<p>For Indian processors, Article 28(3)(e) requires the contract to oblige the processor to help the controller answer these requests. Build ticket workflows and search tools so your EU client's one-month clock is not consumed by your internal delays. Compare these rights with <a href="/rights">Data Principal rights under the DPDPA</a>.</p>

<h2 id="obligations">Controller and processor obligations</h2>
<h3>Accountability and privacy by design</h3>
<p>Controllers must implement appropriate measures to ensure and demonstrate compliance (Article 24) and apply data protection by design and by default (Article 25) — for example, minimal default data collection and privacy-friendly default settings in products.${cite(1)}</p>
<h3>EU representative (Article 27)</h3>
<p>A controller or processor caught by Article 3(2) — targeting or monitoring without an EU establishment — must designate a representative in an EU Member State where the relevant individuals are located. There is a narrow exemption for occasional, low-risk processing that does not involve large-scale special-category data.${cite(1)}</p>
<h3>Processor contracts (Article 28)</h3>
<p>Every controller–processor relationship needs a written contract covering, among other things: processing only on documented instructions, confidentiality of staff, security under Article 32, conditions for engaging sub-processors, assistance with rights requests and breaches, deletion or return of data at the end, and audit cooperation.${cite(1)}</p>
<h3>Records of processing (Article 30)</h3>
<p>Controllers and processors must maintain a Record of Processing Activities (RoPA). The limited exemption for organisations with fewer than 250 employees does not apply where processing is regular, risky or involves special categories, so most businesses need one.${cite(1)}</p>
<h3>Security (Article 32)</h3>
<p>Security measures must be appropriate to the risk and may include pseudonymisation and encryption, the ability to ensure ongoing confidentiality, integrity, availability and resilience, timely restoration after incidents, and regular testing.${cite(1)}</p>

<h2 id="breach">Personal data breach notification</h2>
<p>A personal data breach is a security incident leading to accidental or unlawful destruction, loss, alteration, unauthorised disclosure of or access to personal data.${cite(1)}</p>
<ul>
  <li><strong>To the supervisory authority</strong> — without undue delay and, where feasible, <strong>within 72 hours</strong> of becoming aware, unless the breach is unlikely to result in a risk to individuals (Article 33).</li>
  <li><strong>To individuals</strong> — without undue delay where the breach is likely to result in a <em>high</em> risk to their rights and freedoms (Article 34).</li>
  <li><strong>Processors</strong> must notify the controller without undue delay after becoming aware (Article 33(2)). Many EU clients contractually require 24–48 hours.</li>
  <li>Document every breach, including those not notified (Article 33(5)).</li>
</ul>
${callout(
  "warn",
  "Two clocks for Indian companies",
  `<p>A breach involving EU and Indian data can trigger both regimes. The DPDPA requires intimation of <em>every</em> personal data breach to the Data Protection Board and each affected Data Principal, with no risk threshold, and the DPDP Rules require a detailed report to the Board within 72 hours.${cite(5)} Align your incident-response runbook to the stricter requirement in each case.</p>`
)}

<h2 id="dpia">DPIA and the Data Protection Officer</h2>
<p>A <strong>Data Protection Impact Assessment</strong> is mandatory where processing is likely to result in a high risk — for example, systematic profiling with significant effects, large-scale special-category data, or large-scale monitoring of public areas (Article 35). The EDPB-endorsed guidelines list nine criteria; meeting two or more usually means a DPIA is needed.${cite(1, 7)} Our <a href="/resources/guides/dpia-guide">DPIA guide</a> walks through the method.</p>
<p>A <strong>Data Protection Officer</strong> is mandatory where (a) processing is carried out by a public authority, (b) core activities involve regular and systematic monitoring of individuals on a large scale, or (c) core activities involve large-scale processing of special-category or criminal-offence data (Article 37). The DPO must be independent, report to the highest management level and must not be penalised for performing their tasks (Article 38).${cite(1, 6)} See the <a href="/resources/guides/dpo-handbook">DPO Handbook</a>.</p>

<h2 id="cross-border">Cross-border transfers to India</h2>
<p>Chapter V (Articles 44–49) restricts transfers of personal data from the EU to "third countries". The routes, in order of how often Indian companies rely on them, are:${cite(1)}</p>
<ol>
  <li><strong>Adequacy decision (Article 45)</strong> — <strong>India does not currently have one.</strong> Check the European Commission's list before relying on this.${cite(3)}</li>
  <li><strong>Standard Contractual Clauses (Article 46)</strong> — the 2021 SCCs adopted by Commission Implementing Decision (EU) 2021/914, with modules for controller-to-controller, controller-to-processor, processor-to-processor and processor-to-controller transfers.${cite(4)}</li>
  <li><strong>Binding Corporate Rules (Article 47)</strong> — approved group-wide rules, useful for large Indian multinationals with EU entities.</li>
  <li><strong>Derogations (Article 49)</strong> — such as explicit consent or necessity for a contract; for occasional transfers only, not routine outsourcing.</li>
</ol>
<p>Following the Court of Justice's <em>Schrems II</em> judgment (C-311/18, 2020), exporters must also carry out a <strong>transfer impact assessment</strong> that considers whether laws and practices in the destination country could undermine the SCCs, and add supplementary measures (such as strong encryption with keys held in the EU) where needed.${cite(4)} Indian vendors should expect EU clients to ask about government-access laws, encryption and data location. For the Indian side of the picture, read our <a href="/resources/guides/cross-border-data-transfer">Cross-Border Data Transfer guide</a>.</p>

<h2 id="penalties">Penalties and enforcement</h2>
${table(
  ["Tier", "Maximum fine", "Examples of infringements"],
  [
    ["Lower tier — Art. 83(4)", "€10 million or 2% of worldwide annual turnover, whichever is higher", "Children's consent (Art. 8), privacy by design (Art. 25), processor contracts (Art. 28), records (Art. 30), security (Art. 32), breach notification (Arts. 33–34), DPIA and DPO duties."],
    ["Upper tier — Art. 83(5)", "€20 million or 4% of worldwide annual turnover, whichever is higher", "Principles (Art. 5), lawful bases (Art. 6), consent (Art. 7), special categories (Art. 9), data subject rights (Arts. 12–22), international transfers (Arts. 44–49)."],
  ]
)}
<p>Individuals can also claim compensation for material or non-material damage (Article 82), and supervisory authorities can order processing to stop or suspend data flows to a third country — often more damaging to an outsourcing business than a fine.${cite(1)}</p>

<h2 id="dpdpa-alignment">Aligning GDPR with the DPDPA</h2>
<p>Most Indian businesses that deal with Europe also process Indian customers' or employees' data, so they need one programme that satisfies both laws. The good news is that the core building blocks overlap: data mapping, notices, consent records, rights handling, vendor contracts, security and breach response. The key differences to plan for are summarised in our <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA guide</a> and the detailed <a href="/compare/dpdpa-vs-gdpr">DPDPA vs GDPR comparison</a>.</p>

${GDPRE_PART_2}
${GDPRE_PART_3}
${GDPRE_PART_4}
${GDPRE_PART_5}
${GDPRE_PART_6}
${GDPRE_PART_7}

<h2 id="checklist">GDPR readiness checklist for Indian companies</h2>
${checklist([
  "Decide whether you are in scope under Article 3(1), 3(2)(a) or 3(2)(b), or only contractually as a processor — and record the reasoning.",
  "Build a Record of Processing Activities covering EU data, systems, vendors and locations.",
  "Choose and document a lawful basis for each purpose; run Legitimate Interests Assessments where relied on.",
  "Publish GDPR-compliant privacy notices (Articles 13–14) and fix cookie consent for EU visitors.",
  "Appoint an EU representative if Article 27 applies, and a DPO if Article 37 applies.",
  "Put Article 28 data processing agreements and the 2021 SCCs in place with clients and sub-processors; complete transfer impact assessments.",
  "Set up a rights-request workflow that meets the one-month deadline.",
  "Implement Article 32 security controls and test them regularly.",
  "Adopt a breach runbook covering the GDPR 72-hour rule and the DPDPA's Board and Data Principal intimation.",
  "Run DPIAs for high-risk processing and train staff who handle EU data.",
])}
<p>Want a quick view of your Indian-law readiness as well? Take the free <a href="/scorecard">DPDPA compliance scorecard</a>, or generate a first-draft privacy notice with the <a href="/generator">document generator</a>.</p>
`;

export const gdprEssentials: GuideContent = {
  metaDescription:
    "GDPR for Indian companies: scope and duties, plus a casebook of CJEU rulings and EU fines (SRB, SCHUFA, Meta, LinkedIn, TikTok) turned into controls.",
  excerpt:
    "When the EU GDPR applies to Indian companies and what it requires, followed by a casebook of the CJEU judgments and EU regulator decisions that matter most to Indian businesses — personal data and pseudonymisation, joint control, consent and lawful bases, automated decisions, access rights, damages, fines, transfers and breach handling — and a matrix that turns each case into a control.",
  content,
  readTime: readTimeOf(content),
  lastUpdated: "7 Dec 2026",
  tableOfContents: [
    { id: "why-care", title: "Why Indian companies must care" },
    { id: "when-applies", title: "When the GDPR applies" },
    { id: "key-definitions", title: "Key definitions" },
    { id: "key-principles", title: "The seven principles" },
    { id: "lawful-bases", title: "Six lawful bases" },
    { id: "data-rights", title: "Data subject rights" },
    { id: "obligations", title: "Controller & processor duties" },
    { id: "breach", title: "Breach notification" },
    { id: "dpia", title: "DPIA and DPO" },
    { id: "cross-border", title: "Transfers to India" },
    { id: "penalties", title: "Penalties & enforcement" },
    { id: "dpdpa-alignment", title: "Aligning with the DPDPA" },
    { id: "casebook", title: "The GDPR casebook" },
    { id: "cases-personal-data", title: "What counts as personal data" },
    { id: "cases-roles", title: "Controllers and joint controllers" },
    { id: "cases-bases", title: "Lawful bases and consent" },
    { id: "cases-adm", title: "Automated decisions" },
    { id: "cases-rights", title: "Access rights" },
    { id: "cases-damages", title: "Compensation claims" },
    { id: "cases-fines", title: "How fines are decided" },
    { id: "cases-transfers", title: "Transfer cases" },
    { id: "transfer-fines", title: "Large transfer fines" },
    { id: "regulator-decisions", title: "LinkedIn and Meta decisions" },
    { id: "by-design", title: "Privacy by design in practice" },
    { id: "dpdpa-parallels", title: "Parallels in the DPDP Act" },
    { id: "case-control-matrix", title: "Case-to-control matrix" },
    { id: "by-business-model", title: "Priorities by business model" },
    { id: "watch-list", title: "Watch list for 2027" },
    { id: "checklist", title: "Readiness checklist" },
  ],
  keyTakeaways: [
    "The GDPR can apply to an Indian company with no EU office if it offers goods or services to, or monitors, people in the EU (Article 3(2)).",
    "Indian IT/BPO vendors acting as processors are bound mainly through Article 28 contracts and the 2021 Standard Contractual Clauses.",
    "Every processing activity needs one of six lawful bases; the DPDPA has no equivalent of 'legitimate interests'.",
    "Rights requests must be answered within one month, extendable by two further months.",
    "Breaches go to the supervisory authority within 72 hours where feasible, and to individuals when the risk is high.",
    "India has no EU adequacy decision, so transfers usually rely on SCCs plus a transfer impact assessment.",
    "Fines reach €20 million or 4% of worldwide annual turnover, whichever is higher.",
    "EDPS v SRB (2025): pseudonymised data may not be personal data for a recipient that cannot reasonably re-identify people, but the controller must still name recipients.",
    "Meta v Bundeskartellamt (2023) reads contract necessity and legitimate interests strictly for personalised advertising.",
    "SCHUFA (2023) and Dun & Bradstreet (2025): credit scores can be automated decisions, and people are entitled to an explanation they can understand and challenge.",
    "No seriousness threshold applies to non-material damage (Österreichische Post), and after a hack the controller must prove its security was appropriate.",
    "ILVA (2025): the fine ceiling for a group company is based on the whole group's worldwide turnover.",
    "Transfer fines against Meta, Uber and TikTok show that intra-group and remote-access transfers need valid tools and documented assessments.",
  ],
  sources: [SRC.gdpr, SRC.edpbScope, SRC.euAdequacy, SRC.euScc, SRC.dpdpAct, SRC.edpbDpo, SRC.edpbDpia, SRC.cjeuSrb2025, SRC.cjeuSchufa, SRC.cjeuAustrianPost, SRC.cjeuMetaBka, SRC.cjeuDnb, SRC.cjeuIlva, SRC.gcBindl, SRC.gcLatombe, SRC.metaTransfers2023, SRC.uberTransfers2024, SRC.dpcTikTok, SRC.dpcLinkedIn, SRC.dpcMeta251, SRC.planet49, SRC.euDigitalOmnibus],
  faqs: [
    {
      q: "Does the GDPR apply to an Indian company with no office in Europe?",
      a: "Yes, it can. Under Article 3(2) the GDPR applies to a company outside the EU that offers goods or services to people in the EU or monitors their behaviour there. Signs of targeting include euro pricing, EU languages and delivery to EU addresses. Mere accessibility of a website is not enough.",
    },
    {
      q: "Is an Indian IT services company that processes data for an EU client directly subject to the GDPR?",
      a: "Usually not directly. According to the EDPB, a non-EU processor is not subject to the GDPR merely because it works for an EU controller. However, the controller must bind it to GDPR-level obligations through an Article 28 contract and Standard Contractual Clauses, so the obligations apply in practice.",
    },
    {
      q: "Does India have an EU adequacy decision?",
      a: "No. India is not on the European Commission's adequacy list, so transfers from the EU to India normally rely on the 2021 Standard Contractual Clauses or Binding Corporate Rules, supported by a transfer impact assessment.",
    },
    {
      q: "How fast must a GDPR data breach be reported?",
      a: "To the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to individuals. Individuals must be told without undue delay when the risk is high. A processor must inform the controller without undue delay.",
    },
    {
      q: "What are the maximum GDPR fines?",
      a: "Up to €20 million or 4% of worldwide annual turnover, whichever is higher, for breaches of the principles, lawful bases, rights and transfer rules. Other infringements carry up to €10 million or 2%.",
    },
    {
      q: "Is pseudonymised data still personal data under the GDPR?",
      a: "For the controller that holds the key, yes. In EDPS v SRB (C-413/23 P, 4 September 2025) the Court of Justice clarified that for a recipient the answer depends on whether it can reasonably re-identify people. The controller must still inform people about recipients at the time of collection.",
    },
    {
      q: "Can a company use legitimate interests for personalised advertising?",
      a: "Very rarely for intrusive profiling. In Meta v Bundeskartellamt (C-252/21, 2023) the Court held that personalised advertising financing a social network could not justify the processing at issue as a legitimate interest without consent, and read contract necessity strictly. The Irish DPC's €310 million LinkedIn decision in 2024 applied similar reasoning.",
    },
    {
      q: "Is a credit score an automated decision under Article 22?",
      a: "It can be. In SCHUFA (C-634/21, 7 December 2023) the Court held that automatically generating a credit score is a decision under Article 22(1) where a third party draws strongly on it to decide on a contract. In Dun & Bradstreet Austria (C-203/22, 2025) it added that the person is entitled to an explanation they can understand and challenge.",
    },
    {
      q: "Can someone claim GDPR compensation for a minor data protection breach?",
      a: "A mere infringement is not enough; the person must show damage caused by it. But in Österreichische Post (C-300/21, 2023) the Court held there is no threshold of seriousness for non-material damage, and in C-340/21 it accepted that fear of misuse after a breach can be non-material damage.",
    },
    {
      q: "How are GDPR fines calculated for companies in a group?",
      a: "In ILVA (C-383/23, 13 February 2025) the Court held that the maximum fine is based on the worldwide annual turnover of the whole undertaking, meaning the economic group, and that group turnover can also be considered when setting the amount. A subsidiary of a large Indian group can therefore face a ceiling based on group turnover.",
    },
    {
      q: "Is remote access from India to EU data a transfer?",
      a: "Yes. Making EU personal data accessible to staff in a third country is a transfer that needs a valid transfer tool and assessment. The Irish DPC's €530 million TikTok decision in 2025 concerned remote access to EEA users' data from China.",
    },
    {
      q: "Can EU data still go to US cloud providers used by Indian vendors?",
      a: "Yes, for US providers certified under the EU-US Data Privacy Framework, whose adequacy decision of 10 July 2023 was upheld by the General Court in Latombe (T-553/23) on 3 September 2025. The leg from the EU to India still needs SCCs or another tool.",
    },
    {
      q: "What did the Meta €251 million breach decision find?",
      a: "The Irish DPC found, among other things, that Meta's breach notification lacked required information under Article 33(3), that the facts of the breach were not documented as Article 33(5) requires, and infringements of data protection by design and by default under Article 25. The breach, reported in 2018, affected about 29 million accounts worldwide.",
    },
  ],
  relatedLinks: [
    { title: "GDPR vs DPDPA", href: "/resources/guides/gdpr-vs-dpdpa", description: "Side-by-side differences that matter when you comply with both." },
    { title: "DPDPA vs GDPR comparison", href: "/compare/dpdpa-vs-gdpr", description: "Detailed clause-by-clause comparison table." },
    { title: "Cross-border data transfer", href: "/resources/guides/cross-border-data-transfer", description: "SCCs, transfer impact assessments and India's section 16." },
    { title: "GDPR compliance insight", href: "/insight/gdpr-compliance-guide", description: "Our analysis of GDPR compliance in practice." },
  ],
};
