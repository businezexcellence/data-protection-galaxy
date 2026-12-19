import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { generatePDF } from '@/app/lib/pdf-generator';
import { buildDocument } from '@/lib/generator/build';
import { fileBase, toHtml } from '@/lib/generator/render';
import { getTool } from '@/lib/generator/tools';

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

// ✅ Env variables for Apps Script and Email
const SHEET_WEBHOOK_URL = process.env.GOOGLE_SHEET_WEBHOOK_URL;
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Legal Galaxy <onboarding@resend.dev>';

// Generator documents are built from the same model as the on-page preview
// (lib/generator), so the emailed PDF matches what the user saw and downloaded.

export async function POST(request: Request) {
  try {
    const body = await request.json();
if (process.env.NODE_ENV === 'development') {
  console.log('📥 Received body:', { source: body.source, tool: body.tool });
}

    const { source, email, tool, type, name, phone, company, formData } = body;

    // ============================================================
    // ===== CASE 1: DEMO FORM =====
    // ============================================================
    if (source === 'demo') {
      const { firstName, lastName, email, company, jobTitle, phone, companySize, industry, challenges, consent } = body;

      if (!email || !firstName || !lastName) {
        return NextResponse.json(
          { success: false, message: 'Required fields missing' },
          { status: 400 }
        );
      }

           // ===== SAVE TO GOOGLE SHEETS VIA WEBHOOK =====
      if (SHEET_WEBHOOK_URL) {
        try {
          await fetch(SHEET_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: `${firstName} ${lastName}`,
              email: email,
              phone: phone,
              company: company,
              tool: 'Demo Request',
              type: 'Lead',
              status: consent ? 'Consent Given' : 'No Consent',
              jobTitle: jobTitle || '',           
              companySize: companySize || '',     
              industry: industry || '',           
              details: challenges || ''           
            }),
          });
          console.log('✅ Demo data sent to Google Sheets via Webhook');
        } catch (sheetError) {
          console.error('❌ Webhook error:', sheetError);
        }
      }

      // ===== SEND NOTIFICATION EMAIL =====
try {
  const resend = getResend();
  await resend.emails.send({
    from: FROM_EMAIL,
    to: ['shilpi.kulshrestha@businezexcellence.com'],
    subject: '📋 New Request for book a consultants',
          html: `
            <h1>New Demo Request</h1>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Company:</strong> ${company || 'Not provided'}</p>
            <p><strong>Job Title:</strong> ${jobTitle || 'Not provided'}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Company Size:</strong> ${companySize || 'Not provided'}</p>
            <p><strong>Industry:</strong> ${industry || 'Not provided'}</p>
            <p><strong>Challenges:</strong> ${challenges || 'Not specified'}</p>
            <p><strong>Consent:</strong> ${consent ? 'Yes' : 'No'}</p>
          `,
        });
        console.log('✅ Notification email sent');
      } catch (emailError) {
        console.error('❌ Email error:', emailError);
      }

      return NextResponse.json({
        success: true,
        message: 'Demo request submitted successfully!'
      });
    }

    // ============================================================
    // ===== CASE 1.5: CONTACT FORM =====
    // ============================================================
        if (source === 'contact') {
      const { name, email, phone, company, designation, requirement, interests, consent } = body;

      if (!name || !email || !phone || !requirement) {
        return NextResponse.json(
          { success: false, message: 'Required fields missing' },
          { status: 400 }
        );
      }

      // ===== SAVE TO GOOGLE SHEETS VIA WEBHOOK =====
      if (SHEET_WEBHOOK_URL) {
        try {
          await fetch(SHEET_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: name,
              email: email,
              phone: phone,
              company: company || 'Not Provided',
              tool: 'Contact Form',
              type: 'Lead',
              status: 'New',
              details: `Role: ${designation || ''}, Interests: ${Array.isArray(interests) ? interests.join(', ') : ''}, Requirement: ${requirement}`
            }),
          });
          console.log('✅ Contact data sent to Google Sheets via Webhook');
        } catch (sheetError) {
          console.error('❌ Webhook error:', sheetError);
        }
      }

      // ===== ADMIN NOTIFICATION =====
try {
  const resend = getResend();
  await resend.emails.send({
    from: FROM_EMAIL,
    to: [process.env.ADMIN_EMAIL || 'shilpi.kulshrestha@businezexcellence.com'],
          replyTo: email,
          subject: `📬 New Contact Request from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #004d40;">New Contact Request</h2>
              <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${phone}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Company</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${company || 'Not Provided'}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Designation</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${designation || 'Not Provided'}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Interests</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${Array.isArray(interests) ? interests.join(', ') : 'Not specified'}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Requirement</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${requirement}</td></tr>
              </table>
            </div>
          `,
        });
        console.log('✅ Admin notification sent');
      } catch (emailError) {
        console.error('❌ Admin email error:', emailError);
      }

      // ===== USER CONFIRMATION =====
try {
  const resend = getResend();
  await resend.emails.send({
    from: FROM_EMAIL,
    to: [email],
    subject: '✅ We received your request — Legal Galaxy',
          html: `
            <!DOCTYPE html>
            <html>
            <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f7f6;">
              <div style="background: #ffffff; border-radius: 12px; padding: 30px;">
                <h1 style="color: #004d40; font-size: 22px;">Thank You, ${name}!</h1>
                <p style="color: #3a5a5a; font-size: 14px; line-height: 1.7;">
                  We've received your request and one of our privacy &amp; AI governance experts will contact you within <strong>1 business day</strong>.
                </p>
                <div style="background: #f0f7f4; border-left: 4px solid #004d40; padding: 16px; margin: 20px 0; border-radius: 6px;">
                  <p style="margin: 0; font-size: 13px; color: #2a4a3a;">
                    <strong>Your Query:</strong> ${requirement.substring(0, 150)}${requirement.length > 150 ? '...' : ''}
                  </p>
                </div>
                <p style="color: #3a5a5a; font-size: 14px;">
                  In the meantime, feel free to explore our resources at 
                  <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="color: #004d40;">Legal Galaxy</a>.
                </p>
                <hr style="border: none; border-top: 1px solid #e0e8e4; margin: 24px 0;" />
                <p style="font-size: 12px; color: #8aaa9a;">
                  Warm regards,<br />
                  <strong style="color: #004d40;">Team Legal Galaxy</strong><br />
                  BusinezExcellence StartX LLP
                </p>
              </div>
            </body>
            </html>
          `,
        });
        console.log('✅ User confirmation sent');
      } catch (emailError) {
        console.error('❌ User email error:', emailError);
      }

      return NextResponse.json({
        success: true,
        message: 'Your request has been submitted successfully!'
      });
    }

    // ============================================================
    // ===== CASE 1.6: DATA RIGHTS REQUEST =====
    // ============================================================
    if (source === 'rights_request') {
      const { name, email, rightType, details } = body;

      if (!name || !email || !rightType) {
        return NextResponse.json(
          { success: false, message: 'Required fields missing' },
          { status: 400 }
        );
      }

      // ===== SAVE TO GOOGLE SHEETS VIA WEBHOOK =====
      if (SHEET_WEBHOOK_URL) {
        try {
          await fetch(SHEET_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: name,
              email: email,
              phone: '',
              company: '',
              tool: 'Data Rights Request',
              type: 'Legal',
              status: 'High Priority',
              details: `Type: ${rightType}, Details: ${details}`
            }),
          });
          console.log('✅ Rights data sent to Google Sheets via Webhook');
        } catch (sheetError) {
          console.error('❌ Webhook error:', sheetError);
        }
      }

      // ===== SEND EMAIL TO ADMIN =====
try {
  const resend = getResend();
  await resend.emails.send({
    from: FROM_EMAIL,
    to: ['shilpi.kulshrestha@businezexcellence.com'],
    replyTo: email,
    subject: `🚨 Data Principal Rights Request: ${rightType}`,
          html: `
            <h2>New Data Rights Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Request Type:</strong> ${rightType}</p>
            <p><strong>Details:</strong> ${details}</p>
            <p><em>DPDP Act compliance requires response within 30 days.</em></p>
          `,
        });
        console.log('✅ Rights request email sent');
      } catch (emailError) {
        console.error('Admin email error:', emailError);
      }

      return NextResponse.json({
        success: true,
        message: 'Request received. We will respond within 30 days.'
      });
    }











        // ============================================================
    // ===== CASE 1.7: WITHDRAW CONSENT (FROM DASHBOARD) =====
    // ============================================================
    if (source === 'withdraw_consent') {
      const { email } = body;

      if (!email) {
        return NextResponse.json(
          { success: false, message: 'Email is required' },
          { status: 400 }
        );
      }

      // 1. Google Sheet mein record bhejo (Taaki tujhe pata chale)
      if (SHEET_WEBHOOK_URL) {
        try {
          await fetch(SHEET_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: 'Data Deletion Request',
              email: email,
              phone: '',
              company: '',
              tool: 'Consent Withdrawal',
              type: 'Legal',
              status: 'High Priority',
              details: 'User withdrew consent from dashboard. Delete data within 30 days.'
            }),
          });
          console.log('✅ Withdrawal request sent to Google Sheets');
        } catch (sheetError) {
          console.error('❌ Webhook error:', sheetError);
        }
      }

      // 2. Admin (Shilpi Ji) ko email bhejo
try {
  const resend = getResend();
  await resend.emails.send({
    from: FROM_EMAIL,
    to: ['shilpi.kulshrestha@businezexcellence.com'],
    subject: `🚨 URGENT: Consent Withdrawal Request from ${email}`,
          html: `
            <h2>Consent Withdrawal Request</h2>
            <p>A user has requested to withdraw consent and delete their data.</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Action Required:</strong> Find this email in Google Sheet and delete all their records within 30 days as per DPDP Act.</p>
          `,
        });
        console.log('✅ Withdrawal email sent to Admin');
      } catch (emailError) {
        console.error('Admin email error:', emailError);
      }

      return NextResponse.json({
        success: true,
        message: 'Consent withdrawal request received. Data will be deleted within 30 days.'
      });
    }






    
    // ============================================================
    // ===== CASE 2: GENERATOR FORM =====
    // ============================================================
    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    if (!getTool(tool)) {
      return NextResponse.json(
        { success: false, message: 'Unknown document type' },
        { status: 400 }
      );
    }

    // ===== BUILD THE DOCUMENT AND ITS PDF =====
    // If the PDF cannot be made on this server, the email still goes out
    // with the document as a Word file, so the user always gets it.
    const doc = buildDocument(tool, formData || {});
    let attachment: { filename: string; content: string };
    try {
      const pdfBuffer = await generatePDF(doc);
      attachment = { filename: `${fileBase(doc)}.pdf`, content: Buffer.from(pdfBuffer).toString('base64') };
    } catch (pdfError) {
      console.error('Generator PDF failed, sending Word file instead:', pdfError);
      attachment = { filename: `${fileBase(doc)}.doc`, content: Buffer.from('\ufeff' + toHtml(doc, true), 'utf8').toString('base64') };
    }

    // ===== SEND EMAIL =====
    const resend = getResend();
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [email],
      subject: `Your ${doc.title} from Legal Galaxy`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Your Document is Ready</title>
        </head>
        <body style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; background: #f5f7f6;">
          
          <div style="background: #ffffff; border-radius: 16px; margin: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
            
            <div style="background: #004d40; padding: 30px 20px; text-align: center; border-bottom: 4px solid #00332a;">
              <div style="font-size: 20px; font-weight: 600; color: #ffffff; letter-spacing: 1px;">
                BusinezExcellence
              </div>
              <div style="font-size: 13px; color: #80cbc4; margin-top: 4px; letter-spacing: 0.5px;">
                Legal Galaxy · Document Generator
              </div>
            </div>
            
            <div style="padding: 35px 30px;">
              <p style="color: #1a2a2a; font-size: 16px; font-weight: 500; margin: 0 0 8px 0;">Hello,</p>
              <p style="color: #3a5a5a; font-size: 14px; line-height: 1.7; margin: 0 0 20px 0;">
                We're pleased to inform you that your document has been successfully generated through <strong>Legal Galaxy Document Generator</strong>.
              </p>
              <p style="color: #3a5a5a; font-size: 14px; line-height: 1.7; margin: 0 0 20px 0;">
                Please find the requested PDF attached to this email.
              </p>
              <div style="background: #f0f7f4; border-left: 4px solid #004d40; padding: 16px 20px; border-radius: 6px; margin: 20px 0;">
                <p style="margin: 0 0 6px 0; font-size: 14px; font-weight: 600; color: #00332a;">📄 Document Information</p>
                <p style="margin: 4px 0; font-size: 13px; color: #2a4a3a;"><strong>Document:</strong> ${doc.title}</p>
                <p style="margin: 4px 0; font-size: 13px; color: #2a4a3a;"><strong>Category:</strong> ${type === 'privacy' ? 'Privacy' : 'AI Governance'}</p>
                <p style="margin: 4px 0; font-size: 13px; color: #2a4a3a;"><strong>Generation Status:</strong> <span style="color: #004d40;">✅ Completed</span></p>
              </div>
              <p style="color: #3a5a5a; font-size: 14px; line-height: 1.7; margin: 20px 0 0 0;">
                The attached document has been prepared based on the information and options selected during the document generation process.
              </p>
              <p style="color: #3a5a5a; font-size: 14px; line-height: 1.7; margin: 16px 0 0 0;">
                Thank you for choosing Legal Galaxy. We're committed to making legal and data protection documentation simpler, faster, and more accessible.
              </p>
              <div style="text-align: center; margin: 30px 0 10px 0;">
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/generator" 
                   style="display: inline-block; background: #004d40; color: #ffffff; padding: 12px 36px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">
                  Generate Another Document →
                </a>
              </div>
              <p style="color: #1a2a2a; font-size: 14px; margin: 20px 0 0 0; font-weight: 500;">
                Warm regards,<br><span style="color: #004d40;">Team Legal Galaxy</span>
              </p>
            </div>
            
            <div style="background: #f5f7f6; padding: 16px 20px; text-align: center; border-top: 1px solid #e8eeea;">
              <p style="margin: 0 0 4px 0; font-size: 11px; color: #6a8a7a;">BusinezExcellence StartX LLP</p>
              <p style="margin: 0; font-size: 10px; color: #8aaa9a;">© ${new Date().getFullYear()} Legal Galaxy. All rights reserved.</p>
              <p style="margin: 6px 0 0 0; font-size: 9px; color: #aac0b5; font-style: italic;">This document is for informational purposes and does not constitute legal advice.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Hello,

We're pleased to inform you that your document has been successfully generated through Legal Galaxy Document Generator.

Please find the requested PDF attached to this email.

Document Information:
- Document: ${doc.title}
- Category: ${type === 'privacy' ? 'Privacy' : 'AI Governance'}
- Generation Status: Completed

The attached document has been prepared based on the information and options selected during the document generation process.

Thank you for choosing Legal Galaxy. We're committed to making legal and data protection documentation simpler, faster, and more accessible.

If you need any assistance or would like to generate another document, please feel free to reach out.

Warm regards,
Team Legal Galaxy

---
BusinezExcellence StartX LLP
© ${new Date().getFullYear()} Legal Galaxy. All rights reserved.
This document is for informational purposes and does not constitute legal advice.
`,
      attachments: [attachment],
    });

    if (error) {
      console.error('Email error:', error);
      return NextResponse.json(
        { success: false, message: 'Email failed: ' + error.message },
        { status: 500 }
      );
    }

    // ===== STORE IN GOOGLE SHEETS VIA WEBHOOK =====
    if (SHEET_WEBHOOK_URL) {
      try {
        await fetch(SHEET_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name || '',
            email: email,
            phone: phone || '',
            company: company || '',
            tool: tool || '',
            type: type || '',
            status: 'PDF Sent',
            details: 'Generated Document'
          }),
        });
        console.log('✅ Generator data sent to Google Sheets via Webhook');
      } catch (sheetError) {
        console.error('❌ Webhook error:', sheetError);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Email sent with PDF attachment!',
    });
  } catch (error) {
    console.error('Error:', error);
    const detail = error instanceof Error ? error.message.slice(0, 300) : String(error).slice(0, 300);
    return NextResponse.json(
      { success: false, message: 'Server error', detail },
      { status: 500 }
    );
  }
}