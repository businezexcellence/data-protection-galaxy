// lib/generator/build.ts
// Builds each document from the answers. The legal references follow the Digital Personal Data
// Protection Act, 2023 and the DPDP Rules, 2025 (notified 13 November 2025). Most duties apply
// from 13 May 2027; Rule 4 (Consent Managers) from 13 November 2026.

import type { Block, FormData, GeneratedDoc, Section } from "./types";
import { getTool } from "./tools";

// ---------- helpers ----------
const str = (d: FormData, k: string): string => {
  const v = d[k];
  return typeof v === "string" ? v.trim() : "";
};
const list = (d: FormData, k: string): string[] => {
  const v = d[k];
  return Array.isArray(v) ? v.filter(Boolean) : [];
};
const or = (v: string, fallback: string) => (v ? v : fallback);
const p = (text: string): Block => ({ t: "p", text });
const ul = (items: string[]): Block => ({ t: "ul", items });
const ol = (items: string[]): Block => ({ t: "ol", items });
const check = (items: string[]): Block => ({ t: "check", items });
const note = (text: string): Block => ({ t: "note", text });
const sec = (h: string, ...blocks: Block[]): Section => ({ h, blocks });

export const formatDate = (d = new Date()) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

const COMMENCEMENT =
  "The DPDP Act, 2023 and the DPDP Rules, 2025 apply in phases: most duties of Data Fiduciaries apply from 13 May 2027, and the Consent Manager rules from 13 November 2026. Adopting these practices now prepares the organisation for that date.";

interface Ctx {
  d: FormData;
  org: string;
  email: string;
  website: string;
  address: string;
  contactLine: string;
  grievanceLine: string;
  responseDays: string;
  isSDF: boolean;
}

function ctx(d: FormData): Ctx {
  const org = or(str(d, "orgName"), "[Organisation Name]");
  const email = or(str(d, "email"), "[contact email]");
  const dpoName = str(d, "dpoName");
  const dpoEmail = str(d, "dpoEmail");
  const isSDF = str(d, "sdf") === "Yes";
  const role = isSDF ? "Data Protection Officer" : "Privacy contact person";
  const contactLine = `${role}: ${or(dpoName, "[Name]")}, ${or(dpoEmail, email)}`;
  const grievanceLine = `Grievance officer: ${or(str(d, "grievanceName"), "[Name]")}, ${or(str(d, "grievanceEmail"), or(dpoEmail, email))}`;
  return {
    d,
    org,
    email,
    website: or(str(d, "website"), "[website / app link]"),
    address: or(str(d, "address"), "[Registered address]"),
    contactLine,
    grievanceLine,
    responseDays: or(str(d, "responseDays"), "30 days"),
    isSDF,
  };
}

const RIGHTS: string[] = [
  "Access: a summary of your personal data we process, the processing activities, and the identities of other Data Fiduciaries and Data Processors we have shared it with, with a description of the data shared (section 11).",
  "Correction, completion, updating and erasure of your personal data (section 12).",
  "Grievance redressal: a readily available way to raise a complaint with us (section 13).",
  "Nomination: to nominate another individual to exercise your rights if you die or become incapable (section 14).",
  "Withdrawal of consent at any time, as easily as you gave it (section 6(4)). Withdrawal does not affect processing done before it.",
];

const boardLine =
  "If you are not satisfied with our response, you may complain to the Data Protection Board of India after using our grievance process (section 13(3)).";

// ---------- privacy documents ----------
function privacyNotice(c: Ctx): Section[] {
  const { d, org } = c;
  const data = list(d, "dataTypes");
  const methods = list(d, "collectionMethods");
  const purposes = list(d, "purposes");
  const shared = list(d, "thirdParties");
  const security = list(d, "securityMeasures");
  const transfer = str(d, "transferOutsideIndia") === "Yes";
  const children = str(d, "children") === "Yes";
  const out: Section[] = [
    sec(
      "1. About this notice",
      p(`${org} ("we", "us", "our") respects your privacy. This notice explains how we process your digital personal data as a Data Fiduciary under the Digital Personal Data Protection Act, 2023 (the "DPDP Act") and the Digital Personal Data Protection Rules, 2025.`),
      p(`It applies to ${c.website} and to the other ways you deal with us described below.`)
    ),
    sec("2. Who we are", { t: "fields", rows: [["Data Fiduciary", org], ["Address", c.address], ["Email", c.email], ["Website / app", c.website]] }),
    sec("3. Personal data we collect", p("We collect the following personal data:"), ul(data.length ? data : ["[Personal data categories]"])),
    sec("4. How we collect it", ul(methods.length ? methods : ["[Collection methods]"])),
    sec(
      "5. Why we use it",
      p("We use your personal data only for these specified purposes:"),
      ul(purposes.length ? purposes : ["[Purposes]"]),
      p("We will not use it for a new purpose without telling you and, where consent is needed, asking for it.")
    ),
    sec(
      "6. Our grounds for processing",
      p("Under the DPDP Act we process personal data on one of two grounds:"),
      ul([
        "Your consent (section 6), which must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the data needed for the purpose.",
        "Certain legitimate uses listed in section 7, for example where you voluntarily provide data for a specified purpose and have not said you do not consent, or where processing is needed to comply with a law or a court order.",
      ])
    ),
    sec(
      "7. Who we share it with",
      p(shared.length ? "We share personal data only as needed for the purposes above, with:" : "We do not sell personal data. We share it only where needed for the purposes above."),
      ...(shared.length ? [ul(shared)] : []),
      p("Any Data Processor that processes personal data for us does so under a valid contract (section 8(2)) and must protect it with reasonable security safeguards.")
    ),
    sec(
      "8. Processing outside India",
      p(
        transfer
          ? `Your personal data may be processed or stored in ${or(str(d, "transferCountries"), "[countries]")}. The DPDP Act allows this except to countries the Central Government restricts by notification (section 16). We apply the same safeguards to data processed abroad.`
          : "We process and store personal data in India."
      )
    ),
    sec(
      "9. How long we keep it",
      p(
        `We keep personal data only as long as needed for the purpose${str(d, "retentionPeriod") ? ` (generally ${str(d, "retentionPeriod").toLowerCase()})` : ""}, or longer where a law requires it. We erase it when you withdraw consent or when the purpose is no longer served, whichever is earlier (section 8(7)). Logs of processing are kept for at least one year, as the DPDP Rules require.`
      )
    ),
    sec(
      "10. How we protect it",
      p("We use reasonable security safeguards to prevent personal data breaches (section 8(5) and Rule 6), including:"),
      ul(security.length ? security : ["[Security measures]"]),
      p("If a personal data breach affects you, we will inform you without delay and also inform the Data Protection Board of India, as Rule 7 requires.")
    ),
  ];
  if (children) {
    out.push(
      sec(
        "11. Children's personal data",
        p("Under the DPDP Act a child is anyone under 18. We process a child's personal data only with verifiable consent of a parent or lawful guardian (section 9(1) and Rule 10). We do not track or behaviourally monitor children or direct targeted advertising at them (section 9(3)), and we do not process their data in a way likely to harm their well-being.")
      )
    );
  }
  const n = children ? 12 : 11;
  out.push(
    sec(`${n}. Your rights`, p("As a Data Principal you have the right to:"), ul(RIGHTS), p(`To use these rights, write to ${c.email}. We may ask for details to verify your identity.`)),
    sec(
      `${n + 1}. Questions and complaints`,
      { t: "fields", rows: [["Contact", c.contactLine.split(": ")[1]], ["Grievances", c.grievanceLine.split(": ")[1]], ["We respond within", c.responseDays]] },
      p(boardLine)
    ),
    sec(`${n + 2}. Changes to this notice`, p("We will update this notice when our practices change and show the new effective date at the top."))
  );
  return out;
}

function consentNotice(c: Ctx): Section[] {
  const { d, org } = c;
  const data = list(d, "dataTypes");
  const purposes = list(d, "purposes");
  const children = str(d, "children") === "Yes";
  const rows = (purposes.length ? purposes : ["[Purpose]"]).map((pp) => [pp, data.length ? data.join(", ") : "[Personal data]", "[Goods, service or use this enables]"]);
  return [
    sec(
      "Notice for your consent",
      p(`${org} asks for your consent to process the personal data listed below for the purposes stated. This notice is given under section 5 of the DPDP Act and Rule 3 of the DPDP Rules, 2025, and can be read on its own.`)
    ),
    sec("1. What we process and why", { t: "table", head: ["Purpose", "Personal data", "What it enables"], rows }),
    sec(
      "2. Your choice",
      p("Giving consent is voluntary. Tick only the purposes you agree to. We will not make a service conditional on consent to data that the service does not need."),
      check((purposes.length ? purposes : ["[Purpose]"]).map((pp) => `I agree to the processing of my personal data for: ${pp}`))
    ),
    sec(
      "3. Withdrawing consent",
      p(`You can withdraw consent at any time, as easily as you gave it: use ${c.website} or write to ${c.email}. We will then stop processing, and make our Data Processors stop, within a reasonable time, unless a law allows us to continue. Withdrawal does not affect processing done before it (section 6(4) to 6(6)).`)
    ),
    sec("4. Your rights", ul(RIGHTS)),
    sec("5. Complaints", p(`${c.grievanceLine}. We respond within ${c.responseDays}.`), p(boardLine)),
    ...(children ? [sec("6. Children", p("For a user under 18, consent must be given by a parent or lawful guardian, verified as Rule 10 requires."))] : []),
    sec("Language", p("You may ask for this notice in English or in any language in the Eighth Schedule to the Constitution of India (section 5(3))."))
  ];
}

function cookiesNotice(c: Ctx): Section[] {
  const { d, org } = c;
  const cats = list(d, "cookieCategories");
  const all = cats.length ? cats : ["Strictly necessary"];
  const desc: Record<string, [string, string]> = {
    "Strictly necessary": ["Needed for the site to work: security, load balancing, saving your cookie choice.", "Always on. No consent needed, as they are required to provide the service you asked for."],
    Preferences: ["Remember your settings, such as language.", "Off until you agree."],
    Analytics: ["Help us understand how the site is used so we can improve it.", "Off until you agree."],
    "Marketing / advertising": ["Used to show and measure relevant advertising, including by third parties.", "Off until you agree."],
  };
  const change = or(str(d, "cookieTool"), "Cookie settings link in the footer");
  return [
    sec("1. About cookies", p(`${org} uses cookies and similar technologies on ${c.website}. Cookies are small files stored on your device. Some collect personal data, such as an online identifier, which the DPDP Act protects.`)),
    sec("2. Cookies we use", { t: "table", head: ["Category", "What they do", "Your choice"], rows: all.map((k) => [k, ...(desc[k] || ["", ""])]) }),
    ...(str(d, "cookieTools") ? [sec("3. Third-party tools", p(`These providers may set cookies through our site: ${str(d, "cookieTools")}. Their own privacy notices apply to their processing.`))] : []),
    sec(
      "Your consent",
      p("When you first visit, we ask you to accept or reject non-essential cookies. Rejecting is as easy as accepting, and nothing non-essential is set before you choose."),
      p(`You can change or withdraw your choice at any time: ${change.toLowerCase()}. You can also delete cookies in your browser settings.`)
    ),
    sec("Contact", p(`${c.contactLine}. ${c.grievanceLine}.`), p(boardLine)),
  ];
}

function dpa(c: Ctx): Section[] {
  const { d, org } = c;
  const proc = or(str(d, "processorName"), "[Processor Name]");
  const data = list(d, "dataTypes");
  const security = list(d, "securityMeasures");
  const hours = or(str(d, "breachHours"), "24 hours");
  const sub = or(str(d, "subProcessing"), "Only with our prior written consent");
  return [
    sec(
      "Parties",
      { t: "fields", rows: [["Data Fiduciary", `${org}, ${c.address}`], ["Data Processor", `${proc}${str(d, "processorAddress") ? `, ${str(d, "processorAddress")}` : ""}`], ["Effective date", formatDate()]] },
      p(`This Data Processing Agreement ("Agreement") forms part of the services agreement between the parties. It is the valid contract required by section 8(2) of the Digital Personal Data Protection Act, 2023 for ${proc} to process personal data on behalf of ${org}.`)
    ),
    sec("1. Definitions", p('"Personal data", "Data Principal", "Data Fiduciary", "Data Processor", "processing" and "personal data breach" have the meanings in section 2 of the DPDP Act.')),
    sec(
      "2. Scope of processing",
      { t: "fields", rows: [["Services", or(str(d, "services"), "[Description of services]")], ["Personal data", data.length ? data.join(", ") : "[Categories of personal data]"], ["Data Principals", "[e.g. customers, employees, website users]"], ["Duration", "For the term of the services agreement"]] }
    ),
    sec(
      "3. Processor obligations",
      p("The Processor shall:"),
      ol([
        `Process personal data only on the documented instructions of ${org} and only for the services, and tell ${org} at once if an instruction appears to breach the law.`,
        "Ensure that everyone authorised to process the data is bound by confidentiality.",
        "Implement reasonable security safeguards at least equal to Rule 6 of the DPDP Rules, 2025, including:",
        "Assist the Data Fiduciary in responding to Data Principal requests under sections 11 to 14 within the timelines the Data Fiduciary sets.",
        "Keep records of processing and logs of access for at least one year, and make them available on request.",
        "Allow audits and inspections by the Data Fiduciary or its auditor on reasonable notice, and answer security questionnaires.",
      ]),
      ul(security.length ? security : ["Encryption, obfuscation or masking", "Access controls", "Logging and monitoring", "Backups for continuity"])
    ),
    sec(
      "4. Sub-processors",
      p(`Sub-processors: ${sub.toLowerCase()}. The Processor shall impose the same data protection obligations on each sub-processor by written contract and remains fully liable for its acts.`)
    ),
    sec(
      "5. Personal data breach",
      p(`The Processor shall notify the Data Fiduciary in writing within ${hours} of becoming aware of a personal data breach, with its nature, extent, timing, location, likely impact and the steps taken. This lets the Data Fiduciary intimate the Data Protection Board and each affected Data Principal without delay, and send the Board its detailed report within 72 hours, as Rule 7 requires.`),
      p("The Processor shall not notify the Board or Data Principals itself unless the law requires it or the Data Fiduciary asks.")
    ),
    sec("6. Transfers outside India", p("The Processor shall not process the personal data outside India, or in a country restricted by the Central Government under section 16, without the Data Fiduciary's prior written approval.")),
    sec(
      "7. Erasure and return",
      p("When the services end, when the Data Fiduciary instructs, or when the Data Fiduciary tells the Processor that consent has been withdrawn or the purpose is served, the Processor shall erase the personal data (and return it if asked) and confirm erasure in writing, unless a law requires retention (section 8(7)(b)).")
    ),
    sec("8. Liability and governing law", p("Each party's liability is as set out in the services agreement. This Agreement is governed by the laws of India, and the courts at [city] have jurisdiction.")),
    sec("Signatures", { t: "table", head: ["", `For ${org}`, `For ${proc}`], rows: [["Name", "", ""], ["Designation", "", ""], ["Signature", "", ""], ["Date", "", ""]] }),
  ];
}

function retentionPolicy(c: Ctx): Section[] {
  const { d, org } = c;
  const v = (k: string, f: string) => or(str(d, k), f);
  const rows = [
    ["Customer and account data", v("retCustomer", "[period]"), "Until the account closes and the purpose ends, then erase unless a law requires longer"],
    ["Employee and HR records", v("retEmployee", "[period]"), "Statutory registers as required by labour laws"],
    ["Financial and tax records", v("retFinancial", "[period]"), "As required by tax and company law (often 8 years)"],
    ["Marketing data", v("retMarketing", "[period]"), "Erase as soon as consent is withdrawn"],
    ["Traffic data and processing logs", v("retLogs", "1 year"), "At least one year (Rules 6 and 8(3))"],
  ].filter((r) => r[1] !== "Not applicable");
  const third = str(d, "thirdSchedule") === "Yes";
  return [
    sec("1. Purpose", p(`This policy sets how long ${org} keeps personal data and how it is erased, so that data is kept only while needed, as section 8(7) of the DPDP Act and Rule 8 of the DPDP Rules, 2025 require.`)),
    sec("2. Scope", p("It covers all personal data in digital form that we process as a Data Fiduciary, in all systems, including data held by our Data Processors.")),
    sec(
      "3. Rules that apply to all data",
      ul([
        "Erase personal data when the Data Principal withdraws consent or when it is reasonable to assume the specified purpose is no longer served, whichever is earlier, unless a law requires retention (section 8(7)(a)).",
        "Make our Data Processors erase the data we gave them at the same time (section 8(7)(b)).",
        "Keep personal data, traffic data and processing logs for at least one year for the purposes in the Seventh Schedule to the Rules, then erase them unless needed longer (Rule 8(3)).",
        "A legal hold (litigation, investigation, regulator request) pauses erasure for the data it covers.",
      ])
    ),
    sec("4. Retention schedule", { t: "table", head: ["Data category", "Retention period", "Notes"], rows }),
    ...(third
      ? [
          sec(
            "5. Inactive users (Third Schedule)",
            p("As a platform covered by the Third Schedule to the DPDP Rules, we erase a user's personal data three years after the user last approached us or exercised their rights, unless a law requires retention."),
            p("At least 48 hours before erasure we tell the user that their data will be erased unless they log in, contact us or exercise their rights (Rule 8(2)).")
          ),
        ]
      : []),
    sec(
      `${third ? 6 : 5}. How data is erased`,
      ol(["Identify records that have reached the end of their period (monthly review).", "Check for legal holds.", "Delete or irreversibly anonymise the data in live systems and in backups on their normal cycle.", "Instruct Data Processors to erase and get written confirmation.", "Record what was erased, when and by whom."])
    ),
    sec(`${third ? 7 : 6}. Responsibilities`, p(`${c.contactLine} owns this policy, reviews it every year and reports exceptions to management. Each department head keeps the schedule accurate for their data.`)),
  ];
}

function breachResponse(c: Ctx): Section[] {
  const { d, org } = c;
  const lead = or(str(d, "incidentLead"), "[Incident response lead]");
  const owner = or(str(d, "boardOwner"), lead);
  return [
    sec(
      "1. Purpose",
      p(`This plan sets how ${org} detects, contains and reports a personal data breach under section 8(6) of the DPDP Act and Rule 7 of the DPDP Rules, 2025.`),
      p('A "personal data breach" is any unauthorised processing or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data that compromises its confidentiality, integrity or availability (section 2(u)).')
    ),
    sec("2. Incident team", { t: "fields", rows: [["Incident lead", lead], ["Report incidents to", or(str(d, "incidentEmail"), c.email)], ["Hotline", or(str(d, "incidentPhone"), "[phone]")], ["Board intimations filed by", owner], ["Privacy contact", c.contactLine.split(": ")[1]]] }),
    sec(
      "3. Timeline",
      { t: "table", head: ["When", "Action", "Owner"], rows: [
        ["Immediately", "Anyone who suspects a breach reports it to the incident team", "All staff"],
        ["First hours", "Contain: isolate systems, revoke access, preserve logs and evidence", lead],
        ["Without delay", "Intimate the Data Protection Board: nature, extent, timing, location and likely impact (Rule 7(2)(a))", owner],
        ["Without delay", "Intimate each affected Data Principal (Rule 7(1)), see section 5", owner],
        ["Within 72 hours of becoming aware", "Send the Board the detailed report (Rule 7(2)(b)), or a longer period the Board allows on written request", owner],
        ["Within 6 hours", "If it is also a cyber security incident under the CERT-In Directions of 28 April 2022, report it to CERT-In", lead],
        ["After closure", "Root-cause review and lessons learned", lead],
      ] }
    ),
    sec(
      "4. Detailed report to the Board (within 72 hours)",
      ul(["Updated and detailed information about the breach", "The broad facts, circumstances and reasons leading to it", "Mitigation measures taken or proposed", "Any findings about the person who caused it", "Remedial measures to prevent it happening again", "A report on the intimations given to affected Data Principals"])
    ),
    sec(
      "5. Message to each affected Data Principal",
      p("Send it in clear and plain language through the person's user account or registered email or phone, covering:"),
      ul(["What happened: nature, extent, timing and location of the breach", "Consequences likely for them", "What we have done and are doing to reduce the harm", "Steps they can take to protect themselves (e.g. change password, watch for phishing)", `Who to contact: ${c.contactLine.split(": ")[1]}`])
    ),
    sec("6. Records", p("Keep a breach register with the date found, description, data and people affected, decisions, intimations sent (with times) and follow-up. Keep logs and evidence for at least one year (Rule 6).")),
    sec("7. Penalty exposure", note("Failing to take reasonable security safeguards can attract a penalty of up to ₹250 crore, and failing to intimate the Board or affected Data Principals up to ₹200 crore (Schedule to the DPDP Act, items 1 and 2).")),
    sec("8. Testing", p("Run a breach drill at least once a year and update this plan afterwards.")),
  ];
}

function dsrProcedure(c: Ctx): Section[] {
  const { d, org } = c;
  const channels = list(d, "requestChannels");
  const days = or(str(d, "rightsDays"), c.responseDays);
  return [
    sec("1. Purpose", p(`This procedure sets how ${org} handles requests from Data Principals under sections 11 to 14 of the DPDP Act and Rule 14 of the DPDP Rules, 2025.`)),
    sec("2. Rights covered", { t: "table", head: ["Right", "What we do", "Law"], rows: [
      ["Access to information", "Give a summary of the personal data and processing, and the other Data Fiduciaries and Processors it was shared with", "Section 11"],
      ["Correction, completion, updating", "Fix or complete inaccurate or incomplete data", "Section 12(2)"],
      ["Erasure", "Erase data no longer needed, unless a law requires us to keep it", "Section 12(3)"],
      ["Grievance redressal", "Answer complaints within the published period", "Section 13, Rule 14(3)"],
      ["Nomination", "Record a nominee who can act if the person dies or becomes incapable", "Section 14, Rule 14(4)"],
      ["Withdraw consent", "Stop processing based on consent, as easily as it was given", "Section 6(4)"],
    ] }),
    sec(
      "3. How people can make a request",
      ul((channels.length ? channels : ["Email"]).map((ch) => (ch === "Email" ? `Email: ${or(str(d, "dpoEmail"), c.email)}` : ch === "Web form" && str(d, "requestUrl") ? `Web form: ${str(d, "requestUrl")}` : ch))),
      p("We publish these means on our website or app, with the identifiers we need (such as customer ID, email or mobile number) to find the person's data (Rule 14(1) and (5)).")
    ),
    sec(
      "4. Steps",
      ol([
        "Log the request in the rights register the day it arrives, with a reference number.",
        "Verify identity using the identifiers already linked to the account. Ask only for what is needed.",
        "Acknowledge the request and tell the person the expected completion date.",
        `Complete the request within ${days}. Grievances must be answered within the period we publish, which must not exceed 90 days (Rule 14(3)).`,
        "Ask our Data Processors to act where they hold the data (for example, erase).",
        "Reply in writing, explain any refusal with the legal reason, and tell the person they may complain to the Data Protection Board.",
        "Close the entry in the register.",
      ])
    ),
    sec("5. Exemptions", p("Some processing is exempt from these rights, for example under section 17. Record the exemption relied on in the register.")),
    sec("6. Contacts", p(`${c.contactLine}. ${c.grievanceLine}.`), p(boardLine)),
  ];
}

function vendorChecklist(c: Ctx): Section[] {
  const { d } = c;
  return [
    sec("Vendor", { t: "fields", rows: [["Vendor name", or(str(d, "vendorName"), "")], ["Service", or(str(d, "vendorService"), "")], ["Internal owner", or(str(d, "vendorOwner"), "")], ["Review date", ""]] }),
    sec("1. Data and purpose", check(["Personal data the vendor will receive is listed and limited to what the service needs", "Purpose of processing is documented", "Data Principals affected are identified (customers, employees, others)", "Children's data involved? If yes, extra safeguards agreed"])),
    sec("2. Contract (section 8(2))", check(["A valid written contract / Data Processing Agreement is signed", "Vendor processes only on our documented instructions", "Confidentiality obligations on vendor staff", "Breach notice to us within an agreed number of hours", "Sub-processors need our approval and the same obligations", "Erasure and return of data when the service ends (section 8(7)(b))", "Audit and information rights for us"])),
    sec("3. Security (Rule 6)", check(["Encryption, masking or tokenisation of personal data", "Access control and least-privilege access", "Logging and monitoring of access, logs kept at least one year", "Backups and continuity plan", "Recent security certification or audit report (e.g. ISO/IEC 27001, SOC 2)", "Vulnerability management and penetration testing"])),
    sec("4. Location and transfers", check(["Where data is stored and processed is known", "No processing in a country restricted under section 16", "Cross-border processing approved by us"])),
    sec("5. Rights and incidents", check(["Vendor can help us answer access, correction and erasure requests", "Vendor has an incident response plan and a named contact", "Vendor reports cyber incidents to CERT-In where required"])),
    sec("6. Decision", { t: "fields", rows: [["Risk rating", "Low / Medium / High"], ["Approved", "Yes / No / With conditions"], ["Conditions", ""], ["Next review", ""], ["Approved by", ""]] }),
  ];
}

// ---------- AI governance documents ----------
interface AiCtx extends Ctx {
  uses: string[];
  tools: string;
  owner: string;
  committee: string;
  personal: boolean;
  eu: boolean;
  review: string;
  highRiskUses: string[];
}
function aiCtx(c: Ctx): AiCtx {
  const uses = list(c.d, "aiUseCases");
  const high = uses.filter((u) => /Hiring|Credit|Monitoring/.test(u));
  return {
    ...c,
    uses,
    tools: or(str(c.d, "approvedTools"), "[list of approved AI tools]"),
    owner: or(str(c.d, "aiOwner"), "[AI governance lead]"),
    committee: or(str(c.d, "aiCommittee"), "[committee members]"),
    personal: str(c.d, "personalDataInAI") !== "No",
    eu: str(c.d, "euExposure") === "Yes",
    review: or(str(c.d, "reviewFrequency"), "Every year").toLowerCase(),
    highRiskUses: high,
  };
}

const aiLaw = (a: AiCtx): Block[] => [
  p("India has no single AI law yet. The rules that apply today include:"),
  ul([
    ...(a.personal ? ["The DPDP Act, 2023 and DPDP Rules, 2025 for any personal data used to train, test or run AI: a lawful ground (consent or a legitimate use), notice, purpose limitation, accuracy where data is used for decisions about people (section 8(3)), security, breach reporting and erasure."] : []),
    "The Information Technology Act, 2000 and the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, including the amendments on synthetically generated information in force from 20 February 2026.",
    "The India AI Governance Guidelines published by MeitY in November 2025, as guidance on principles and governance.",
    "Sector rules where relevant (for example RBI, SEBI or IRDAI expectations for regulated entities), consumer protection, anti-discrimination and copyright law.",
    ...(a.eu ? ["The EU AI Act (Regulation (EU) 2024/1689) for AI systems placed on the EU market or whose output is used in the EU, applying in phases from 2025 to 2027."] : []),
  ]),
];

function aiUsagePolicy(a: AiCtx): Section[] {
  return [
    sec("1. Purpose and scope", p(`This policy sets how employees, contractors and others working for ${a.org} may use artificial intelligence (AI) tools, including generative AI. It applies to all AI tools, whether provided by ${a.org} or available publicly.`)),
    sec("2. Approved tools", p(`Use only these approved tools for work: ${a.tools}. Ask the AI governance lead (${a.owner}) to approve any new tool before use.`)),
    sec("3. Where AI is used", ul(a.uses.length ? a.uses : ["[AI use cases]"])),
    sec(
      "4. Rules for everyone",
      ol([
        "Do not enter personal data, client confidential information, passwords, source code marked confidential or unpublished financial results into any AI tool that is not approved for that data.",
        "Check every AI output for accuracy, bias and copyright before using it. You are responsible for work you submit, whether or not AI helped.",
        "Do not let AI make final decisions about people (hiring, pay, credit, discipline) without meaningful human review.",
        "Label AI-generated content where people could be misled, and never create deceptive deepfakes of real people.",
        "Report AI errors, data leaks or misuse to the AI governance lead at once.",
      ])
    ),
    ...(a.personal ? [sec("5. Personal data", p("Where an AI tool processes personal data, the DPDP Act applies in full: have a lawful ground, tell people in the notice, use the data only for that purpose, keep it secure, and honour access, correction and erasure requests. Check with the privacy contact before using personal data to train or fine-tune a model."))] : []),
    sec(`${a.personal ? 6 : 5}. Legal framework`, ...aiLaw(a)),
    sec(`${a.personal ? 7 : 6}. Breaches of this policy`, p("Breaching this policy may lead to disciplinary action. Review: " + a.review + ".")),
  ];
}

function responsibleAi(a: AiCtx): Section[] {
  return [
    sec("1. Commitment", p(`${a.org} builds, buys and uses AI in a way that is safe, fair, transparent and accountable, and that respects the privacy and rights of the people it affects.`)),
    sec("2. Principles", { t: "table", head: ["Principle", "What it means for us"], rows: [
      ["Human oversight", "People stay in charge. A named owner is accountable for each AI system, and people can review and override its outputs."],
      ["Fairness", "We test for bias against groups of people before launch and while in use, and fix what we find."],
      ["Transparency", "We tell people when they are dealing with AI or AI-made content, and explain significant AI-assisted decisions on request."],
      ["Privacy", "We use personal data in AI only on a lawful ground under the DPDP Act, minimise it, and protect it."],
      ["Safety and security", "We test AI systems for errors, misuse and attacks (such as prompt injection) and monitor them after launch."],
      ["Accountability", "We keep records of our AI systems, assessments and decisions, and review them regularly."],
    ] }),
    sec("3. How we apply the principles", ul(["Every AI system is entered in the AI inventory with its owner, purpose, data and risk level.", "Medium and high-risk systems get an AI risk or impact assessment before launch.", `Systems used for ${a.highRiskUses.length ? a.highRiskUses.join(", ").toLowerCase() : "decisions about people"} need committee approval and ongoing bias monitoring.`, "Vendors of AI systems complete our AI vendor questionnaire."])),
    sec("4. Governance", p(`AI governance lead: ${a.owner}. AI review committee: ${a.committee}. This policy is reviewed ${a.review}.`)),
    sec("5. Legal framework", ...aiLaw(a)),
  ];
}

function aiGovernance(a: AiCtx): Section[] {
  return [
    sec("1. Purpose", p(`This framework sets who decides what about AI at ${a.org}, how AI systems are approved, and how they are monitored.`)),
    sec("2. Roles", { t: "table", head: ["Role", "Who", "Responsibilities"], rows: [
      ["Board / senior management", "Board of Directors", "Sets risk appetite, approves this framework, receives reports"],
      ["AI governance lead", a.owner, "Runs the framework, keeps the inventory, reports to management"],
      ["AI review committee", a.committee, "Approves medium and high-risk systems, reviews incidents"],
      ["System owner", "Named per system", "Accountable for one AI system through its life"],
      ["Privacy contact / DPO", a.contactLine.split(": ")[1], "Checks DPDP compliance where personal data is used"],
    ] }),
    sec("3. AI lifecycle", ol(["Idea: the business owner describes the use case and data.", "Triage: the AI governance lead rates the risk (low, medium, high).", "Assessment: medium and high-risk systems get an AI risk / impact assessment; vendors get the AI vendor questionnaire.", "Approval: low risk by the AI governance lead; medium and high risk by the committee.", "Launch with monitoring: accuracy, bias, drift, incidents and complaints.", "Review: at least " + a.review + ", and after any major change or incident.", "Retire: shut down and erase data no longer needed."])),
    sec("4. Risk levels", { t: "table", head: ["Level", "Examples", "Controls"], rows: [
      ["Low", "Drafting help, internal search, code suggestions", "Approved tool, user training"],
      ["Medium", "Customer chatbots, marketing personalisation, analytics on personal data", "Assessment, notice to users, monitoring"],
      ["High", "Hiring, credit, pricing or eligibility decisions, monitoring of people", "Committee approval, bias testing, human review of decisions, explanation on request"],
    ] }),
    sec("5. Current use", ul(a.uses.length ? a.uses : ["[AI use cases]"])),
    sec("6. Policies under this framework", ul(["AI Usage Policy", "AI Acceptable Use Policy", "Responsible AI Policy", "AI Risk Assessment and AI Impact Assessment templates", "AI Vendor Questionnaire", "Data Breach Response Plan (for AI incidents involving personal data)"])),
    sec("7. Legal framework", ...aiLaw(a)),
  ];
}

function aiRisk(a: AiCtx, impact: boolean): Section[] {
  const d = a.d;
  const sys = or(str(d, "systemName"), "[AI system]");
  const level = or(str(d, "decisionImpact"), "[impact level]");
  const risks = [
    ["Inaccurate or made-up outputs", "", "", "Human review, testing, user warnings"],
    ["Bias against groups of people", "", "", "Bias testing before launch and in use"],
    ["Personal data misuse or leak", "", "", "Lawful ground, minimisation, access control, logging"],
    ["Security attacks (prompt injection, data poisoning)", "", "", "Input filtering, red-teaming, monitoring"],
    ["Lack of transparency", "", "", "Notice to users, explanations on request"],
    ["Over-reliance / no human oversight", "", "", "Named reviewer, override process"],
    ["Copyright or confidentiality issues in outputs", "", "", "Approved data sources, output checks"],
  ];
  return [
    sec("1. System", { t: "fields", rows: [["AI system", sys], ["What it does", or(str(d, "systemPurpose"), "")], ["Built or bought", or(str(d, "systemSource"), "")], ["People affected", or(str(d, "affectedGroups"), "")], ["Effect on people", level], ["Assessment owner", a.owner], ["Date", formatDate()]] }),
    sec("2. Data", check(["Training, testing and input data sources are listed", a.personal ? "Personal data is used: lawful ground under the DPDP Act recorded (consent or legitimate use)" : "No personal data is used (confirmed)", "Data is limited to what the purpose needs", "Data quality and accuracy checked, especially if outputs affect decisions about people (section 8(3))", "Retention and erasure set"])),
    ...(impact
      ? [
          sec("3. Impact on people", { t: "table", head: ["Question", "Answer"], rows: [
            ["Who could be harmed and how?", ""],
            ["Could it treat any group unfairly?", ""],
            ["Can people find out AI was used and get an explanation?", ""],
            ["Can people challenge an outcome and reach a human?", ""],
            ["Effect on children or other vulnerable groups?", ""],
            ["Effect on privacy, including monitoring?", ""],
          ] }),
        ]
      : []),
    sec(`${impact ? 4 : 3}. Risk register`, p("Rate likelihood and impact as Low, Medium or High."), { t: "table", head: ["Risk", "Likelihood", "Impact", "Controls"], rows: risks }),
    sec(`${impact ? 5 : 4}. Human oversight`, check(["A named person reviews outputs before they affect people", "People can override or stop the system", "Staff using it are trained on its limits", "Complaints and errors are logged and reviewed"])),
    sec(`${impact ? 6 : 5}. Decision`, { t: "fields", rows: [["Overall risk", "Low / Medium / High"], ["Decision", "Approve / Approve with conditions / Reject"], ["Conditions", ""], ["Approved by", a.committee], ["Next review", a.review]] }),
    sec(`${impact ? 7 : 6}. Legal framework`, ...aiLaw(a)),
  ];
}

function aiVendorQ(a: AiCtx): Section[] {
  const d = a.d;
  return [
    sec("Vendor", { t: "fields", rows: [["Vendor", or(str(d, "vendorName"), "")], ["AI product or service", or(str(d, "vendorService"), "")], ["Sent by", a.org], ["Date", formatDate()]] }),
    sec("1. The model", { t: "table", head: ["Question", "Vendor answer"], rows: [["Which models does the product use (own or third-party)?", ""], ["What data was the model trained on, and how was it sourced?", ""], ["How do you test accuracy and measure error rates?", ""], ["How do you test and reduce bias?", ""], ["How are model updates communicated to customers?", ""]] }),
    sec("2. Our data", { t: "table", head: ["Question", "Vendor answer"], rows: [
      ["Will our inputs or outputs be used to train your models? Can we opt out?", ""],
      ["Where is our data stored and processed (countries)?", ""],
      ["How long do you keep prompts, files and logs?", ""],
      ["Which sub-processors receive our data?", ""],
      ...(str(d, "personalDataInAI") !== "No" ? [["Will you sign a Data Processing Agreement meeting section 8(2) of the DPDP Act and Rule 6?", ""], ["How will you help us answer access, correction and erasure requests?", ""]] : []),
    ] }),
    sec("3. Security", { t: "table", head: ["Question", "Vendor answer"], rows: [["Certifications (e.g. ISO/IEC 27001, ISO/IEC 42001, SOC 2)?", ""], ["Protection against prompt injection and data leakage?", ""], ["Encryption at rest and in transit?", ""], ["Breach notice period to customers?", ""]] }),
    sec("4. Transparency and control", { t: "table", head: ["Question", "Vendor answer"], rows: [["Can outputs be explained or traced to sources?", ""], ["Are AI-generated outputs labelled?", ""], ["What human oversight features exist (review, override, logs)?", ""], ["Which laws do you comply with (DPDP Act, IT Rules, EU AI Act)?", ""]] }),
    sec("5. Our assessment", { t: "fields", rows: [["Risk rating", "Low / Medium / High"], ["Decision", "Approve / Approve with conditions / Reject"], ["Reviewed by", a.owner]] }),
  ];
}

function aiAcceptableUse(a: AiCtx): Section[] {
  return [
    sec("1. Who this applies to", p(`Everyone who uses AI tools for ${a.org}: employees, interns, contractors and consultants.`)),
    sec("2. You may", ul([`Use approved tools (${a.tools}) for drafting, summarising, research, coding help and analysis.`, "Use AI to speed up work, as long as you check the result.", "Ask the AI governance lead to approve new tools or uses."])),
    sec("3. You must not", ul(["Put personal data, client confidential information, trade secrets, credentials or unreleased financials into unapproved tools.", "Use AI to make final decisions about people without human review.", "Present AI output as checked fact without verifying it.", "Create deceptive content, deepfakes of real people, or content that infringes copyright.", "Use AI to monitor colleagues or customers without approval.", "Try to bypass a tool's safety controls."])),
    sec("4. Always", ol(["Check accuracy, bias and sources.", "Label AI-generated content where people could be misled.", "Keep a record when AI materially shaped a deliverable for a client.", `Report problems to ${a.owner}.`])),
    ...(a.personal ? [sec("5. Personal data", p("Personal data may be used with AI only in approved tools and for purposes covered by our privacy notice and the DPDP Act."))] : []),
    sec(`${a.personal ? 6 : 5}. Acknowledgement`, { t: "fields", rows: [["Name", ""], ["Signature", ""], ["Date", ""]] }),
  ];
}

// ---------- entry point ----------
const TITLES: Record<string, string> = {
  "privacy-notice": "Privacy Notice",
  "consent-notice": "Consent Notice",
  "cookies-notice": "Cookies Notice",
  dpa: "Data Processing Agreement",
  "retention-policy": "Data Retention Policy",
  "breach-response": "Personal Data Breach Response Plan",
  "dsr-procedure": "Data Principal Rights Procedure",
  "vendor-checklist": "Vendor Data Processing Checklist",
  "ai-usage-policy": "AI Usage Policy",
  "responsible-ai-policy": "Responsible AI Policy",
  "ai-governance-framework": "AI Governance Framework",
  "ai-risk-assessment": "AI Risk Assessment",
  "ai-vendor-questionnaire": "AI Vendor Questionnaire",
  "ai-acceptable-use": "AI Acceptable Use Policy",
  "ai-impact-assessment": "AI Impact Assessment",
};

export function buildDocument(toolId: string, data: FormData): GeneratedDoc {
  const tool = getTool(toolId) ?? getTool("privacy-notice")!;
  const c = ctx(data);
  let sections: Section[];
  switch (tool.id) {
    case "consent-notice": sections = consentNotice(c); break;
    case "cookies-notice": sections = cookiesNotice(c); break;
    case "dpa": sections = dpa(c); break;
    case "retention-policy": sections = retentionPolicy(c); break;
    case "breach-response": sections = breachResponse(c); break;
    case "dsr-procedure": sections = dsrProcedure(c); break;
    case "vendor-checklist": sections = vendorChecklist(c); break;
    case "ai-usage-policy": sections = aiUsagePolicy(aiCtx(c)); break;
    case "responsible-ai-policy": sections = responsibleAi(aiCtx(c)); break;
    case "ai-governance-framework": sections = aiGovernance(aiCtx(c)); break;
    case "ai-risk-assessment": sections = aiRisk(aiCtx(c), false); break;
    case "ai-impact-assessment": sections = aiRisk(aiCtx(c), true); break;
    case "ai-vendor-questionnaire": sections = aiVendorQ(aiCtx(c)); break;
    case "ai-acceptable-use": sections = aiAcceptableUse(aiCtx(c)); break;
    default: sections = privacyNotice(c);
  }
  // internal documents carry a note on when the law applies; public notices do not
  if (["dpa", "retention-policy", "breach-response", "dsr-procedure"].includes(tool.id)) sections.push(sec("Commencement", note(COMMENCEMENT)));
  return {
    title: TITLES[tool.id],
    org: c.org,
    meta: [
      ["Organisation", c.org],
      ["Effective date", formatDate()],
      ["Version", "1.0"],
    ],
    sections,
  };
}

export const DISCLAIMER =
  "Generated with the Legal Galaxy Document Generator (dpdpa.businezexcellence.com) by BusinezExcellence StartX LLP. This is a template for information only and is not legal advice. Review it with a qualified professional before use.";
