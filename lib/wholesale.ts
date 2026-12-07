import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "./url";

/** Tag Shopify customers get when they apply, and when they are approved. */
export const APPLICANT_TAG = "wholesale-applicant";
export const PARTNER_TAG = "wholesale";

/** Where applications are emailed. Override with WHOLESALE_TO in Vercel env vars. */
export const wholesaleInbox = () => process.env.WHOLESALE_TO ?? "sales@yaranewyork.com";

const secret = () => process.env.WHOLESALE_SECRET ?? "";
export const canSignLinks = () => secret().length >= 16;

function sign(customerId: string) {
  return createHmac("sha256", secret()).update(`approve:${customerId}`).digest("base64url");
}

export function verify(customerId: string, sig: string) {
  if (!canSignLinks() || !/^\d+$/.test(customerId)) return false;
  const a = Buffer.from(sign(customerId));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Private approval link included in the application email to the sales inbox. */
export function approveUrl(customerId: string) {
  return `${SITE_URL}/wholesale/approve?c=${customerId}&s=${sign(customerId)}`;
}

/** Shopify-hosted partner sign-in (email + one-time code). */
export function partnerLoginUrl() {
  const shopId = process.env.NEXT_PUBLIC_SHOPIFY_SHOP_ID;
  return shopId ? `https://shopify.com/${shopId}/account` : `${SITE_URL}/wholesale`;
}
