import nodemailer from 'nodemailer';
import { escapeHtml } from './security.js';

let cachedTransporter = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST || 'smtppro.zoho.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = String(process.env.SMTP_SECURE || 'true').toLowerCase() === 'true';
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error('SMTP_USER and SMTP_PASS must be configured in .env');
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return cachedTransporter;
}

const FORM_LABELS = {
  'request-quote': {
    badge: 'Homepage Free Quote',
    subjectPrefix: '[Free Quote]',
  },
  'free-estimate': {
    badge: 'Free Estimate Request',
    subjectPrefix: '[Free Estimate]',
  },
  contact: {
    badge: 'Contact Us Inquiry',
    subjectPrefix: '[Contact Us]',
  },
};

export async function sendLeadEmail(data, clientMeta) {
  const transporter = getTransporter();
  const meta = FORM_LABELS[data.formType] || FORM_LABELS.contact;

  const toAddress = process.env.MAIL_TO || process.env.SMTP_USER;
  const fromName = process.env.MAIL_FROM_NAME || 'Vanjerrickos Cleaning Services Website';
  const fromEmail = process.env.SMTP_USER;

  const submittedAt = new Date().toLocaleString('en-US', {
    timeZone: 'America/New_York',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const rows = [
    ['Form Source', meta.badge],
    ['Full Name', data.fullName],
    ['Email Address', data.email],
    ['Phone Number', data.phone],
    ...(data.cell ? [['Alternate Phone', data.cell]] : []),
    ...(data.address ? [['Address', data.address]] : []),
    ['Message', data.message || '(No additional message provided)'],
    ['Submitted (ET)', submittedAt],
    ['Visitor Country', clientMeta?.country || 'UNKNOWN'],
    ['Visitor IP', clientMeta?.ip || 'unknown'],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;width:170px;vertical-align:top;font-size:13px;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#334155;font-size:14px;line-height:1.6;white-space:pre-wrap;">
            ${escapeHtml(value)}
          </td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:28px 16px;">
      <div style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 24px rgba(15,23,42,0.08);">
        <div style="background:#0f172a;padding:24px 28px;border-bottom:4px solid #d05d3c;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#f4a48a;">
            ${escapeHtml(meta.badge)}
          </p>
          <h1 style="margin:0;font-size:21px;font-weight:800;color:#ffffff;">
            New Website Lead — Vanjerrickos Cleaning Services
          </h1>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;">
            ${htmlRows}
          </table>
        </div>
        <div style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
          Reply directly to this email to respond to <strong>${escapeHtml(data.fullName)}</strong> (${escapeHtml(data.email)}).
        </div>
      </div>
    </div>
  `;

  const text = [
    `${meta.badge} — Vanjerrickos Cleaning Services`,
    '--------------------------------------------',
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  const info = await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: toAddress,
    replyTo: `"${data.fullName.replace(/"/g, '')}" <${data.email}>`,
    subject: `${meta.subjectPrefix} New Lead from ${data.fullName} — Vanjerrickos Cleaning`,
    text,
    html,
  });

  return { messageId: info.messageId };
}
