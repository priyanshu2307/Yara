/** Public site address used in the sitemap, robots.txt and share previews. Set NEXT_PUBLIC_SITE_URL once the custom domain is live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yara-red.vercel.app").replace(/\/$/, "");
