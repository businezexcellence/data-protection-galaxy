import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import HomePhoto from "@/components/home/HomePhoto";
import { scorecardPhotos } from "@/data/scorecard-visuals";

export const metadata: Metadata = {
  title: "DPDPA Readiness Assessment: Free DPDP Scorecard",
  description:
  "Free DPDPA compliance assessment: answer 13 questions and get a readiness score with recommendations for your organisation. No signup needed.",
  alternates: { canonical: "/scorecard" },
};

const AREAS = [
  "Data collection",
  "Consent",
  "Security measures",
  "Breach response",
  "Individual rights",
  "Retention and deletion",
  "Children\u2019s data",
  "Grievance redressal",
  "Privacy policies",
  "Third-party sharing",
  "Cross-border transfer",
  "Significant Data Fiduciary requirements",
  "Staff training",
];

const FAQS = [
  {
    q: "What is a DPDPA readiness assessment?",
    a: "It is a quick self-check of how prepared your organisation is for India\u2019s Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. This scorecard asks 13 questions across the main areas of the law and gives an overall readiness score, a score for each area and practical next steps.",
  },
  {
    q: "How is the readiness score calculated?",
    a: "Each answer is scored and combined into an overall percentage and a score for each area. A score of 80% or more is shown as low risk, 50\u201379% as medium risk and below 50% as high risk. The score is a guide to where to focus, not a legal opinion or a certificate of compliance.",
  },
  {
    q: "When do the DPDP Act obligations apply?",
    a: "The DPDP Rules, 2025 were notified on 13 November 2025. Most Data Fiduciary obligations \u2014 notice and consent, security safeguards, breach intimation, rights handling and retention \u2014 apply from 13 May 2027, so now is the time to close gaps.",
  },
  {
    q: "Is the assessment free, and do I need to sign up?",
    a: "Yes, it is free and you can complete it without signing up.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ScorecardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <JsonLd data={faqSchema} />
      {/* Server-rendered explainer under the tool, so search engines and readers get context. */}
      <section aria-labelledby="about-assessment" className="relative px-4 pb-24">
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-black/40 backdrop-blur p-6 md:p-10 text-gray-300 overflow-hidden">
          <HomePhoto photo={scorecardPhotos.about} width={1200} className="-mx-6 -mt-6 md:-mx-10 md:-mt-10 mb-8 h-56 md:h-72 border-b border-white/10" />
          <h2 id="about-assessment" className="text-2xl md:text-3xl font-bold text-white mb-4">
            About this DPDPA readiness assessment
          </h2>
          <p className="mb-4">
            This free DPDP compliance scorecard helps businesses, startups and DPOs check how ready they are for India&rsquo;s{" "}
            <Link href="/provisions#all-sections" className="text-cyan-300 hover:underline">Digital Personal Data Protection Act, 2023</Link>{" "}
            and the{" "}
            <Link href="/dpdp-rules" className="text-cyan-300 hover:underline">DPDP Rules, 2025</Link>. Answer 13 questions and
            you get an overall readiness score, a score for each area, and the gaps to fix first.
          </p>
          <h3 className="text-xl font-semibold text-white mt-6 mb-3">What the assessment covers</h3>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 list-disc pl-5 mb-4">
            {AREAS.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <h3 className="text-xl font-semibold text-white mt-6 mb-3">How to use your result</h3>
          <ol className="list-decimal pl-5 space-y-1 mb-4">
            <li>Start with the areas marked high risk (below 50%).</li>
            <li>
              Map your personal data and processing activities first &mdash; see our guide to{" "}
              <Link href="/insight/ropa-under-dpdp-act" className="text-cyan-300 hover:underline">ROPA under the DPDP Act</Link>.
            </li>
            <li>
              Fix notices and consent &mdash; see{" "}
              <Link href="/insight/consent-management-platform-dpdp" className="text-cyan-300 hover:underline">choosing a consent management platform</Link>.
            </li>
            <li>
              Prepare for breaches &mdash; see{" "}
              <Link href="/insight/data-breach-response-dpdp" className="text-cyan-300 hover:underline">data breach response under the DPDP Act</Link>{" "}
              and <Link href="/dpdp-rules/rule-7" className="text-cyan-300 hover:underline">Rule 7</Link>.
            </li>
            <li>
              Train your team with the free{" "}
              <Link href="/certificate-course" className="text-cyan-300 hover:underline">DPDP Act certificate course</Link>.
            </li>
          </ol>
          <h3 className="text-xl font-semibold text-white mt-6 mb-3">Frequently asked questions</h3>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q}>
                <h4 className="font-semibold text-white">{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-6">
            General information only, not legal advice. Penalties under the Schedule to the DPDP Act go up to &#8377;250 crore per
            breach category; see <Link href="/penalties" className="text-cyan-400 hover:underline">DPDP penalties</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
