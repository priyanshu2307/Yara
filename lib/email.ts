import "server-only";

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** True when emails can be sent (RESEND_API_KEY is set in Vercel). */
export const canEmail = () => Boolean(process.env.RESEND_API_KEY);

/**
 * True when the sender is on your own verified domain (RESEND_FROM set). Resend's shared
 * test sender only delivers to the Resend account owner, so emails to customers need this.
 */
export const canEmailCustomers = () => canEmail() && Boolean(process.env.RESEND_FROM);

/** Sends one email through Resend (https://resend.com). Returns false if not configured or it failed. */
export async function sendEmail(msg: {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  bcc?: string[];
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Yara website <onboarding@resend.dev>",
        to: msg.to,
        bcc: msg.bcc,
        reply_to: msg.replyTo,
        subject: msg.subject.slice(0, 150),
        text: msg.text,
        html: msg.html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Simple branded email layout. `body` is trusted HTML built by our own code (escape user input first). */
export function emailLayout(title: string, body: string) {
  return `<div style="background:#f7f1e8;padding:32px 16px"><div style="max-width:560px;margin:0 auto;background:#fff;padding:32px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0e291b">
<p style="font-family:Georgia,serif;font-size:22px;letter-spacing:2px;margin:0 0 24px">YARA <span style="font-size:11px;letter-spacing:3px">NEW YORK</span></p>
<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:22px;margin:0 0 16px">${esc(title)}</h1>
${body}
</div></div>`;
}

export function rowsTable(entries: readonly (readonly [string, string])[]) {
  return `<table style="font-size:14px;border-collapse:collapse">${entries
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v || "-")}</td></tr>`,
    )
    .join("")}</table>`;
}

export const button = (href: string, label: string) =>
  `<p style="margin:28px 0"><a href="${esc(href)}" style="background:#0e291b;color:#fff;text-decoration:none;padding:14px 28px;font-size:12px;letter-spacing:2px;text-transform:uppercase">${esc(label)}</a></p>`;
