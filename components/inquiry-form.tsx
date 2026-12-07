"use client";

import { useState } from "react";
import { sendInquiry } from "@/lib/inquiry-actions";
import { applyWholesale } from "@/lib/wholesale-actions";
import { site } from "@/lib/site";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; textarea?: boolean };

/**
 * Inquiry form. Sends straight to the team's inbox through Resend when RESEND_API_KEY is set
 * (see lib/inquiry-actions.ts); otherwise it opens the visitor's email app with the message ready.
 * WhatsApp is always offered as a second option.
 */
export function InquiryForm({
  subject,
  fields,
  submitLabel = "Send inquiry",
  kind = "inquiry",
  mailTo,
  successMessage = "Thank you. Your message is with our team and we will reply within one business day.",
}: {
  subject: string;
  fields: Field[];
  submitLabel?: string;
  /** "wholesale" sends a partner application (see lib/wholesale-actions.ts). */
  kind?: "inquiry" | "wholesale";
  /** Email address used when falling back to the visitor's email app. */
  mailTo?: string;
  successMessage?: string;
}) {
  const { whatsapp } = site.contact;
  const email = mailTo ?? site.contact.email;
  const [sent, setSent] = useState<"server" | "email" | "whatsapp" | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    return fields
      .map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim() || "-"}`)
      .join("\n");
  }

  async function submit(form: HTMLFormElement) {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setBusy(true);
    setError("");
    const entries = fields.map((f) => [f.label, String(data.get(f.name) ?? "")] as [string, string]);
    const honeypot = String(data.get("company_website") ?? "");
    const res = await (kind === "wholesale" ? applyWholesale(entries, honeypot) : sendInquiry(subject, entries, honeypot)).catch(() => ({ ok: false as const, reason: "failed" as const }));
    setBusy(false);
    if (res.ok) {
      form.reset();
      setSent("server");
    } else if (res.reason === "not-configured") {
      send(form, "email");
    } else {
      setError(
        res.reason === "invalid"
          ? "Please check your email address."
          : `Something went wrong. Please email us at ${email} or try WhatsApp.`,
      );
    }
  }

  function send(form: HTMLFormElement, via: "email" | "whatsapp") {
    if (!form.reportValidity()) return;
    const body = compose(form);
    const url =
      via === "email"
        ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        : `https://wa.me/${whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;
    if (via === "email") window.location.href = url;
    else window.open(url, "_blank", "noopener");
    setSent(via);
  }

  const input =
    "w-full border-b border-line bg-transparent py-3 text-sm outline-none transition focus:border-foreground";

  if (!email && !whatsapp) {
    return (
      <p className="rounded border border-dashed border-line p-6 text-sm text-muted">
        Inquiries aren&apos;t set up yet. Add a contact email or WhatsApp number in <code>lib/site.ts</code>.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email) submit(e.currentTarget);
        else send(e.currentTarget, "whatsapp");
      }} className="grid gap-6 sm:grid-cols-2">
      {/* Spam trap: hidden from people, bots fill it in. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {fields.map((f) => (
        <label key={f.name} className={f.textarea ? "sm:col-span-2" : ""}>
          <span className="text-xs uppercase tracking-[0.15em] text-muted">
            {f.label}
            {f.required && " *"}
          </span>
          {f.options ? (
            <select name={f.name} required={f.required} className={input} defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : f.textarea ? (
            <textarea name={f.name} required={f.required} rows={4} className={input} />
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} className={input} />
          )}
        </label>
      ))}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        {email && (
          <button
            type="submit"
            disabled={busy}
            className="bg-foreground disabled:opacity-60 px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
          >
            {busy ? "Sending…" : submitLabel}
          </button>
        )}
        {whatsapp && (
          <button
            type="button"
            onClick={(e) => e.currentTarget.form && send(e.currentTarget.form, "whatsapp")}
            className="border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background"
          >
            Send via WhatsApp
          </button>
        )}
        {sent && (
          <p role="status" className="text-sm text-muted">
            {sent === "server"
              ? successMessage
              : `Your ${sent === "email" ? "email app" : "WhatsApp"} should open with your message ready to send.`}
          </p>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
