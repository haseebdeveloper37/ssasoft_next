import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Reusable SMTP mailer. Configured only through standard environment variables,
 * so switching from a local test mailbox to Brevo (or any SMTP provider) needs
 * no code change — just different values in the environment:
 *
 *   SMTP_HOST   e.g. smtp-relay.brevo.com
 *   SMTP_PORT   587 (STARTTLS) or 465 (implicit TLS)
 *   SMTP_USER   SMTP login
 *   SMTP_PASS   SMTP password / key
 *   SMTP_FROM   verified sender, e.g. "SSA Soft <contactus@ssasoft.com>"
 *
 * Optional:
 *   SMTP_SECURE       "true"/"false" — overrides the port-based TLS default
 *   CONTACT_TO_EMAIL  where form submissions are delivered (defaults to SMTP_FROM)
 */

export class MailerConfigError extends Error {}

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
};

function readConfig(): SmtpConfig {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_SECURE } = process.env;
  const missing = Object.entries({ SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) throw new MailerConfigError(`Missing SMTP environment variables: ${missing.join(", ")}`);

  // SMTP_FROM must contain an email address, either bare or as "Name <address>".
  if (!/[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+/.test(SMTP_FROM!)) {
    throw new MailerConfigError('SMTP_FROM must include an email address, e.g. "SSA Soft <contact@example.com>"');
  }

  const port = Number(SMTP_PORT);
  if (!Number.isInteger(port) || port <= 0) throw new MailerConfigError(`Invalid SMTP_PORT: ${SMTP_PORT}`);

  // Port 465 uses implicit TLS; 587/25/2525 upgrade with STARTTLS.
  const secure = SMTP_SECURE ? SMTP_SECURE.toLowerCase() === "true" : port === 465;

  return { host: SMTP_HOST!, port, secure, user: SMTP_USER!, pass: SMTP_PASS!, from: SMTP_FROM! };
}

let cached: { key: string; transporter: Transporter } | null = null;

function getTransporter(config: SmtpConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cached?.key === key) return cached.transporter;
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure, // never send credentials over an unencrypted connection
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 30_000,
  });
  cached = { key, transporter };
  return transporter;
}

export type MailMessage = {
  to?: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

/** Sends an email. `to` defaults to CONTACT_TO_EMAIL, then SMTP_FROM. */
export async function sendMail(message: MailMessage) {
  const config = readConfig();
  const to = message.to || process.env.CONTACT_TO_EMAIL || config.from;
  return getTransporter(config).sendMail({ from: config.from, ...message, to });
}
