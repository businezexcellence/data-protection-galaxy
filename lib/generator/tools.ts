// lib/generator/tools.ts
// The 15 documents and the questions each one asks. Every tool asks only what its document uses.

import type { StepDef, ToolDef } from "./types";

export const TOOLS: ToolDef[] = [
  // ---- privacy ----
  { id: "privacy-notice", group: "privacy", label: "Privacy Notice/Policy", desc: "A DPDP Act privacy policy for your website or app", steps: ["organisation", "data", "sharing", "contacts", "security", "review"] },
  { id: "consent-notice", group: "privacy", label: "Consent Notice", desc: "A stand-alone notice for collecting consent (section 5 and Rule 3)", steps: ["organisation", "data", "contacts", "review"] },
  { id: "cookies-notice", group: "privacy", label: "Cookies Notice", desc: "A cookie notice with consent choices for non-essential cookies", steps: ["organisation", "cookies", "contacts", "review"] },
  { id: "dpa", group: "privacy", label: "Data Processing Agreement", desc: "A contract with a vendor that processes personal data for you (section 8(2))", steps: ["organisation", "processor", "data", "security", "review"] },
  { id: "retention-policy", group: "privacy", label: "Data Retention Policy", desc: "Retention periods and erasure rules (section 8(7) and Rule 8)", steps: ["organisation", "retention", "contacts", "review"] },
  { id: "breach-response", group: "privacy", label: "Data Breach Response Template", desc: "An incident response plan with Rule 7 intimation steps", steps: ["organisation", "breach", "contacts", "review"] },
  { id: "dsr-procedure", group: "privacy", label: "Data Subject Rights Procedure", desc: "How you handle Data Principal rights requests (sections 11–14, Rule 14)", steps: ["organisation", "rights", "contacts", "review"] },
  { id: "vendor-checklist", group: "privacy", label: "Vendor Data Processing Checklist", desc: "A due-diligence checklist for vendors that handle personal data", steps: ["organisation", "vendor", "review"] },
  // ---- AI governance ----
  { id: "ai-usage-policy", group: "ai", label: "AI Usage Policy", desc: "An internal policy on how staff may use AI tools", steps: ["organisation", "ai", "review"] },
  { id: "responsible-ai-policy", group: "ai", label: "Responsible AI Policy", desc: "Principles and controls for building and buying AI responsibly", steps: ["organisation", "ai", "review"] },
  { id: "ai-governance-framework", group: "ai", label: "AI Governance Framework", desc: "Roles, approvals, inventory and review cycle for AI systems", steps: ["organisation", "ai", "review"] },
  { id: "ai-risk-assessment", group: "ai", label: "AI Risk Assessment", desc: "A risk assessment for one AI system", steps: ["organisation", "ai", "aisystem", "review"] },
  { id: "ai-vendor-questionnaire", group: "ai", label: "AI Vendor Questionnaire", desc: "Questions to send to an AI provider before you buy", steps: ["organisation", "aivendor", "review"] },
  { id: "ai-acceptable-use", group: "ai", label: "AI Acceptable Use Policy", desc: "Clear do's and don'ts for using AI tools at work", steps: ["organisation", "ai", "review"] },
  { id: "ai-impact-assessment", group: "ai", label: "AI Impact Assessment", desc: "An impact assessment for people affected by an AI system", steps: ["organisation", "ai", "aisystem", "review"] },
];

const RESPONSE_DAYS = ["7 days", "15 days", "30 days", "45 days", "60 days", "90 days"];
const PERIODS = ["Not applicable", "6 months", "1 year", "2 years", "3 years", "5 years", "7 years", "8 years", "10 years", "Until the purpose is served"];

export const STEPS: Record<string, StepDef> = {
  organisation: {
    id: "organisation",
    title: "Organisation details",
    description: "Who is publishing this document",
    fields: [
      { id: "orgName", label: "Organisation name", type: "text", required: true, placeholder: "ABC Private Limited" },
      { id: "email", label: "Contact email", type: "email", required: true, placeholder: "privacy@company.com" },
      { id: "website", label: "Website or app link", type: "url", placeholder: "https://www.company.com" },
      { id: "address", label: "Registered address", type: "textarea", placeholder: "Full registered address" },
      { id: "industry", label: "Industry", type: "select", options: ["Technology", "Healthcare", "Finance", "E-Commerce", "Education", "Manufacturing", "Consulting", "Other"] },
    ],
  },
  data: {
    id: "data",
    title: "Personal data",
    description: "What you collect, how and why",
    fields: [
      { id: "dataTypes", label: "Personal data collected", type: "checkbox-group", required: true, options: ["Name", "Email Address", "Phone Number", "Physical Address", "Financial Data", "Identity Documents", "Location Data", "Biometric Data", "Health Data", "Employment Data", "Browsing Data"] },
      { id: "collectionMethods", label: "How it is collected", type: "checkbox-group", required: true, options: ["Website Forms", "Mobile Application", "Offline / In-Person", "Third-Party Sources", "Cookies & Tracking", "API / Integration"] },
      { id: "purposes", label: "Purposes of processing", type: "checkbox-group", required: true, options: ["Service Delivery", "Account Management", "Payment Processing", "Communication & Support", "Marketing & Promotions", "Analytics & Improvement", "Legal Compliance", "Employment / HR"] },
      { id: "children", label: "Do you process personal data of children (under 18)?", type: "radio", required: true, options: ["No", "Yes"] },
    ],
  },
  sharing: {
    id: "sharing",
    title: "Sharing and transfers",
    description: "Who receives the data",
    fields: [
      { id: "thirdParties", label: "Shared with", type: "checkbox-group", options: ["Cloud Service Providers", "Payment Processors", "Analytics Providers", "Marketing Platforms", "Legal / Regulatory Bodies", "Group Companies"] },
      { id: "transferOutsideIndia", label: "Is personal data processed or stored outside India?", type: "radio", required: true, options: ["No", "Yes"] },
      { id: "transferCountries", label: "Countries", type: "text", placeholder: "e.g. USA, Singapore", showIf: { field: "transferOutsideIndia", equals: "Yes" } },
    ],
  },
  contacts: {
    id: "contacts",
    title: "Contacts and grievances",
    description: "Who answers questions and complaints",
    fields: [
      { id: "sdf", label: "Has the Government notified you as a Significant Data Fiduciary?", type: "radio", options: ["No", "Yes", "Not sure"], help: "Only Significant Data Fiduciaries must appoint a Data Protection Officer (section 10). Others publish a contact person (section 8(9))." },
      { id: "dpoName", label: "Data Protection Officer or privacy contact person", type: "text", placeholder: "Full name" },
      { id: "dpoEmail", label: "Their email", type: "email", placeholder: "privacy@company.com" },
      { id: "grievanceName", label: "Grievance officer", type: "text", placeholder: "Full name" },
      { id: "grievanceEmail", label: "Grievance email", type: "email", placeholder: "grievance@company.com" },
      { id: "responseDays", label: "You will respond to grievances within", type: "select", options: RESPONSE_DAYS, help: "Rule 14(3): publish this period. It must be reasonable and not more than 90 days." },
    ],
  },
  security: {
    id: "security",
    title: "Security and retention",
    description: "How you protect and keep data",
    fields: [
      { id: "securityMeasures", label: "Security measures in place", type: "checkbox-group", required: true, options: ["Encryption (at rest & in transit)", "Access Controls & RBAC", "Logging & Monitoring", "Regular Security Audits", "Employee Training", "Incident Response Plan", "Data Backup & Recovery"] },
      { id: "retentionPeriod", label: "General retention period", type: "select", options: ["1 Year", "2 Years", "3 Years", "5 Years", "7 Years", "10 Years", "Until the purpose is served"] },
    ],
  },
  cookies: {
    id: "cookies",
    title: "Cookies",
    description: "Which cookies your site uses",
    fields: [
      { id: "cookieCategories", label: "Cookie categories used", type: "checkbox-group", required: true, options: ["Strictly necessary", "Preferences", "Analytics", "Marketing / advertising"] },
      { id: "cookieTools", label: "Main third-party tools that set cookies", type: "text", placeholder: "e.g. Google Analytics, Meta Pixel" },
      { id: "cookieTool", label: "How visitors change their choice", type: "select", options: ["Cookie settings link in the footer", "Floating cookie settings button", "Browser settings only"] },
    ],
  },
  processor: {
    id: "processor",
    title: "The processor",
    description: "The vendor that will process data for you",
    fields: [
      { id: "processorName", label: "Processor (vendor) name", type: "text", required: true, placeholder: "XYZ Technologies Pvt. Ltd." },
      { id: "processorAddress", label: "Processor address", type: "textarea" },
      { id: "services", label: "Services the processor provides", type: "textarea", required: true, placeholder: "e.g. cloud hosting of our customer database and email delivery" },
      { id: "breachHours", label: "Processor must tell you about a breach within", type: "select", options: ["12 hours", "24 hours", "48 hours"] },
      { id: "subProcessing", label: "Sub-processors", type: "radio", options: ["Only with our prior written consent", "Allowed with 30 days' prior notice and a right to object"] },
    ],
  },
  retention: {
    id: "retention",
    title: "Retention periods",
    description: "How long each kind of data is kept",
    fields: [
      { id: "retCustomer", label: "Customer and account data", type: "select", options: PERIODS },
      { id: "retEmployee", label: "Employee and HR records", type: "select", options: PERIODS },
      { id: "retFinancial", label: "Financial and tax records", type: "select", options: PERIODS, help: "Tax and company laws often require 8 years (e.g. books of account). Check what applies to you." },
      { id: "retMarketing", label: "Marketing data", type: "select", options: PERIODS },
      { id: "retLogs", label: "Traffic data and processing logs", type: "select", options: ["1 year", "2 years", "3 years"], help: "Rules 6 and 8(3): keep logs for at least one year." },
      { id: "thirdSchedule", label: "Are you an e-commerce or social media platform with 2 crore+ users, or an online gaming platform with 50 lakh+ users in India?", type: "radio", options: ["No", "Yes"] },
    ],
  },
  breach: {
    id: "breach",
    title: "Incident team",
    description: "Who runs the response",
    fields: [
      { id: "incidentLead", label: "Incident response lead", type: "text", required: true, placeholder: "Name and role" },
      { id: "incidentEmail", label: "Incident reporting email", type: "email", placeholder: "security@company.com" },
      { id: "incidentPhone", label: "Incident hotline", type: "text", placeholder: "+91 ..." },
      { id: "boardOwner", label: "Person who files intimations with the Data Protection Board", type: "text", placeholder: "Name and role" },
    ],
  },
  rights: {
    id: "rights",
    title: "Rights requests",
    description: "How people reach you",
    fields: [
      { id: "requestChannels", label: "Ways to make a request", type: "checkbox-group", required: true, options: ["Email", "Web form", "In-app option", "Post / in person"] },
      { id: "requestUrl", label: "Link to the request form (if any)", type: "url", placeholder: "https://www.company.com/privacy-request" },
      { id: "rightsDays", label: "You will complete a request within", type: "select", options: RESPONSE_DAYS },
    ],
  },
  vendor: {
    id: "vendor",
    title: "The vendor",
    description: "Optional details to pre-fill the checklist",
    fields: [
      { id: "vendorName", label: "Vendor name", type: "text" },
      { id: "vendorService", label: "Service provided", type: "text", placeholder: "e.g. payroll processing" },
      { id: "vendorOwner", label: "Internal owner of this vendor", type: "text" },
    ],
  },
  ai: {
    id: "ai",
    title: "AI use",
    description: "How your organisation uses AI",
    fields: [
      { id: "aiUseCases", label: "Where AI is used", type: "checkbox-group", required: true, options: ["Content and document drafting", "Customer support chatbots", "Code generation", "Analytics and forecasting", "Marketing personalisation", "Hiring and HR decisions", "Credit, pricing or eligibility decisions", "Monitoring or surveillance"] },
      { id: "approvedTools", label: "Approved AI tools", type: "text", placeholder: "e.g. Microsoft Copilot (enterprise), ChatGPT Enterprise" },
      { id: "aiOwner", label: "AI governance lead", type: "text", placeholder: "Name and role" },
      { id: "aiCommittee", label: "AI review committee members", type: "text", placeholder: "e.g. CTO, Legal head, DPO, CISO" },
      { id: "personalDataInAI", label: "Do AI systems process personal data?", type: "radio", required: true, options: ["Yes", "No"] },
      { id: "euExposure", label: "Do you offer AI-enabled products to people in the EU?", type: "radio", options: ["No", "Yes"] },
      { id: "reviewFrequency", label: "Review this document", type: "select", options: ["Every 6 months", "Every year"] },
    ],
  },
  aisystem: {
    id: "aisystem",
    title: "The AI system",
    description: "The system you are assessing",
    fields: [
      { id: "systemName", label: "AI system name", type: "text", required: true, placeholder: "e.g. Resume screening model" },
      { id: "systemPurpose", label: "What it does", type: "textarea", required: true, placeholder: "e.g. ranks job applications for recruiters" },
      { id: "systemSource", label: "Built or bought", type: "radio", options: ["Built in-house", "Bought from a vendor", "Vendor model, customised by us"] },
      { id: "affectedGroups", label: "People affected", type: "text", placeholder: "e.g. job applicants" },
      { id: "decisionImpact", label: "Effect of its outputs on people", type: "select", options: ["Low: internal help, no decisions about people", "Medium: informs decisions about people", "High: decides or strongly shapes decisions about people"] },
    ],
  },
  aivendor: {
    id: "aivendor",
    title: "The AI vendor",
    description: "Optional details to pre-fill the questionnaire",
    fields: [
      { id: "vendorName", label: "Vendor name", type: "text" },
      { id: "vendorService", label: "AI product or service", type: "text", placeholder: "e.g. AI customer support agent" },
      { id: "personalDataInAI", label: "Will the vendor receive personal data?", type: "radio", options: ["Yes", "No"] },
    ],
  },
  review: { id: "review", title: "Review and download", description: "Check the preview, then download", fields: [] },
};

export const getTool = (id: string | null | undefined) => TOOLS.find((t) => t.id === id);
