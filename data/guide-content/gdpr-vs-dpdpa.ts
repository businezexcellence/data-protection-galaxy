// data/guide-content/gdpr-vs-dpdpa.ts
import type { GuideContent } from "./types";
import { SRC } from "./sources";
import { cite, callout, table, checklist, readTimeOf } from "./html";
import { GVD_PART_2 } from "./gdpr-vs-dpdpa-part2";
import { GVD_PART_3 } from "./gdpr-vs-dpdpa-part3";
import { GVD_PART_4 } from "./gdpr-vs-dpdpa-part4";
import { GVD_PART_5 } from "./gdpr-vs-dpdpa-part5";
import { GVD_PART_6 } from "./gdpr-vs-dpdpa-part6";
import { GVD_PART_7 } from "./gdpr-vs-dpdpa-part7";
import { GVD_PART_8 } from "./gdpr-vs-dpdpa-part8";
import { GVD_PART_9 } from "./gdpr-vs-dpdpa-part9";

// Source numbers: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy list · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49 · 10 Meta transfers fine

const content = `
<p class="lg-lead">India's Digital Personal Data Protection Act, 2023 (DPDPA) borrows ideas from the EU's General Data Protection Regulation (GDPR) but is shorter, more prescriptive in places and deliberately simpler in others. For companies that must comply with both, the differences decide where one programme is enough and where you need India-specific or EU-specific controls. This guide sets out those differences, explains why they matter, and ends with a practical plan for running a single, dual-compliant programme.</p>

${callout(
  "tip",
  "Need the quick side-by-side table?",
  '<p>See <a href="/compare/dpdpa-vs-gdpr">DPDPA vs GDPR: comparison and key differences</a> for a topic-by-topic table with a differences-only filter. This guide goes deeper into what the differences mean for a single, dual-compliant programme.</p>'
)}

${callout(
  "key",
  "The short version",
  "<p>The two laws agree on the <strong>fundamentals</strong> — transparency, purpose limitation, security, rights and accountability. They differ most on <strong>lawful grounds</strong>, <strong>sensitive data</strong>, <strong>children</strong>, <strong>breach notification</strong>, <strong>international transfers</strong> and <strong>how penalties are calculated</strong>.</p>"
)}

<h2 id="at-a-glance">At-a-glance comparison</h2>
${table(
  ["Topic", "GDPR (EU) 2016/679", "DPDPA 2023 + DPDP Rules 2025"],
  [
    ["Data covered", "All personal data processed wholly or partly by automated means, or in a filing system", "Digital personal data, including data collected offline and later digitised (s.3)"],
    ["Excluded data", "Purely personal or household activity", "Personal or domestic purposes; data made publicly available by the Data Principal or under a legal obligation (s.3(c))"],
    ["Extraterritorial reach", "Offering goods/services to, or monitoring, people in the EU (Art. 3(2))", "Processing outside India in connection with offering goods or services to Data Principals in India (s.3(b))"],
    ["Key actors", "Controller, processor, data subject", "Data Fiduciary, Data Processor, Data Principal, Consent Manager"],
    ["Lawful grounds", "Six bases, including legitimate interests (Art. 6)", "Consent, or a closed list of 'certain legitimate uses' (ss.4, 6, 7)"],
    ["Sensitive data", "Special categories with extra conditions (Art. 9)", "No separate category; children's data has special rules"],
    ["Children", "Consent threshold 16 for online services (Member States may lower to 13)", "Under 18; verifiable parental consent, no tracking, behavioural monitoring or targeted ads (s.9)"],
    ["Rights", "Access, rectification, erasure, restriction, portability, objection, automated decisions", "Access to information, correction and erasure, grievance redressal, nomination (ss.11–14)"],
    ["Duties of individuals", "None", "Duties of Data Principals; penalty up to ₹10,000 (s.15)"],
    ["Breach notification", "Regulator within 72 hours if risk; individuals if high risk", "Every breach to the Board and each affected Data Principal; detailed Board report within 72 hours (s.8(6), Rule 7)"],
    ["DPO", "Mandatory on Art. 37 criteria", "Mandatory for Significant Data Fiduciaries only; others publish a contact person (ss.8(9), 10)"],
    ["Impact assessment", "DPIA for high-risk processing (Art. 35)", "Annual DPIA and audit for Significant Data Fiduciaries (s.10, Rule 13)"],
    ["International transfers", "Restricted unless adequacy, safeguards or derogation (Ch. V)", "Permitted except to countries the Government restricts by notification (s.16, Rule 15)"],
    ["Regulator", "Independent supervisory authority in each Member State, EDPB", "Data Protection Board of India; appeals to TDSAT (ss.18, 29)"],
    ["Maximum penalty", "€20 million or 4% of worldwide turnover", "Fixed maximum amounts in the Schedule, up to ₹250 crore (s.33)"],
    ["Compensation to individuals", "Yes (Art. 82)", "No statutory compensation; penalties go to the Consolidated Fund of India (s.34)"],
  ],
  "GDPR vs DPDPA — key differences"
)}
<p class="lg-source-note">Compiled from the official texts of the GDPR, the DPDP Act and the DPDP Rules.${cite(1, 2, 3)}</p>

<h2 id="scope">Scope and applicability</h2>
<p>The GDPR applies to all personal data, digital or paper, while the DPDPA applies only to <strong>digital personal data</strong> — though paper records that are later digitised come within scope.${cite(1, 3)} Both laws reach foreign businesses: the GDPR through Article 3(2) (targeting or monitoring), the DPDPA through section 3(b) (offering goods or services to Data Principals in India). Unlike the GDPR, the DPDPA does <strong>not</strong> cover foreign businesses that merely monitor or profile Indians without offering them goods or services.</p>
<p>The DPDPA also excludes personal data that the Data Principal has made publicly available, or that someone else has published under a legal obligation (section 3(c)(ii)). The GDPR has no such general exclusion — publicly available data is still personal data.${cite(1, 3)}</p>

<h2 id="lawful-grounds">Lawful grounds for processing</h2>
<p>This is the biggest practical difference. The GDPR offers six lawful bases. The DPDPA allows processing only (a) with consent, or (b) for one of the "certain legitimate uses" in section 7, which include:${cite(1)}</p>
<ul>
  <li>data the Data Principal voluntarily provides for a specified purpose without indicating objection;</li>
  <li>State subsidies, benefits, services, licences and permits;</li>
  <li>compliance with a law, judgment or order;</li>
  <li>medical emergencies, epidemics and disasters;</li>
  <li>employment purposes, including preventing corporate espionage and protecting the employer from loss or liability.</li>
</ul>
<p>There is <strong>no "legitimate interests" ground</strong> in the DPDPA. Marketing analytics, fraud models or product research that rely on legitimate interests in Europe will often need consent — or a careful fit within a section 7 use — in India. Consent under the DPDPA must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, limited to necessary data, and preceded by a notice (sections 5 and 6). Data Principals can manage consent through a registered <strong>Consent Manager</strong>, a role with no GDPR equivalent.${cite(1, 2)} Read more on <a href="/lawful-processing">lawful processing and Consent Managers</a>.</p>

<h2 id="sensitive-children">Sensitive data and children</h2>
<p>The GDPR singles out special categories — health, biometrics, religion, sexual orientation and others — and allows their processing only under Article 9 conditions.${cite(3)} The DPDPA treats all personal data alike, though the Government can use factors such as the sensitivity and volume of data to designate a company as a Significant Data Fiduciary (section 10).${cite(1)}</p>
<p>On children, the DPDPA is much stricter. A child is anyone under <strong>18</strong>, verifiable consent of a parent or lawful guardian is required, and Data Fiduciaries must not undertake tracking, behavioural monitoring or targeted advertising directed at children (section 9). The DPDP Rules describe how verifiable consent is obtained and exempt specified classes, such as healthcare and educational institutions, for particular purposes.${cite(1, 2)} The GDPR's parental-consent rule applies only to online services offered directly to children below 16 (or a lower national age).${cite(3)}</p>

<h2 id="rights">Rights of individuals</h2>
${table(
  ["Right", "GDPR", "DPDPA"],
  [
    ["Access", "Yes — copy of data and detailed information (Art. 15)", "Summary of data and processing, and identities of Fiduciaries and Processors it was shared with (s.11)"],
    ["Correction / completion", "Yes (Art. 16)", "Yes (s.12)"],
    ["Erasure", "Yes, on specified grounds (Art. 17)", "Yes, unless retention is necessary for the purpose or required by law (s.12)"],
    ["Restriction", "Yes (Art. 18)", "No"],
    ["Portability", "Yes (Art. 20)", "No"],
    ["Objection", "Yes (Art. 21)", "No general right — but consent can be withdrawn at any time (s.6(4))"],
    ["Automated decisions", "Yes (Art. 22)", "No specific right"],
    ["Grievance redressal", "Complaint to supervisory authority", "Must first use the Fiduciary's grievance mechanism; response within a period not exceeding 90 days (s.13, Rule 14)"],
    ["Nomination", "No", "Yes — nominate someone to act on death or incapacity (s.14)"],
    ["Response time", "One month, extendable by two months", "As per Rules; grievances within 90 days"],
  ]
)}
<p class="lg-source-note">See also our explainer on <a href="/rights">Data Principal rights</a>.${cite(1, 2, 3)}</p>

<h2 id="obligations">Organisational obligations</h2>
<h3>Accountability and processors</h3>
<p>Under the GDPR, processors have direct legal duties (security, records, sub-processor rules). Under the DPDPA, the <strong>Data Fiduciary</strong> remains responsible for compliance even when a Data Processor acts for it, and may engage a processor only under a valid contract (section 8(1)–(2)).${cite(1, 3)} Indian vendor contracts therefore carry much of the compliance burden.</p>
<h3>Security and logs</h3>
<p>Both laws require appropriate security. The DPDP Rules go further by listing minimum measures — encryption, obfuscation or masking, access controls, logs and monitoring, backups for continuity — and require logs to be kept for at least one year.${cite(2)}</p>
<h3>Retention</h3>
<p>The GDPR sets storage limitation as a principle. The DPDPA requires erasure once consent is withdrawn or the purpose is no longer being served (section 8(7)), and the Rules set a three-year inactivity limit for large e-commerce, online gaming and social media platforms, with 48 hours' notice before erasure.${cite(1, 2)}</p>
<h3>DPO, DPIA and audit</h3>
<p>The GDPR's DPO, DPIA and records obligations depend on the nature of the processing. Under the DPDPA these heavier governance duties fall mainly on <strong>Significant Data Fiduciaries</strong>: a DPO based in India and responsible to the board, an independent data auditor, and an annual DPIA and audit (section 10, Rule 13). Every Data Fiduciary must still publish contact details of a DPO or a person who can answer questions about processing (section 8(9), Rule 9).${cite(1, 2)} See the <a href="/obligations">full list of Data Fiduciary obligations</a>.</p>

<h2 id="breach">Breach notification</h2>
<p>The difference here catches many companies out. The GDPR uses a <strong>risk threshold</strong>: notify the regulator unless the breach is unlikely to cause risk, and notify individuals only if the risk is high.${cite(3)} The DPDPA has <strong>no threshold</strong>: every personal data breach must be intimated to the Data Protection Board and to each affected Data Principal. The Rules require intimation to affected individuals without delay, an initial intimation to the Board without delay, and a detailed report to the Board within 72 hours (or longer if the Board allows).${cite(1, 2)}</p>
${callout(
  "warn",
  "Do not copy your GDPR runbook",
  "<p>A GDPR-only incident plan that screens out \"low-risk\" breaches would leave you in breach of the DPDPA, where failure to notify can attract a penalty of up to ₹200 crore.</p>"
)}

<h2 id="transfers">International data transfers</h2>
<p>The GDPR follows a <strong>"white-list"</strong> model: transfers outside the EU are restricted unless the destination has an adequacy decision or the exporter uses safeguards such as Standard Contractual Clauses. India has no adequacy decision.${cite(3, 4)} The DPDPA follows a <strong>"negative-list"</strong> model: transfers are allowed except to countries the Central Government restricts by notification (section 16), and Rule 15 allows the Government to set requirements for making data available to foreign States. Stricter sectoral rules — such as RBI's payment-data localisation — continue to apply.${cite(1, 2)} Our <a href="/resources/guides/cross-border-data-transfer">cross-border transfer guide</a> covers both directions, and the <a href="/cross-border">cross-border page</a> explains section 16.</p>

<h2 id="enforcement">Enforcement and penalties</h2>
<p>GDPR fines are linked to worldwide turnover. DPDPA penalties are fixed maximum amounts by type of breach, set out in the Schedule and decided by the Board after an inquiry, taking into account factors such as the nature, gravity and duration of the breach and any mitigation.${cite(1, 3)}</p>
${table(
  ["DPDPA breach (Schedule)", "Maximum penalty"],
  [
    ["Failure to take reasonable security safeguards to prevent a personal data breach", "₹250 crore"],
    ["Failure to notify the Board or affected Data Principals of a breach", "₹200 crore"],
    ["Breach of additional obligations relating to children", "₹200 crore"],
    ["Breach of additional obligations of Significant Data Fiduciaries", "₹150 crore"],
    ["Breach of duties by a Data Principal", "₹10,000"],
    ["Breach of any other provision of the Act or Rules", "₹50 crore"],
  ]
)}
<p>Details are in our <a href="/penalties">penalties explainer</a>. Unlike the GDPR, the DPDPA does not give individuals a statutory right to compensation, and civil courts cannot hear matters the Board is empowered to decide.${cite(1)}</p>

<h2 id="timeline">Commencement timeline</h2>
<p>The GDPR has applied since 25 May 2018. The DPDP Rules, 2025 were notified in November 2025 with a phased start: provisions establishing the Data Protection Board took effect immediately, Consent Manager registration one year later, and most operational obligations — notice, security, breach intimation, retention, children's data, SDF duties and rights — 18 months after notification.${cite(2, 5)} Plan your Indian controls against those dates, and see the <a href="/board">Data Protection Board page</a> for the regulator's status.</p>

${GVD_PART_2}
${GVD_PART_3}
${GVD_PART_4}
${GVD_PART_5}
${GVD_PART_6}
${GVD_PART_7}
${GVD_PART_8}
${GVD_PART_9}

<h2 id="dual-compliance">Running one programme for both laws</h2>
${checklist([
  "<strong>Map once, tag twice.</strong> Keep a single data inventory, tagging each activity with its GDPR lawful basis and DPDPA ground (consent or section 7 use).",
  "<strong>Fix the legitimate-interest gap.</strong> List every activity relying on legitimate interests and decide its DPDPA ground.",
  "<strong>Layer your notices.</strong> Use a common core notice with EU and India sections; offer DPDPA notices in English or an Eighth Schedule language where needed.",
  "<strong>Adopt the stricter breach rule.</strong> Notify the DPBI and Data Principals for every breach in scope; apply GDPR risk tests for EU notifications.",
  "<strong>Build a superset rights portal.</strong> Support portability and objection for EU users, nomination and grievance for Indian users.",
  "<strong>Treat under-18s as children for India.</strong> Age-gate and obtain verifiable parental consent; switch off tracking and targeted ads for Indian children.",
  "<strong>Align vendor contracts.</strong> Combine Article 28 terms with DPDPA processor clauses on security, breach notice, erasure and logs.",
  "<strong>One assessment method.</strong> Use a DPIA template that satisfies GDPR Article 35 and DPDPA section 10.",
])}
<p>Check your India readiness in ten minutes with the <a href="/scorecard">DPDPA compliance scorecard</a>, or learn the law in depth through the <a href="/certificate-course">DPDPA certificate course</a>.</p>
`;

export const gdprVsDpdpa: GuideContent = {
  metaDescription:
    "GDPR vs DPDPA 2023: scope, lawful grounds, children, rights, breach notification, transfers and penalties compared, with a dual-compliance plan.",
  excerpt:
    "A clear, side-by-side comparison of the EU GDPR and India's DPDPA 2023 with the DPDP Rules 2025 — scope, lawful grounds, children, rights, breach notification, transfers and penalties — plus a plan for dual compliance.",
  content,
  readTime: readTimeOf(content),
  lastUpdated: "7 Dec 2026",
  tableOfContents: [
    { id: "at-a-glance", title: "At-a-glance comparison" },
    { id: "scope", title: "Scope and applicability" },
    { id: "lawful-grounds", title: "Lawful grounds" },
    { id: "sensitive-children", title: "Sensitive data and children" },
    { id: "rights", title: "Rights of individuals" },
    { id: "obligations", title: "Organisational obligations" },
    { id: "breach", title: "Breach notification" },
    { id: "transfers", title: "International transfers" },
    { id: "enforcement", title: "Enforcement & penalties" },
    { id: "timeline", title: "Commencement timeline" },
    { id: "definitions", title: "Definitions compared" },
    { id: "principles", title: "Principles compared" },
    { id: "consent-depth", title: "Consent in depth" },
    { id: "notices", title: "Notices compared" },
    { id: "grounds-mapping", title: "Grounds by activity" },
    { id: "employment", title: "Employment data" },
    { id: "research", title: "Research and statistics" },
    { id: "public-bodies", title: "Public bodies" },
    { id: "scope-practice", title: "Scope in practice" },
    { id: "documentation", title: "Documentation" },
    { id: "processors", title: "Processors in depth" },
    { id: "representatives", title: "Representatives" },
    { id: "automated", title: "Automated decisions" },
    { id: "enforcement-compared", title: "Enforcement compared" },
    { id: "eu-developments", title: "EU developments" },
    { id: "transfers-both", title: "Transfers both ways" },
    { id: "scenarios", title: "Scenarios" },
    { id: "plan-90", title: "90-day plan" },
    { id: "myths", title: "Myths" },
    { id: "rights-practice", title: "Rights handling in practice" },
    { id: "security-compared", title: "Security compared" },
    { id: "retention-compared", title: "Retention compared" },
    { id: "cookies-compared", title: "Cookies and marketing" },
    { id: "sensitive-sectors", title: "Sensitive sectors" },
    { id: "penalties-perspective", title: "Penalties in perspective" },
    { id: "equivalents", title: "Equivalent terms" },
    { id: "eu-to-india", title: "GDPR programme to India" },
    { id: "india-to-eu", title: "DPDPA programme to Europe" },
    { id: "children-detail", title: "Children in detail" },
    { id: "one-breach", title: "One breach, two laws" },
    { id: "dpo-compared", title: "DPO roles compared" },
    { id: "scorecard", title: "Which law is stricter?" },
    { id: "india-only", title: "India-only features" },
    { id: "one-or-two", title: "One programme or two?" },
    { id: "dual-compliance", title: "One programme for both" },
  ],
  keyTakeaways: [
    "The DPDPA covers only digital personal data; the GDPR covers all personal data.",
    "The DPDPA has no 'legitimate interests' ground — processing needs consent or a section 7 legitimate use.",
    "The DPDPA has no special categories of data, but treats everyone under 18 as a child.",
    "Every personal data breach must be reported to the Data Protection Board and affected individuals under the DPDPA — there is no risk threshold.",
    "The GDPR restricts transfers unless safeguards exist; the DPDPA allows transfers except to countries the Government restricts.",
    "GDPR fines are turnover-based (up to 4%); DPDPA penalties are fixed maximums by type of breach (up to ₹250 crore).",
    "DPO, DPIA and audit duties apply under the DPDPA mainly to Significant Data Fiduciaries.",
  ],
  sources: [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.euAdequacy, SRC.dpdpRulesPib, SRC.euDigitalOmnibus, SRC.edpbScope, SRC.euScc, SRC.planet49, SRC.metaTransfers2023],
  faqs: [
    {
      q: "Is the DPDPA the same as the GDPR?",
      a: "No. They share core principles such as transparency, purpose limitation, security and accountability, but the DPDPA applies only to digital personal data, has no legitimate-interests ground or special categories, treats everyone under 18 as a child, requires notification of every breach, and allows international transfers unless the Government restricts a country.",
    },
    {
      q: "If my company is GDPR compliant, is it DPDPA compliant?",
      a: "Not automatically. GDPR compliance gives a strong base, but you will need to review lawful grounds (no legitimate interests), breach notification (no risk threshold), children's data (under 18, verifiable parental consent), notice language, grievance redressal, nomination and DPDP Rules requirements such as one-year log retention.",
    },
    {
      q: "Does the DPDPA have a right to data portability?",
      a: "No. The DPDPA gives rights to access information, correction and erasure, grievance redressal and nomination. It does not include the GDPR's rights to portability, restriction, objection or protection from solely automated decisions.",
    },
    {
      q: "Which law has higher penalties, GDPR or DPDPA?",
      a: "They are calculated differently. GDPR fines can reach €20 million or 4% of worldwide annual turnover. DPDPA penalties are fixed maximums by type of breach in the Schedule, up to ₹250 crore for failing to take reasonable security safeguards.",
    },
    {
      q: "Does India have an EU adequacy decision?",
      a: "No. Transfers of personal data from the EU to India therefore normally rely on Standard Contractual Clauses or Binding Corporate Rules.",
    },
    {
    q: "Does the DPDPA have a contract or legitimate interests ground?",
    a: "No. Processing must rely on consent or one of the legitimate uses in section 7. Activities that rely on contract or legitimate interests under the GDPR usually fit section 7(a) — data voluntarily provided for a specified purpose — or need consent in India.",
  },
  {
    q: "How long do companies have to answer rights requests?",
    a: "Under the GDPR, one month, extendable by two months for complex requests. Under the DPDPA, within the period the Data Fiduciary publishes, with grievances answered within a period not exceeding 90 days under Rule 14.",
  },
  {
    q: "Do Indian companies need an EU representative?",
    a: "A company outside the EU that offers goods or services to people in the EU, or monitors their behaviour, must generally appoint an EU representative under Article 27 of the GDPR, subject to limited exceptions. The DPDPA has no equivalent requirement for foreign companies.",
  },
  {
    q: "Is health data treated differently under the two laws?",
    a: "Yes. The GDPR treats health data as a special category requiring an Article 9 condition. The DPDPA has no special categories, so health data follows the ordinary consent and legitimate use rules, alongside medical confidentiality and sector rules.",
  },
  {
    q: "Do both laws require records of processing?",
    a: "The GDPR requires records of processing under Article 30, with a limited exemption for small organisations. The DPDPA has no express requirement, but a record is needed in practice to prove consent, meet erasure duties and support audits.",
  },
  {
    q: "Does the GDPR's right not to be subject to automated decisions exist in India?",
    a: "No. The DPDPA has no equivalent of Article 22. Protection comes from the accuracy duty in section 8(3), the rights to information and correction, and the children's provisions.",
  },
  {
    q: "Can individuals claim compensation in India as they can under the GDPR?",
    a: "No. The GDPR gives a right to compensation for material or non-material damage under Article 82. The DPDPA provides for penalties paid to the Government, not compensation to individuals.",
  },
  {
    q: "How long must logs be kept?",
    a: "The GDPR does not prescribe log retention. The DPDP Rules require logs and associated personal data to be kept for one year for detecting and investigating unauthorised access, and CERT-In requires ICT logs for 180 days within India.",
  },
  {
    q: "Has the EU Digital Omnibus changed the GDPR?",
    a: "Not yet. The Commission proposed it in November 2025 and the Council adopted its position in October 2026, but the European Parliament had yet to adopt its position, so the GDPR applies as it stands.",
  },
  {
    q: "Which law is stricter overall?",
    a: "Neither across the board. The DPDPA is stricter on lawful grounds, children and breach notification; the GDPR is stricter on sensitive data, individual rights, international transfers, documentation and, for large companies, penalty ceilings.",
  },
  {
    q: "At what age does a person stop being a child under each law?",
    a: "Under the DPDPA, at 18 for all processing. Under the GDPR, the parental consent rule applies to information society services offered directly to children below 16, which member states may lower to as little as 13.",
  },
  {
    q: "Does every company need a DPO under the DPDPA?",
    a: "No. Only Significant Data Fiduciaries must appoint a DPO, who must be based in India and responsible to the board. Every Data Fiduciary must publish contact details of a DPO or a person who can answer questions about processing.",
  },
  {
    q: "If a breach affects both EU and Indian users, which rules apply?",
    a: "Both. For EU data, the controller applies the GDPR's risk-based notification within 72 hours; for Indian data, the Data Fiduciary notifies the Board and every affected person without delay with a detailed report within 72 hours, and CERT-In within 6 hours where the incident is reportable.",
  },
  {
    q: "Does the GDPR ban targeted advertising to children?",
    a: "Not outright in the Regulation, though its recitals call for specific protection of children and other EU laws add restrictions. The DPDPA expressly prohibits tracking, behavioural monitoring and targeted advertising directed at children under 18.",
  },
  {
    q: "Is there a GDPR equivalent of a Consent Manager?",
    a: "No. Consent Managers are a DPDPA concept: companies registered with the Data Protection Board that let individuals manage consents across Data Fiduciaries. Consent management platforms used for GDPR compliance are tools a controller chooses, not registered intermediaries.",
  },
  {
    q: "What is nomination under the DPDPA?",
    a: "Section 14 lets a Data Principal nominate another individual to exercise their rights in the event of death or incapacity. The GDPR has no equivalent, and generally does not apply to deceased persons' data.",
  },
  {
    q: "Should a group run one privacy programme for the EU and India?",
    a: "Usually yes, with jurisdiction-specific layers, where the same systems, vendors and teams handle both regions' data. Separate programmes make sense only where businesses and systems are genuinely separate.",
  },
  {
    q: "Do both laws cover employees' data?",
    a: "Yes. The GDPR covers employees' personal data, with member states allowed to add specific employment rules under Article 88. The DPDPA covers it too and provides a legitimate use for purposes of employment and safeguarding the employer from loss or liability under section 7(i).",
  },
  {
    q: "Is publicly available data covered?",
    a: "Under the GDPR, yes — publicly available data is still personal data. The DPDPA excludes personal data that the Data Principal has made publicly available, or that another person has published under a legal obligation, under section 3(c)(ii).",
  },
  {
    q: "Do both laws require notices in local languages?",
    a: "The GDPR requires clear and plain language but does not list languages. The DPDPA requires the option to access the notice and consent request in English or any language in the Eighth Schedule to the Constitution.",
  },
  {
    q: "Where is the detailed clause-by-clause comparison?",
    a: "This guide covers the differences in depth. The site's comparison page at /compare/dpdpa-vs-gdpr gives a compact side-by-side table, and the GDPR compliance guide explains how Indian businesses meet EU requirements.",
  },
],
  relatedLinks: [
    { title: "DPDPA vs GDPR comparison table", href: "/compare/dpdpa-vs-gdpr", description: "Clause-by-clause comparison of both laws." },
    { title: "DPDPA 2023 — Complete Guide", href: "/resources/guides/dpdpa-2023-complete-guide", description: "Everything about India's DPDP Act and Rules." },
    { title: "GDPR Essentials for Indian Companies", href: "/resources/guides/gdpr-essentials-indian-companies", description: "When the GDPR applies to Indian businesses." },
    { title: "Penalties under the DPDPA", href: "/penalties", description: "The Schedule of penalties explained." },
  ],
};
