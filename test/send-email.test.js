const assert = require('node:assert/strict');
const test = require('node:test');
const nodemailer = require('nodemailer');
const { handler } = require('../netlify/functions/send-email');

const smtpVariables = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_EMAIL'];
const originalEnvironment = Object.fromEntries(
  smtpVariables.map(name => [name, process.env[name]])
);

function configureSmtp() {
  process.env.SMTP_HOST = 'smtp.example.com';
  process.env.SMTP_PORT = '587';
  process.env.SMTP_USER = 'portfolio@example.com';
  process.env.SMTP_PASS = 'test-password';
  process.env.CONTACT_EMAIL = 'owner@example.com';
}

function restoreEnvironment() {
  smtpVariables.forEach(name => {
    if (originalEnvironment[name] === undefined) delete process.env[name];
    else process.env[name] = originalEnvironment[name];
  });
}

test('rejects methods other than POST', async () => {
  const result = await handler({ httpMethod: 'GET' });

  assert.equal(result.statusCode, 405);
});

test('rejects invalid form fields before contacting SMTP', async () => {
  const result = await handler({
    httpMethod: 'POST',
    body: JSON.stringify({ name: 'Cleiton' }),
  });

  assert.equal(result.statusCode, 400);
});

test('reports missing SMTP configuration instead of confirming delivery', async () => {
  smtpVariables.forEach(name => delete process.env[name]);

  try {
    const result = await handler({
      httpMethod: 'POST',
      body: JSON.stringify({
        name: 'Visitor',
        email: 'visitor@example.com',
        subject: 'Project',
        message: 'Hello',
      }),
    });

    assert.equal(result.statusCode, 503);
    assert.equal(JSON.parse(result.body).ok, undefined);
  } finally {
    restoreEnvironment();
  }
});

test('sends validated messages to the configured contact address', async () => {
  configureSmtp();
  const originalCreateTransport = nodemailer.createTransport;
  let sentMessage;

  nodemailer.createTransport = () => ({
    sendMail: async message => {
      sentMessage = message;
    },
  });

  try {
    const result = await handler({
      httpMethod: 'POST',
      body: JSON.stringify({
        name: 'Visitor',
        email: 'visitor@example.com',
        subject: 'Project',
        message: 'Hello',
      }),
    });

    assert.equal(result.statusCode, 200);
    assert.equal(JSON.parse(result.body).ok, true);
    assert.equal(sentMessage.to, 'owner@example.com');
    assert.equal(sentMessage.replyTo, 'visitor@example.com');
    assert.match(sentMessage.text, /Hello/);
  } finally {
    nodemailer.createTransport = originalCreateTransport;
    restoreEnvironment();
  }
});
