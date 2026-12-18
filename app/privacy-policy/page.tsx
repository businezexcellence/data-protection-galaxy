import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

const PP_DESCRIPTION =
  "How Legal Galaxy (Businezexcellence StartX LLP) collects, uses and protects personal data under the DPDP Act 2023, and how to exercise your rights.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: PP_DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    title: "Privacy Policy | Legal Galaxy",
    description: PP_DESCRIPTION,
    url: "/privacy-policy",
    siteName: "Legal Galaxy",
    locale: "en_IN",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Legal Galaxy" }],
  },
};

const sections = [
  {
    title: "1. Introduction",
    content: (
      <p>
        Legal Galaxy, operated by Businezexcellence StartX LLP ("we", "our",
        or "us"), provides privacy, data protection and AI governance
        information and tools through{" "}
        <a href={SITE_URL} className="text-cyan-400 underline">{SITE_URL}</a>.        This policy explains how we collect, use, disclose, retain and protect
        personal data when you visit our website, contact us or use our
        services. Our processing is subject to applicable data protection
        law, including the Digital Personal Data Protection Act, 2023 and
        the DPDP Rules, 2025, to the extent in force and applicable.
      </p>
    ),
  },
  {
    title: "2. Personal Data We Collect and Why",
    content: (
      <>
        <p>
          We seek to collect only the personal data reasonably required for
          the purposes described below. The information collected depends on
          the features you use and the information you choose to provide.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <strong>Contact and identity information:</strong> Name, email
            address, phone number and company name, where provided. We use
            these details to respond to inquiries, arrange consultations,
            provide requested services and communicate about your request.
          </li>
          <li>
            <strong>Professional information:</strong> Job title, industry
            and company size, where provided. We use this information to
            understand your organisation's requirements and tailor relevant
            compliance or governance assistance.
          </li>
          <li>
            <strong>Website and technical information:</strong> Browser and
            device information, IP address, pages visited and diagnostic
            events, where collected. We use this information for website
            security, troubleshooting and, only where permitted and consented
            to when required, website analytics.
          </li>
          <li>
            <strong>Communications and requests:</strong> Messages and
            information you send us. We use them to answer questions, handle
            service requests and grievances, and maintain relevant records.
          </li>
          <li>
            <strong>Inbound email replies:</strong> If you reply to an email we
            send you (for example, a contact response, a generated document, or
            an assessment report), we process the content of your reply —
            including sender address, subject line, message body, and any
            attachments you include — to respond to your query. Inbound email
            is processed through Resend Inbound and may be retained in our
            email service provider's systems and our internal records for
            support, audit and legal purposes.
          </li>
          <li>
            <strong>Assessment and tool inputs:</strong> Information you
            choose to enter into an assessment or other tool. We use it to
            deliver the requested result and operate that feature.
          </li>
          <li>
            <strong>Examination and certification data:</strong> Where you
            take our certification exam, we collect your name, email address,
            exam score, and pass/fail status to issue your certificate and to
            verify completion when needed. Certificate identifiers are
            generated server-side.
          </li>
          <li>
            <strong>Local browser storage (course progress and certificate
            data):</strong> Our certificate course stores your lesson progress
            and certificate details in your browser's <code>localStorage</code>.
            This data remains on your device and is not transmitted to our
            servers for the course feature. You can clear it at any time through
            your browser settings.
          </li>
        </ul>
        <p className="mt-3">
          Please avoid entering unnecessary personal or sensitive information
          into website forms or tools. The information requested by a feature
          should be explained when you use that feature.
        </p>
      </>
    ),
  },
  {
    title: "3. Consent and How to Withdraw It",
    content: (
      <>
        <p>
          Where consent is the basis for processing, we seek it through a
          standalone{" "}
          <Link href="/consent-notice" className="text-cyan-400 underline">
            Consent Notice
          </Link>{" "}
          before the relevant processing begins. The notice explains the
          personal data involved, the specific purpose of processing, the
          retention period, and how you can exercise your choices, including
          withdrawal of consent.
        </p>
        <p className="mt-3">
          Submitting an inquiry form does not, by itself, mean that you have
          consented to unrelated marketing or optional analytics. Each purpose
          requires its own consent where applicable.
        </p>
        <p className="mt-3">
          Where our website uses optional analytics cookies, you can accept or
          reject them through the cookie banner. You can reopen Cookie Settings
          using the control displayed on the website and change your choice.
          Optional analytics do not load before the required consent has been
          obtained.
        </p>
        <p className="mt-3">You may withdraw consent at any time by:</p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            Emailing{" "}
            <a
              href="mailto:shilpi.kulshrestha@businezexcellence.com"
              className="text-cyan-400 underline"
            >
              shilpi.kulshrestha@businezexcellence.com
            </a>{" "}
            with the subject line "Consent Withdrawal";
          </li>
          <li>
            Emailing our Grievance Officer at{" "}
            <a
              href="mailto:shilpi.kulshrestha@businezexcellence.com"
              className="text-cyan-400 underline"
            >
              shilpi.kulshrestha@businezexcellence.com
            </a>;
          </li>
          <li>
            Using the "Cookie Settings" button on our website to change cookie
            preferences.
          </li>
        </ul>
        <p className="mt-3">
          Withdrawal of consent will not affect the lawfulness of processing
          based on consent before its withdrawal. We will process your request
          within <strong>30 days</strong>.
        </p>
      </>
    ),
  },
  {
    title: "4. Grounds for Processing",
    content: (
      <>
        <p>
          We process personal data on the basis applicable to the relevant
          activity, including consent where required and permitted uses under
          section 7 of the DPDP Act, where applicable. We do not treat every
          business purpose as automatically exempt from consent requirements.
        </p>
        <p className="mt-3">
          Depending on the circumstances, processing may be necessary to
          respond to a request you make, provide a requested feature, comply
          with a legal obligation or address security and abuse. Where
          applicable law requires consent or another specific condition, we
          will follow that requirement.
        </p>
      </>
    ),
  },
  {
    title: "5. Children's Personal Data",
    content: (
      <>
        <p>
          Our website and services are strictly intended for businesses and
          professionals who are <strong>18 years of age or older</strong>. We do not
          knowingly seek to collect, use, or disclose personal data from children
          (individuals under 18 years of age).
        </p>
        <p className="mt-3">
          If you are under 18, please do not use this Website or submit any personal
          data through our forms, tools, or assessments. 
        </p>
        <p className="mt-3">
          If we become aware that we have inadvertently collected personal data from
          a child without verifiable parental consent, we will take reasonable steps
          to delete such information from our records promptly. If you believe a child
          has provided personal data to us inappropriately, please contact our
          Grievance Officer immediately.
        </p>
      </>
    ),
  },
  {
    title: "6. Data Retention and Deletion",
    content: (
      <>
        <p>
          We retain personal data only for as long as reasonably necessary for
          its stated purpose, subject to applicable legal obligations, dispute
          resolution and legitimate record-keeping requirements. The applicable
          retention period depends on the type of data and the reason it was
          collected.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <strong>Demo Request and Contact Form data:</strong> Up to{" "}
            <strong>2 years</strong> from the date of submission, unless
            consent is withdrawn earlier or a different period is required by
            applicable law.
          </li>
          <li>
            <strong>Generated documents (Privacy Policy, DPA, etc.):</strong>{" "}
            Up to <strong>1 year</strong> from the date of generation.
          </li>
          <li>
            <strong>Examination and certification data:</strong> Retained for
            as long as necessary to verify the certificate, and for up to{" "}
            <strong>3 years</strong> after issue, unless a longer period is
            required for legal or audit purposes.
          </li>
          <li>
            <strong>Customer and business records:</strong> For the duration
            of the business relationship and up to <strong>7 years</strong>{" "}
            thereafter where required for legal, accounting or tax purposes.
          </li>
          <li>
            <strong>Website analytics:</strong> Up to <strong>26 months</strong>
            , subject to the analytics configuration and the provider's actual
            retention settings.
          </li>
          <li>
            <strong>Email queue and delivery state:</strong> Email job
            metadata and content held in our queue infrastructure are retained
            for up to <strong>30 days</strong> for delivery, troubleshooting
            and audit purposes, then automatically deleted.
          </li>
          <li>
            <strong>Server logs and diagnostics:</strong> Server and
            application logs (which may include IP addresses, request paths and,
            in limited cases, error context) are retained for up to{" "}
            <strong>30 days</strong> for security, debugging and incident
            response, subject to the hosting provider's log retention settings.
          </li>
          <li>
            <strong>Breach incident register:</strong> Records of personal
            data breach incidents are retained for{" "}
            <strong>7 years</strong> from the date of logging, as required for
            regulatory compliance and audit.
          </li>
          <li>
            <strong>Grievance and legal records:</strong> Retained as needed
            to investigate, respond to and document requests, comply with
            applicable law and resolve disputes.
          </li>
        </ul>
        <p className="mt-3">
          When the applicable retention period ends, we will delete or
          anonymise personal data, unless continued retention is required or
          permitted by law. Backup copies may remain until removed through the
          relevant backup lifecycle.
        </p>
      </>
    ),
  },
  {
    title: "7. Data Sharing and Recipients",
    content: (
      <>
        <p>
          We do not sell, rent, or trade your personal data. We share your
          personal data only with the following specific third-party service
          providers (Data Processors) to operate our platform. Each processor
          is bound by its respective Data Processing Agreement (DPA) and
          processes personal data only on our documented instructions.
        </p>
        <ul className="list-disc pl-6 space-y-3 mt-3">
          <li>
            <strong>
              Google LLC (Google Analytics, Google Sheets, Google Apps Script,
              and Google Gemini API):
            </strong>{" "}
            We use Google Analytics — only if you accept analytics cookies — to
            understand website traffic. We use Google Sheets, populated via
            Google Apps Script webhooks, as a database to store your form
            submissions, inquiries and generated documents. Where you use
            AI-powered search or retrieval features, your search query and
            relevant knowledge-base context may be sent to the Google Gemini
            API to generate a response; no user-account data is sent for this
            purpose. Data shared: Name, Email address, Phone number, Company
            details, Website usage data, search query data, and relevant
            knowledge-base snippets. Processing may occur outside India.
          </li>
          <li>
            <strong>Google LLC (Google Translate website translator):</strong>{" "}
            Our website offers a language menu that translates pages with
            Google Translate. The translation script is loaded from Google only
            when you choose a language other than English; until then, nothing
            is sent to Google for translation. Once you choose a language, the
            text of the pages you view is sent to Google to be translated, and
            Google receives the technical data that any browser sends when it
            loads a script, such as your IP address and browser information.
            Our website does not send your name, email address or form entries
            to Google on its own; only the text displayed on the page is
            translated. Please do not use the translation feature while a page
            shows personal information you do not want shared with Google. Translations are machine-generated; the English text is the
            official version. Processing may occur outside India.
          </li>
          <li>
            <strong>Resend, Inc. (Resend outbound email and Resend Inbound):</strong>{" "}
            We use Resend to deliver transactional emails — such as responses
            to your contact requests, generated documents and assessment
            reports — and to receive inbound replies to those emails. Inbound
            email content, including sender address, subject line, message body
            and any attachments you send, is processed through Resend Inbound
            so we can respond to your query. Data shared: Name, Email address,
            email subject, email body, attachments you send us, and delivery
            metadata. Processing may occur outside India.
          </li>
          <li>
            <strong>
              Vercel Inc. (Vercel hosting, Vercel Analytics and Vercel Speed
              Insights):
            </strong>{" "}
            We use Vercel for website hosting and infrastructure, and Vercel
            Analytics and Speed Insights for aggregate website performance
            monitoring. Vercel processes technical data to ensure the Website
            operates securely and efficiently. Data shared: Technical data (IP
            addresses, browser and device information), Website usage logs, and
            aggregate performance metrics. Processing may occur outside India.
          </li>
          <li>
            <strong>
              Upstash Inc. (Upstash Redis, Upstash Vector and Upstash QStash):
            </strong>{" "}
            We use Upstash Redis for rate limiting, email queue state and
            breach incident register storage; Upstash Vector for search
            functionality; and Upstash QStash for asynchronous email job
            scheduling. Data shared: Email addresses, search query data, email
            job metadata, and breach incident metadata. Processing may occur
            outside India.
          </li>
        </ul>
        <p className="mt-4">
          These providers act as <strong>Data Processors</strong> and are
          bound by their respective Data Processing Agreements (DPAs) to
          ensure your data is handled securely and only for the purposes we
          specify. A current list of sub-processors is available on request.
          They may process data in locations outside India, subject to
          appropriate safeguards.
        </p>
        <p className="mt-3">
          We may also disclose data to professional advisers or authorities
          where necessary for legal compliance, the establishment or defence of
          legal claims, or a lawful request from a competent authority.
        </p>
        <p className="mt-3">
          Where a Data Processor engages a sub-processor that handles personal
          data, we require the processor to impose equivalent data protection
          obligations on that sub-processor through contract.
        </p>
      </>
    ),
  },
  {
    title: "8. International Data Transfers",
    content: (
      <>
        <p>
          Some hosting, analytics or communication providers may process
          personal data outside India. The location of processing depends on
          the provider, service configuration and the data involved.
        </p>
        <p className="mt-3">
          Where personal data is transferred outside India, we will comply with
          applicable Indian law and any restrictions or requirements imposed by
          the competent authorities. We will assess the relevant providers and
          transfers and implement safeguards where required.
        </p>
        <p className="mt-3">
          This policy does not guarantee that all data remains in India. Please
          contact us if you require further information about a particular
          processing activity or recipient.
        </p>
      </>
    ),
  },
  {
    title: "9. Security Measures",
    content: (
      <>
        <p>
          We use appropriate technical and organisational measures designed to
          protect personal data against unauthorised access, disclosure,
          alteration, loss or destruction. Measures may include access
          restrictions, secure connections, system monitoring and procedures
          for managing security incidents.
        </p>
        <p className="mt-3">
          No website or electronic transmission can be guaranteed to be
          completely secure. Security measures are reviewed and applied
          according to the nature of the information and the risks involved.
        </p>
      </>
    ),
  },
  {
    title: "10. Data Breach Response",
    content: (
      <>
        <p>
          A personal data breach may include unauthorised access to, disclosure
          of, alteration of, loss of access to or destruction of personal data.
          If we become aware of a suspected incident, we will assess it and take
          appropriate steps to contain, investigate and remediate it.
        </p>
        <p className="mt-3">
          Where a personal data breach is established, we will provide
          notifications to affected individuals and the relevant authorities,
          including the Data Protection Board of India where required, within{" "}
          <strong>72 hours</strong> of becoming aware of the breach, in
          accordance with the applicable legal requirements and time limits. We
          will maintain appropriate incident records and take steps to reduce
          the risk of recurrence.
        </p>
      </>
    ),
  },
  {
    title: "11. Grievance Redressal and Privacy Contact",
    content: (
      <>
        <p>
          If you have any concerns about how we process your personal data, you
          can contact our Grievance Officer. We have also published a dedicated{" "}
          <Link href="/grievance-redressal" className="text-cyan-400 underline">
            Grievance Redressal page
          </Link>{" "}
          that explains the complaint process in detail.
        </p>
        <div className="mt-4 p-5 bg-white/5 border border-white/10 rounded-xl space-y-2">
          <p>
            <strong>Grievance Officer:</strong> Shilpi Kulshrestha
          </p>
          <p>
            <strong>Designation:</strong> Grievance Officer & Founder,
            Businezexcellence StartX LLP
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:shilpi.kulshrestha@businezexcellence.com"
              className="text-cyan-400 underline"
            >
              shilpi.kulshrestha@businezexcellence.com
            </a>
          </p>
          <p>
            <strong>Privacy email:</strong>{" "}
            <a
              href="mailto:shilpi.kulshrestha@businezexcellence.com"
              className="text-cyan-400 underline"
            >
              shilpi.kulshrestha@businezexcellence.com
            </a>
          </p>
          <p>
            <strong>Phone:</strong> +91-8800138008
          </p>
                    <p className="text-xs text-gray-400 mt-2">
            <strong>Timelines:</strong> Acknowledgment of your grievance within{" "}
            <strong>48 hours</strong>; resolution within{" "}
            <strong>7 working days</strong> from the date of receipt, as required
            under the DPDP Rules, 2025. If resolution requires more time, we will
            communicate the reason for the delay.
          </p>
        </div>
        <p className="mt-4">
          If you are not satisfied with our response, or if we fail to resolve
          your grievance within 90 days, you have the right to file a complaint
          with the <strong>Data Protection Board of India (DPB)</strong>. You
          may also approach the DPB directly if your grievance involves a
          personal data breach.
        </p>
      </>
    ),
  },
  {
    title: "12. Your Rights as a Data Principal",
    content: (
      <>
        <p>
          Under the Digital Personal Data Protection Act, 2023, subject to
          applicable law and its conditions, you have the following rights:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <strong>Right to Access:</strong> Request a summary of the personal
            data we process about you and the identity of entities with whom it
            has been shared.
          </li>
          <li>
            <strong>Right to Correction:</strong> Request correction of
            inaccurate or incomplete personal data.
          </li>
          <li>
            <strong>Right to Erasure:</strong> Request deletion of your
            personal data where applicable, subject to legal retention
            requirements.
          </li>
          <li>
            <strong>Right to Withdraw Consent:</strong> Withdraw your consent
            at any time (see Section 3).
          </li>
          <li>
            <strong>Right to Grievance Redressal:</strong> File a complaint with
            our Grievance Officer (see Section 11) and, if unsatisfied, with the
            Data Protection Board of India.
          </li>
          <li>
            <strong>Right to Nominate:</strong> Nominate another individual to
            exercise your rights in case of death or incapacity.
          </li>
        </ul>
        <p className="mt-3">
          To exercise any of these rights, email{" "}
          <a
            href="mailto:shilpi.kulshrestha@businezexcellence.com"
            className="text-cyan-400 underline"
          >
            shilpi.kulshrestha@businezexcellence.com
          </a>{" "}
          or{" "}
          <a
            href="mailto:shilpi.kulshrestha@businezexcellence.com"
            className="text-cyan-400 underline"
          >
            shilpi.kulshrestha@businezexcellence.com
          </a>
          . We may need to verify your identity and clarify your request before
          responding. We will respond within <strong>30 days</strong>.
        </p>
      </>
    ),
  },
  {
    title: "13. Cookies and Similar Technologies",
    content: (
      <>
        <p>
          Our website uses the following categories of cookies and similar
          technologies:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <strong>Essential Cookies:</strong> Required for basic website
            functionality and security. These cannot be disabled. Our
            essential cookies include:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <code>cookie-consent</code> — records your cookie consent
                choice (accepted or rejected).
              </li>
              <li>
                <code>consent-log</code> — stores a timestamped audit trail of
                your consent decision, including whether analytics was enabled.
              </li>
            </ul>
          </li>
          <li>
            <strong>Language Preference Cookie:</strong> <code>googtrans</code>{" "}
            — set only when you choose a language from our language menu. It
            records the language you picked so pages stay translated as you
            move around the website, and it lasts up to one year. Choosing
            English from the language menu deletes it. This cookie is not used
            for analytics or advertising.
          </li>
          <li>
            <strong>Analytics Cookies:</strong> Google Analytics cookies (e.g.,{" "}
            <code>_ga</code>, <code>_gid</code>, <code>_gat</code>,{" "}
            <code>_gac_*</code>) that help us understand how visitors use the
            website. These are only enabled if you click "Accept All" in the
            cookie banner.
          </li>
        </ul>
        <p className="mt-3">
          You can change your analytics choice at any time through the Cookie
          Settings control on our website (bottom-left corner). When you choose
          "Reject Non-Essential", we remove any existing Google Analytics
          cookies from your browser.
        </p>
        <p className="mt-3">
          <strong>Local browser storage:</strong> Separately from cookies, our
          certificate course uses your browser's <code>localStorage</code> to
          remember lesson progress and certificate details. This data stays on
          your device and is not transmitted to our servers for the course
          feature. You can clear it at any time through your browser settings.
        </p>
        <p className="mt-3">
          Blocking or deleting cookies through your browser settings may affect
          certain website features. Browser controls are separate from the
          website's consent settings.
        </p>
      </>
    ),
  },
  {
    title: "14. Changes to This Policy",
    content: (
      <p>
        We may update this policy when our services, processing practices or
        legal requirements change. The revised version will be published on
        this page with an updated revision date. Where required, we will
        provide additional notice or seek consent for changes to processing.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen relative overflow-hidden px-4 pt-28 pb-16 text-white md:pt-32">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/home1.webp')" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <Link
          href="/"
          className="group mb-6 inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <article className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md md:p-10">
          <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Privacy Policy
          </h1>
          <p className="mb-8 border-b border-white/10 pb-6 text-sm text-gray-400">
            <strong>Last Updated:</strong> 18 December 2026
          </p>

          <div className="space-y-8 text-sm leading-relaxed text-gray-300">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-white">
                  {section.title}
                </h2>
                {section.content}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}