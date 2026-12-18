// data/insight-content/consent-management-platform-dpdp-part5.ts
// Part 5: sector requirements, worked example, common mistakes, myths, 90-day plan, checklist, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns · 4 TRAI 2025).
import { cite, table, checklist, steps } from "../guide-content/html";

export const CMP_PART_5 = `
<h2 id="sectors">Sector requirements</h2>
${table(
  ["Sector", "Extra CMP needs"],
  [
    ["Banks, NBFCs and insurers", "India hosting; assisted capture in branches and through agents; strict separation between service consents and cross-sell; audit-ready exports for regulators and the Board"],
    ["E-commerce and D2C", "High-volume web and app capture; tight integration with messaging and ad platforms; festive-season scale"],
    ["Healthcare", "Clear separation of treatment communications from marketing; strong access control over consent histories that reveal health relationships"],
    ["EdTech", "Age gate, parental consent under Rule 10, blocking of prohibited purposes for children"],
    ["Telecom and media", "Large subscriber bases, multiple apps and brands, TRAI preference alignment for calls and SMS"],
    ["B2B SaaS", "Consent for marketing to named business contacts; product analytics choices; customer-configurable consent when acting as a processor"],
  ],
  "Sector-specific needs"
)}

<h2 id="worked-example">Worked example: an NBFC selects a CMP</h2>
<p>A mid-sized NBFC with 15 lakh customers, a lending app, a website, 200 branches and a call centre needed a CMP before May 2027. It listed 11 consent-based purposes, three languages beyond English, and 14 downstream systems.</p>
${table(
  ["Criterion (weight)", "Vendor A — global cookie CMP", "Vendor B — privacy suite", "Vendor C — India-focused platform"],
  [
    ["Channels incl. branches and call centre (20%)", "2", "3", "5"],
    ["Integrations and propagation (15%)", "4", "4", "3"],
    ["Records and proof (15%)", "3", "5", "4"],
    ["Indian languages (10%)", "2", "3", "5"],
    ["Security and India hosting (15%)", "3", "4", "4"],
    ["Consent Manager readiness (5%)", "1", "2", "4"],
    ["Design and administration (10%)", "4", "4", "4"],
    ["Commercials and exit (10%)", "3", "2", "4"],
    ["Weighted score (out of 5)", "2.8", "3.7", "4.1"],
  ],
  "Illustrative scoring after the pilot"
)}
<p class="lg-source-note">An illustrative composite; vendor names withheld deliberately. Scores are 0–5 per criterion.</p>
<p>The NBFC chose Vendor C, but negotiated two contract changes after the pilot: a 24-hour breach notice commitment and a full event-level export format tested before signing. It built its own connector to its loan management system, where no ready connector existed.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li><strong>Buying before mapping purposes.</strong> Without a purpose list, configuration becomes guesswork and notices do not match processing.</li>
  <li><strong>Treating the banner as the project.</strong> Most of the work is integrations and propagation.</li>
  <li><strong>Asking for consent where you do not rely on it.</strong> Consent screens for order processing mislead people and complicate records.</li>
  <li><strong>Ignoring offline channels.</strong> Branch and call-centre consents end up in spreadsheets, outside the system.</li>
  <li><strong>Importing legacy data as "consented".</strong> Pre-ticked and bundled consents do not meet section 6.${cite(1)}</li>
  <li><strong>Copying vendor templates.</strong> Defaults built for other markets may include dark patterns.${cite(3)}</li>
  <li><strong>No owner.</strong> Purposes and integrations drift as the business changes.</li>
</ul>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Our CMP vendor makes us compliant.\"", "The Data Fiduciary stays responsible under section 8(1). The CMP is a tool."],
    ["\"A cookie banner covers DPDP consent.\"", "DPDP consent covers every consent-based purpose in every channel."],
    ["\"We need consent for everything.\"", "Section 7 legitimate uses, such as processing an order the customer placed, do not need consent."],
    ["\"Current state is enough proof.\"", "Section 6(10) needs proof of the notice and consent, which means event history and notice versions."],
    ["\"A CMP is a Consent Manager.\"", "Consent Managers are registered with the Board and act for individuals."],
  ],
  "CMP myths"
)}

<h2 id="plan">A 90-day plan</h2>
${steps([
  { title: "Days 1–15: requirements", body: "List consent-based purposes, channels, languages, children's use and downstream systems. Decide the data model." },
  { title: "Days 16–30: shortlist and RFP", body: "Shortlist three vendors (or confirm a build plan); send the RFP questions; check security and hosting." },
  { title: "Days 31–50: pilot", body: "Run the pilot test script with each vendor; score using the weighted matrix." },
  { title: "Days 51–60: contract", body: "Negotiate processing terms, breach notice, hosting, availability and exit export." },
  { title: "Days 61–80: implement", body: "Configure purposes and notices; connect capture points; build propagation; migrate legacy consents." },
  { title: "Days 81–90: test and launch", body: "Run pre-launch tests; send section 5(2) notices; launch; start monthly monitoring." },
])}

<h2 id="checklist">CMP readiness checklist</h2>
${checklist([
  "Purpose taxonomy approved and mapped to notices",
  "All channels writing consent events to one store",
  "Notices versioned in every language used",
  "Parental consent flow for under-18s where relevant",
  "Withdrawals reaching every downstream system with acknowledgement",
  "Legacy consents triaged; section 5(2) notices sent",
  "Vendor contract with processing, security, breach and exit terms",
  "Defaults set to no consent on failure",
  "Monthly monitoring and a named owner",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>A DPDP-ready CMP covers every consent-based purpose and channel, not just website cookies.</li>
  <li>Design the purpose list and data model before choosing a tool; keep records as events with notice versions.</li>
  <li>Score vendors after a pilot of your own scenarios — especially withdrawal, languages and assisted channels.</li>
  <li>Contract for security, fast breach notice, hosting and a tested full export at exit.</li>
  <li>Make the CMP the single source of truth and default to "no consent" when in doubt.</li>
</ul>
<p>Related: <a href="/insight/consent-managers-india">Consent Managers in India</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a>, <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>, <a href="/dpdpa-act/section-6">Section 6 — consent</a>, <a href="/dpdp-rules/rule-3">Rule 3 — notice</a>, <a href="/dpdp-rules/rule-4">Rule 4 — Consent Manager registration</a> and our free <a href="/consent-notice">consent notice builder</a>.</p>
`;
