const nodemailer = require('nodemailer');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS = {
  name: 120,
  email: 254,
  subject: 160,
  message: 5000,
};

function respond(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(body),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return respond(405, { error: 'method_not_allowed' });
  }

  let payload;
  try {
    const body = event.isBase64Encoded
      ? Buffer.from(event.body || '', 'base64').toString('utf8')
      : event.body || '';
    payload = JSON.parse(body);
  } catch {
    return respond(400, { error: 'invalid_json' });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return respond(400, { error: 'invalid_payload' });
  }

  const fields = {};
  for (const [field, maxLength] of Object.entries(MAX_LENGTHS)) {
    if (typeof payload[field] !== 'string') {
      return respond(400, { error: 'invalid_fields' });
    }

    fields[field] = payload[field].trim();
    if (!fields[field] || fields[field].length > maxLength) {
      return respond(400, { error: 'invalid_fields' });
    }
  }

  if (!EMAIL_PATTERN.test(fields.email)) {
    return respond(400, { error: 'invalid_email' });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.error('Contact email is unavailable: SMTP environment variables are not configured.');
    return respond(503, { error: 'email_service_unavailable' });
  }

  const port = Number(SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('Contact email is unavailable: SMTP_PORT is invalid.');
    return respond(503, { error: 'email_service_unavailable' });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: SMTP_USER,
      to: process.env.CONTACT_EMAIL || 'cleiton.v.pinheiro@gmail.com',
      replyTo: fields.email,
      subject: `Portfolio contact: ${fields.subject.replace(/[\r\n]+/g, ' ')}`,
      text: [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Subject: ${fields.subject}`,
        '',
        fields.message,
      ].join('\n'),
    });
  } catch (error) {
    console.error('Contact email delivery failed:', error.message);
    return respond(502, { error: 'email_delivery_failed' });
  }

  return respond(200, { ok: true });
};
