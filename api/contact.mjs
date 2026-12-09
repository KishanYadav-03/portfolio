/**
 * Vercel Serverless Function: /api/contact
 * Enforces server-side anti-spam checks and delivers portfolio enquiries via
 * Gmail SMTP (Nodemailer), Resend, Brevo, or Web3Forms using encrypted Vercel Environment Variables.
 */

import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function countExternalUrls(text) {
  const matches = String(text ?? '').match(/https?:\/\/|www\./gi);
  return matches ? matches.length : 0;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Missing enquiry payload.' });
  }

  // 1. Server-side Honeypot Trap
  if (String(body.websiteUrl ?? '').trim().length > 0) {
    return res.status(400).json({ ok: false, error: 'Automated spam submission rejected.' });
  }

  // 2. Server-side Interaction Dwell Check (>= 1.8s)
  const renderedAt = Number(body.renderedAt ?? 0);
  const submittedAt = Number(body.submittedAt ?? 0);
  if (
    !Number.isFinite(renderedAt) ||
    !Number.isFinite(submittedAt) ||
    submittedAt - renderedAt < 1800
  ) {
    return res.status(400).json({ ok: false, error: 'Submission was too rapid. Please try again.' });
  }

  // 3. Server-side Arithmetic Verification
  const a = Number(body.challengeA);
  const b = Number(body.challengeB);
  const answer = Number.parseInt(String(body.humanAnswer ?? '').trim(), 10);
  if (
    !Number.isInteger(a) ||
    !Number.isInteger(b) ||
    a < 1 ||
    a > 20 ||
    b < 1 ||
    b > 20 ||
    answer !== a + b
  ) {
    return res.status(400).json({ ok: false, error: 'Anti-spam arithmetic check failed.' });
  }

  // 4. Input Validation & Link-Spam Inspection
  const fullName = sanitizeSingleLine(body.fullName);
  const workEmail = sanitizeSingleLine(body.workEmail);
  const company = sanitizeSingleLine(body.company) || 'Not specified';
  const projectType = sanitizeSingleLine(body.projectType) || 'General Enquiry';
  const preferredMethod = sanitizeSingleLine(body.preferredMethod);
  const description = String(body.description ?? '').trim();

  if (fullName.length < 2 || fullName.length > 100) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid full name.' });
  }
  if (!EMAIL_REGEX.test(workEmail)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (description.length < 15 || description.length > 3000) {
    return res.status(400).json({ ok: false, error: 'Description must be between 15 and 3000 characters.' });
  }
  if (countExternalUrls(description) >= 3) {
    return res.status(400).json({ ok: false, error: 'Too many external URLs detected in message.' });
  }

  const subject = `Portfolio Enquiry: ${projectType} — ${fullName}`;
  const textBody = [
    `New verified portfolio enquiry`,
    '',
    `Name: ${fullName}`,
    `Work Email: ${workEmail}`,
    `Company: ${company}`,
    `Project Type: ${projectType}`,
    ...(preferredMethod ? [`Preferred Contact: ${preferredMethod}`] : []),
    '',
    'Project Description:',
    description,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.6;">
      <h2 style="margin: 0 0 12px;">New Portfolio Enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}<br/>
      <strong>Work Email:</strong> ${escapeHtml(workEmail)}<br/>
      <strong>Company:</strong> ${escapeHtml(company)}<br/>
      <strong>Project Type:</strong> ${escapeHtml(projectType)}${
    preferredMethod ? `<br/>\n      <strong>Preferred Channel:</strong> ${escapeHtml(preferredMethod)}` : ''
  }</p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(description)}</p>
    </div>
  `;

  const toEmail = process.env.CONTACT_TO_EMAIL;
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = String(process.env.GMAIL_APP_PASSWORD ?? '').replace(/\s+/g, '');
  const resendKey = process.env.RESEND_API_KEY;
  const brevoKey = process.env.BREVO_API_KEY;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

  try {
    if (gmailUser && gmailPass) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: { name: 'Portfolio Contact', address: gmailUser },
        to: toEmail || gmailUser,
        replyTo: { name: fullName, address: workEmail },
        subject,
        text: textBody,
        html: htmlBody,
      });

      return res.status(200).json({ ok: true, provider: 'gmail' });
    }

    if (resendKey && toEmail) {
      const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';
      const providerRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: workEmail,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });
      if (!providerRes.ok) {
        return res.status(502).json({ ok: false, error: 'Email provider rejected request.' });
      }
      return res.status(200).json({ ok: true, provider: 'resend' });
    }

    if (brevoKey && toEmail) {
      const senderEmail = process.env.CONTACT_FROM_EMAIL || toEmail;
      const providerRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': brevoKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Portfolio Contact', email: senderEmail },
          to: [{ email: toEmail }],
          replyTo: { email: workEmail, name: fullName },
          subject,
          textContent: textBody,
          htmlContent: htmlBody,
        }),
      });
      if (!providerRes.ok) {
        return res.status(502).json({ ok: false, error: 'Email provider rejected request.' });
      }
      return res.status(200).json({ ok: true, provider: 'brevo' });
    }

    if (web3FormsKey) {
      const providerRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: fullName,
          email: workEmail,
          subject,
          message: textBody,
        }),
      });
      if (!providerRes.ok) {
        return res.status(502).json({ ok: false, error: 'Form forwarding provider rejected request.' });
      }
      return res.status(200).json({ ok: true, provider: 'web3forms' });
    }

    return res.status(503).json({
      ok: false,
      code: 'MAIL_NOT_CONFIGURED',
      error: 'Email provider environment variables are not configured on the server yet.',
    });
  } catch {
    return res.status(502).json({ ok: false, error: 'Failed to reach mail delivery provider.' });
  }
}
