"use server";

import { redirect } from "next/navigation";
import { button, canEmail, canEmailCustomers, emailLayout, esc, rowsTable, sendEmail } from "./email";
import { adminCustomerUrl, adminFetch, hasAdminAccess } from "./shopify-admin";
import {
  APPLICANT_TAG,
  PARTNER_TAG,
  approveUrl,
  canSignLinks,
  partnerLoginUrl,
  verify,
  wholesaleInbox,
} from "./wholesale";

export type ApplyResult = { ok: true } | { ok: false; reason: "not-configured" | "invalid" | "failed" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Finds the customer by email or creates them, then tags them as a wholesale applicant. Returns the numeric id. */
async function saveApplicant(email: string, name: string, note: string) {
  const found = await adminFetch<{ customers: { nodes: { id: string }[] } }>(
    `query($q: String!) { customers(first: 1, query: $q) { nodes { id } } }`,
    { q: `email:${JSON.stringify(email)}` },
  );
  let gid: string | undefined = found.customers.nodes[0]?.id;
  if (!gid) {
    const [firstName, ...rest] = name.trim().split(/\s+/);
    const created = await adminFetch<{
      customerCreate: { customer: { id: string } | null; userErrors: { message: string }[] };
    }>(
      `mutation($input: CustomerInput!) { customerCreate(input: $input) { customer { id } userErrors { message } } }`,
      { input: { email, firstName, lastName: rest.join(" ") || undefined, note, tags: [APPLICANT_TAG] } },
    );
    gid = created.customerCreate.customer?.id;
    if (!gid) throw new Error(created.customerCreate.userErrors.map((e) => e.message).join("; "));
  } else {
    await adminFetch(`mutation($id: ID!, $tags: [String!]!) { tagsAdd(id: $id, tags: $tags) { userErrors { message } } }`, {
      id: gid,
      tags: [APPLICANT_TAG],
    });
  }
  return gid.split("/").pop()!;
}

/**
 * "Become a partner" form. Emails the application to the sales inbox (with a one-click approve
 * button when Shopify admin access is set up) and saves the applicant in Shopify.
 */
export async function applyWholesale(entries: [string, string][], honeypot: string): Promise<ApplyResult> {
  if (honeypot) return { ok: true };
  if (!canEmail()) return { ok: false, reason: "not-configured" };

  const clean = entries.slice(0, 20).map(([k, v]) => [String(k).slice(0, 80), String(v).trim().slice(0, 4000)] as const);
  const get = (re: RegExp) => clean.find(([k]) => re.test(k))?.[1] ?? "";
  const email = get(/email/i).toLowerCase();
  const name = get(/your name/i) || get(/name/i);
  const business = get(/business name/i);
  if (!EMAIL_RE.test(email) || !name) return { ok: false, reason: "invalid" };

  // Save in Shopify (optional: the email still goes out if this is not set up or fails).
  let customerId: string | null = null;
  if (hasAdminAccess()) {
    const note = `Wholesale application (${new Date().toISOString().slice(0, 10)})\n${clean.map(([k, v]) => `${k}: ${v || "-"}`).join("\n")}`;
    customerId = await saveApplicant(email, name, note).catch((e) => {
      console.error("wholesale: could not save applicant in Shopify", e);
      return null;
    });
  }

  const approve =
    customerId && canSignLinks()
      ? `${button(approveUrl(customerId), "Approve partner")}<p style="color:#666;font-size:12px">Approving tags them <b>${PARTNER_TAG}</b> in Shopify (unlocking wholesale pricing) and emails them how to sign in.${
          customerId ? ` <a href="${adminCustomerUrl(customerId)}" style="color:#2f5d46">View in Shopify</a>` : ""
        }</p>`
      : `<p style="color:#666;font-size:12px;margin-top:24px">To approve: in Shopify admin → Customers, find ${esc(email)} and add the tag <b>${PARTNER_TAG}</b>. They then sign in at ${esc(partnerLoginUrl())} with this email.</p>`;

  const sent = await sendEmail({
    to: [wholesaleInbox()],
    replyTo: email,
    subject: `New wholesale application: ${business || name}`,
    text: `${clean.map(([k, v]) => `${k}: ${v || "-"}`).join("\n")}${customerId && canSignLinks() ? `\n\nApprove: ${approveUrl(customerId)}` : ""}`,
    html: emailLayout(`New wholesale application${business ? `: ${business}` : ""}`, `${rowsTable(clean)}${approve}`),
  });
  if (!sent) return { ok: false, reason: "failed" };

  // Confirmation to the applicant (only from your own verified domain).
  if (canEmailCustomers()) {
    await sendEmail({
      to: [email],
      replyTo: wholesaleInbox(),
      subject: "We received your Yara partner application",
      text: `Dear ${name},\n\nThank you for applying to partner with Yara New York. Our team will review your application and reply within two business days.\n\nYara New York`,
      html: emailLayout(
        "Thank you for your application",
        `<p>Dear ${esc(name)},</p><p>Thank you for applying to partner with Yara New York. Our team will review your application and reply within two business days.</p><p>Warm regards,<br>Yara New York</p>`,
      ),
    });
  }
  return { ok: true };
}

type Customer = { id: string; email: string | null; firstName: string | null; displayName: string; tags: string[]; note: string | null };

/** Used by /wholesale/approve to show who is being approved. */
export async function getApplicant(customerId: string, sig: string): Promise<Customer | null> {
  if (!verify(customerId, sig) || !hasAdminAccess()) return null;
  const data = await adminFetch<{ customer: Customer | null }>(
    `query($id: ID!) { customer(id: $id) { id email firstName displayName tags note } }`,
    { id: `gid://shopify/Customer/${customerId}` },
  );
  return data.customer;
}

/** Approve button on /wholesale/approve: tags the customer as a partner and emails them how to sign in. */
export async function approvePartner(formData: FormData) {
  const c = String(formData.get("c") ?? "");
  const s = String(formData.get("s") ?? "");
  const customer = await getApplicant(c, s);
  if (!customer) redirect("/wholesale");

  await adminFetch(`mutation($id: ID!, $tags: [String!]!) { tagsAdd(id: $id, tags: $tags) { userErrors { message } } }`, {
    id: customer.id,
    tags: [PARTNER_TAG],
  });
  await adminFetch(`mutation($id: ID!, $tags: [String!]!) { tagsRemove(id: $id, tags: $tags) { userErrors { message } } }`, {
    id: customer.id,
    tags: [APPLICANT_TAG],
  });

  let emailed = false;
  if (customer.email && canEmailCustomers()) {
    const login = partnerLoginUrl();
    const name = customer.firstName || customer.displayName;
    emailed = await sendEmail({
      to: [customer.email],
      bcc: [wholesaleInbox()],
      replyTo: wholesaleInbox(),
      subject: "Welcome to Yara New York: your partner account is ready",
      text: `Dear ${name},\n\nYour Yara New York partner account is approved.\n\nSign in: ${login}\nUse this email address (${customer.email}). You'll receive a one-time code by email, no password needed.\n\nOnce signed in, your wholesale pricing applies automatically at checkout.\n\nQuestions? Reply to this email.\n\nYara New York`,
      html: emailLayout(
        "Your partner account is ready",
        `<p>Dear ${esc(name)},</p><p>Welcome to Yara New York. Your partner account has been approved.</p>${button(login, "Sign in to your account")}<p>Sign in with <b>${esc(customer.email)}</b>. We'll email you a one-time code, so there is no password to remember.</p><p>Once you're signed in, your wholesale pricing applies automatically at checkout.</p><p>Questions? Simply reply to this email.</p><p>Warm regards,<br>Yara New York</p>`,
      ),
    });
  }
  redirect(`/wholesale/approve?c=${c}&s=${encodeURIComponent(s)}&done=${emailed ? "1" : "noemail"}`);
}
