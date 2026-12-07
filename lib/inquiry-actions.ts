"use server";

import { site } from "./site";

export type InquiryResult = { ok: true } | { ok: false; reason: "not-configured" | "invalid" | "failed" };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Emails a website inquiry to the team through Resend (https://resend.com).
 * Needs RESEND_API_KEY in Vercel env vars. RESEND_FROM is the sender, e.g. "Yara New York <hello@yaranewyork.com>"
 * (the domain must be verified in Resend). INQUIRY_TO overrides the recipient (defaults to the contact email).
 * Without a key it returns "not-configured" and the form falls back to the visitor's email app.
 */
export async function sendInquiry(subject: string, entries: [string, string][], honeypot: string): Promise<InquiryResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, reason: "not-configured" };
  if (honeypot) return { ok: true }; // bot filled the hidden field: pretend success, send nothing

  const clean = entries
    .slice(0, 20)
    .map(([k, v]) => [String(k).slice(0, 80), String(v).trim().slice(0, 4000)] as const);
  const replyTo = clean.find(([k, v]) => /email/i.test(k) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))?.[1];
  if (!replyTo) return { ok: false, reason: "invalid" };

  const rows = clean
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v || "-")}</td></tr>`)
    .join("");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Yara website <onboarding@resend.dev>",
        to: [process.env.INQUIRY_TO ?? site.contact.email],
        reply_to: replyTo,
        subject: `${subject.slice(0, 100)} from ${clean.find(([k]) => /name/i.test(k))?.[1] || replyTo}`,
        text: clean.map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
        html: `<h2 style="font-family:Georgia,serif;font-weight:normal">${esc(subject)}</h2><table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
      }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
