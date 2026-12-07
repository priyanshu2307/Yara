"use server";

import { randomBytes } from "node:crypto";
import { shopifyFetch } from "./shopify";

export type SubscribeState = { status: "idle" | "success" | "error"; message?: string };

const ADMIN_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;

/** Birthdays can only be stored with an Admin API token (Storefront API has no field for it). */
export async function canSaveBirthday() {
  return Boolean(ADMIN_TOKEN);
}

/** Store MM/DD on the customer as metafield custom.birthday (needs read/write_customers scopes). */
async function saveBirthday(email: string, birthday: string) {
  if (!ADMIN_TOKEN) return;
  const admin = async <T,>(query: string, variables: Record<string, unknown>) => {
    const res = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/api/2025-01/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": ADMIN_TOKEN },
      body: JSON.stringify({ query, variables }),
    });
    return (await res.json()) as { data: T };
  };
  const found = await admin<{ customers: { nodes: { id: string }[] } }>(
    `query($q: String!) { customers(first: 1, query: $q) { nodes { id } } }`,
    { q: `email:${JSON.stringify(email)}` },
  );
  const id = found.data?.customers.nodes[0]?.id;
  if (!id) return;
  await admin(
    `mutation($m: [MetafieldsSetInput!]!) { metafieldsSet(metafields: $m) { userErrors { message } } }`,
    { m: [{ ownerId: id, namespace: "custom", key: "birthday", type: "single_line_text_field", value: birthday }] },
  );
}

const CUSTOMER_CREATE = `
  mutation Subscribe($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer { id }
      customerUserErrors { code message }
    }
  }
`;

/**
 * Adds the email to Shopify as a customer who accepts marketing, so it shows up in
 * Shopify admin → Customers (and Shopify Email / Klaviyo can pick it up).
 */
export async function subscribe(_: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  try {
    const data = await shopifyFetch<{
      customerCreate: { customerUserErrors: { code: string; message: string }[] };
    }>(CUSTOMER_CREATE, {
      // Storefront API requires a password; the customer never uses it (they can reset it later).
      input: { email, acceptsMarketing: true, password: randomBytes(24).toString("base64url") },
    });
    const errors = data.customerCreate.customerUserErrors;
    // Already a customer → treat as subscribed rather than leaking whether the email exists.
    if (errors.length && !errors.some((e) => e.code === "TAKEN" || e.code === "CUSTOMER_DISABLED")) {
      return { status: "error", message: "We couldn't sign you up right now. Please try again." };
    }
    const birthday = String(formData.get("birthday") ?? "").trim();
    if (/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/.test(birthday)) {
      await saveBirthday(email, birthday).catch(() => {});
    }
    return { status: "success", message: "Thank you, you're on the list." };
  } catch {
    return { status: "error", message: "We couldn't sign you up right now. Please try again." };
  }
}
