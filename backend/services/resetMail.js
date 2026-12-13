import nodemailer from 'nodemailer';

let transport;

export function resetMailAvailable() {
  return Boolean(process.env.SMTP_URL && process.env.MAIL_FROM && process.env.APP_ORIGIN);
}

export function sendResetMail(email, token) {
  transport ??= nodemailer.createTransport(process.env.SMTP_URL);
  const link = new URL('/reset-password', process.env.APP_ORIGIN);
  link.searchParams.set('token', token);

  return transport.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: 'Reset your Skill Navigator password',
    text: `Reset your password using this link within 30 minutes:\n${link}\n\nIf you did not request a reset, you can ignore this email.`,
  });
}
