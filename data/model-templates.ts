// Legal Galaxy model templates (our own drafting, NOT official government forms).
// Text kept exactly as originally published on the Forms & Templates page.

export type ModelTemplate = {
  id: number;
  title: string;
  description: string;
  format: string;
  fields: string;
  category: string;
  slug: string;
  content: string;
};

export const MODEL_TEMPLATES: ModelTemplate[] = [
  {
    id: 1,
    title: 'Privacy Notice Template',
    description: 'Standard privacy notice template for data collection under the DPDP Act. Covers all mandatory disclosures including consent, rights, and breach notification.',
    format: 'DOCX',
    fields: '15 fields',
    category: 'Notice',
    slug: 'privacy-notice-template',
    content: `
      # Privacy Notice Template

      ## 1. Introduction
      [Organisation Name] is committed to protecting your personal data in compliance with the Digital Personal Data Protection Act, 2023.

      ## 2. Personal Data We Collect
      - Name, email address, phone number
      - Payment information
      - Usage data
      - Any other data you provide

      ## 3. Purpose of Processing
      - Service delivery
      - Account management
      - Legal compliance

      ## 4. Your Rights
      - Right to access
      - Right to correction
      - Right to erasure
      - Right to grievance redressal

      ## 5. Contact Us
      Data Protection Officer: [DPO Name]
      Email: privacy@[organisation].com
    `,
  },
  {
    id: 2,
    title: 'Consent Form Template',
    description: 'Consent form template for obtaining data principal consent under the DPDP Act. Includes granular consent options for different processing purposes.',
    format: 'DOCX',
    fields: '8 fields',
    category: 'Consent',
    slug: 'consent-form-template',
    content: `
      # Consent Form Template

      ## 1. Data Collection Purpose
      I understand that my personal data will be collected for the following purposes:
      - [Purpose 1]
      - [Purpose 2]

      ## 2. Data Usage
      I consent to the use of my personal data for the purposes stated above.

      ## 3. Withdrawal of Consent
      I understand that I can withdraw my consent at any time.

      ## 4. Signature
      Name: _______________
      Date: _______________
      Signature: _______________
    `,
  },
  {
    id: 3,
    title: 'Data Access Request Form',
    description: 'Form for individuals to request access to their personal data. Users can request confirmation about whether their data is being processed.',
    format: 'PDF',
    fields: '6 fields',
    category: 'Data Rights',
    slug: 'data-access-request-form',
    content: `
      # Data Access Request Form

      ## 1. Applicant Details
      Full Name: _______________
      Email Address: _______________
      Phone Number: _______________

      ## 2. Request Details
      I request access to the following personal data:
      - All data
      - Specific data (please specify): _______________

      ## 3. Identity Verification
      I confirm that I am the data principal.

      ## 4. Signature
      Date: _______________
      Signature: _______________
    `,
  },
  {
    id: 4,
    title: 'Data Correction Request Form',
    description: 'Form for individuals to request correction of inaccurate or incomplete personal data.',
    format: 'PDF',
    fields: '5 fields',
    category: 'Data Rights',
    slug: 'data-correction-request-form',
    content: `
      # Data Correction Request Form

      ## 1. Applicant Details
      Full Name: _______________
      Email Address: _______________

      ## 2. Data to be Corrected
      Current Data: _______________
      Corrected Data: _______________

      ## 3. Reason for Correction
      _______________

      ## 4. Signature
      Date: _______________
      Signature: _______________
    `,
  },
  {
    id: 5,
    title: 'Data Erasure Request Form',
    description: 'Form for individuals to request deletion of their personal data when it is no longer necessary or consent has been withdrawn.',
    format: 'PDF',
    fields: '5 fields',
    category: 'Data Rights',
    slug: 'data-erasure-request-form',
    content: `
      # Data Erasure Request Form

      ## 1. Applicant Details
      Full Name: _______________
      Email Address: _______________

      ## 2. Data to be Erased
      Please delete all my personal data held by [Organisation Name].

      ## 3. Reason for Erasure
      - Consent withdrawn
      - Data no longer necessary
      - Other (specify): _______________

      ## 4. Signature
      Date: _______________
      Signature: _______________
    `,
  },
  {
    id: 6,
    title: 'Data Breach Notification Form',
    description: 'Form for notifying data breaches to the Data Protection Board. Includes sections for breach details, affected individuals, and remedial actions.',
    format: 'DOCX',
    fields: '12 fields',
    category: 'Breach Response',
    slug: 'data-breach-notification-form',
    content: `
      # Data Breach Notification Form

      ## 1. Organisation Details
      Organisation Name: _______________
      Contact Person: _______________
      Email: _______________

      ## 2. Breach Details
      Date of Breach: _______________
      Nature of Breach: _______________
      Type of Data Compromised: _______________

      ## 3. Affected Individuals
      Number of Affected Individuals: _______________

      ## 4. Remedial Actions
      Immediate Actions Taken: _______________
      Long-term Preventive Measures: _______________

      ## 5. Signature
      Date: _______________
      Signature: _______________
    `,
  },
  {
    id: 7,
    title: 'Data Protection Impact Assessment (DPIA) Template',
    description: 'Template for conducting Data Protection Impact Assessments for high-risk data processing activities.',
    format: 'DOCX',
    fields: '20 fields',
    category: 'Risk Assessment',
    slug: 'dpia-template',
    content: `
      # Data Protection Impact Assessment (DPIA) Template

      ## 1. Project/Processing Name
      _______________

      ## 2. Data Controller/Processor
      _______________

      ## 3. Purpose of Processing
      _______________

      ## 4. Data Categories
      - Personal Data: _______________
      - Sensitive Data: _______________

      ## 5. Data Subjects
      _______________

      ## 6. Data Flows
      _______________

      ## 7. Risk Assessment
      | Risk | Likelihood | Impact | Mitigation |
      |------|------------|--------|------------|
      |      |            |        |            |

      ## 8. Mitigation Measures
      _______________

      ## 9. Sign-off
      Date: _______________
      Signature: _______________
    `,
  },
  {
    id: 8,
    title: 'DPO Appointment Letter Template',
    description: 'Template for appointing a Data Protection Officer. Includes responsibilities, reporting structure, and terms of appointment.',
    format: 'DOCX',
    fields: '7 fields',
    category: 'Governance',
    slug: 'dpo-appointment-letter-template',
    content: `
      # DPO Appointment Letter Template

      ## 1. Appointment Details
      Date: _______________
      DPO Name: _______________

      ## 2. Responsibilities
      - Monitor compliance with DPDP Act
      - Liaise with the Data Protection Board
      - Provide guidance to the organisation
      - Handle data subject requests
      - Conduct training and awareness

      ## 3. Reporting Structure
      The DPO will report directly to the Board of Directors.

      ## 4. Terms of Appointment
      - Tenure: _______________
      - Notice Period: _______________

      ## 5. Signature
      Date: _______________
      Signature: _______________
    `,
  },
];