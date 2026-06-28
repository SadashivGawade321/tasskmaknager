const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// ─── Transport ───────────────────────────────────────────────────────────────

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ─── Template Renderer ───────────────────────────────────────────────────────

/**
 * Loads an HTML template from /emails/ and replaces {{key}} placeholders.
 * Supports nested values via dot notation: {{task.title}}
 */
function renderTemplate(templateName, data) {
  const templatePath = path.join(__dirname, '../emails', `${templateName}.html`);
  let html = fs.readFileSync(templatePath, 'utf8');

  // Flatten nested object for simple key replacement
  const flatten = (obj, prefix = '') =>
    Object.entries(obj || {}).reduce((acc, [key, val]) => {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      if (val && typeof val === 'object' && !Array.isArray(val) && !(val instanceof Date)) {
        Object.assign(acc, flatten(val, fullKey));
      } else {
        acc[fullKey] = val instanceof Date ? val.toLocaleDateString() : String(val ?? '');
      }
      return acc;
    }, {});

  const flatData = flatten(data);
  Object.entries(flatData).forEach(([key, val]) => {
    html = html.replaceAll(`{{${key}}}`, val);
  });

  return html;
}

// ─── Send ────────────────────────────────────────────────────────────────────

async function sendEmail({ to, subject, template, data }) {
  // In development without real credentials, just log
  if (process.env.NODE_ENV === 'development' && !process.env.EMAIL_PASS?.trim()) {
    console.log(`📧 [DEV EMAIL] To: ${to} | Subject: ${subject} | Template: ${template}`);
    console.log('   Data:', JSON.stringify(data, null, 2));
    return;
  }

  const html = renderTemplate(template, data);

  await transport.sendMail({
    from: `"TaskForge" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });

  console.log(`✅ Email sent to ${to}: ${subject}`);
}

module.exports = { sendEmail };
