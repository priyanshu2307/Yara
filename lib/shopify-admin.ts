import "server-only";

/**
 * Shopify Admin API access (server only). Configure ONE of these in Vercel env vars:
 *  - SHOPIFY_ADMIN_CLIENT_ID + SHOPIFY_ADMIN_CLIENT_SECRET: an app from the Shopify Dev Dashboard
 *    installed on this store (token is fetched with the client-credentials grant and refreshed daily), or
 *  - SHOPIFY_ADMIN_ACCESS_TOKEN: a fixed Admin API token (older "custom app" style).
 * Scopes needed for wholesale: read_customers, write_customers.
 */
const domain = process.env.SHOPIFY_STORE_DOMAIN;
const VERSION = "2025-01";

let cached: { token: string; expires: number } | null = null;

export const hasAdminAccess = () =>
  Boolean(
    domain &&
      (process.env.SHOPIFY_ADMIN_ACCESS_TOKEN ||
        (process.env.SHOPIFY_ADMIN_CLIENT_ID && process.env.SHOPIFY_ADMIN_CLIENT_SECRET)),
  );

async function token() {
  if (process.env.SHOPIFY_ADMIN_ACCESS_TOKEN) return process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const res = await fetch(`https://${domain}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.SHOPIFY_ADMIN_CLIENT_ID!,
      client_secret: process.env.SHOPIFY_ADMIN_CLIENT_SECRET!,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Shopify admin token request failed (${res.status})`);
  const data = (await res.json()) as { access_token: string; expires_in?: number };
  cached = { token: data.access_token, expires: Date.now() + (data.expires_in ?? 3600) * 1000 };
  return cached.token;
}

export async function adminFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${domain}/admin/api/${VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": await token() },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  const json = (await res.json()) as { data?: T; errors?: unknown };
  if (!res.ok || json.errors || !json.data) throw new Error(`Shopify admin error: ${JSON.stringify(json.errors ?? res.status)}`);
  return json.data;
}

/** Numeric customer id → admin URL, e.g. for links in emails. */
export function adminCustomerUrl(numericId: string) {
  const store = domain?.replace(".myshopify.com", "");
  return `https://admin.shopify.com/store/${store}/customers/${numericId}`;
}
