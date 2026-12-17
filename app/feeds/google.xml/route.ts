import { cacheLife, cacheTag } from "next/cache";
import { shopifyFetch } from "@/lib/shopify";
import { SPEC_KEYS } from "@/lib/queries";
import { listingPhotos } from "@/lib/product-photos";
import { getSpecs } from "@/lib/specs";
import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/url";
import type { Product } from "@/lib/types";

/**
 * Google Merchant Center product feed (RSS 2.0 + g: namespace), so free Google
 * Shopping listings link to yaranewyork.com rather than Shopify's own storefront.
 * Merchant Center fetches it daily: Products → Feeds → Scheduled fetch.
 */

type FeedProduct = Pick<Product, "title" | "handle" | "description" | "availableForSale" | "featuredImage" | "images" | "specs" | "vendor"> & {
  id: string;
  productType: string;
  variants: { nodes: { price: { amount: string; currencyCode: string } }[] };
};

const SPECS = `specs: metafields(identifiers: [${SPEC_KEYS.map((k) => `{ namespace: "custom", key: "${k}" }`).join(", ")}]) { key value }`;
const FEED_QUERY = `
  query Feed($after: String) @inContext(country: US, language: EN) {
    products(first: 250, after: $after) {
      pageInfo { hasNextPage endCursor }
      nodes {
        id title handle description productType vendor availableForSale
        featuredImage { url altText width height }
        images(first: 6) { nodes { url altText width height } }
        variants(first: 1) { nodes { price { amount currencyCode } } }
        ${SPECS}
      }
    }
  }
`;

async function getFeedProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  const all: FeedProduct[] = [];
  let after: string | null = null;
  do {
    const data: { products: { pageInfo: { hasNextPage: boolean; endCursor: string }; nodes: FeedProduct[] } } =
      await shopifyFetch(FEED_QUERY, { after });
    all.push(...data.products.nodes);
    after = data.products.pageInfo.hasNextPage ? data.products.pageInfo.endCursor : null;
  } while (after);
  const hidden = new Set(site.hiddenProducts);
  return all.filter((p) => !hidden.has(p.handle));
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");

const tag = (name: string, value: string | undefined) => (value ? `<g:${name}>${esc(value)}</g:${name}>` : "");

function item(p: FeedProduct) {
  const price = p.variants.nodes[0]?.price;
  if (!price || Number(price.amount) <= 0) return null;

  const local = listingPhotos(p.handle);
  const shopifyImages = (p.images.nodes.length ? p.images.nodes : p.featuredImage ? [p.featuredImage] : []).map((i) => i.url);
  const images = [
    ...(local ? [`${SITE_URL}${local.main}`, ...(local.hover ? [`${SITE_URL}${local.hover}`] : [])] : []),
    ...shopifyImages,
  ];
  if (!images.length) return null;

  const specs = getSpecs(p.specs);
  const specLine = specs.rows.map((r) => `${r.label}: ${r.value}`).join(". ");
  const description = (p.description.trim() || p.title) + (specLine ? `\n\n${specLine}.` : "");
  const gold = specs.rows.find((r) => r.label === "Gold")?.value;
  const numericId = p.id.split("/").pop()!;

  return `<item>
${tag("id", `yara_${numericId}`)}
<title>${esc(p.title.slice(0, 150))}</title>
<description>${esc(description.slice(0, 5000))}</description>
<link>${SITE_URL}/products/${p.handle}</link>
${tag("image_link", images[0])}
${images.slice(1, 11).map((u) => tag("additional_image_link", u)).join("\n")}
${tag("availability", p.availableForSale ? "in_stock" : "out_of_stock")}
${tag("price", `${Number(price.amount).toFixed(2)} ${price.currencyCode}`)}
${tag("brand", site.name)}
${tag("condition", "new")}
${tag("identifier_exists", "no")}
${tag("google_product_category", "188")}
${tag("product_type", p.productType || undefined)}
${tag("material", gold)}
${tag("age_group", "adult")}
${tag("gender", "unisex")}
</item>`;
}

export async function GET() {
  const products = await getFeedProducts();
  const items = products.map(item).filter(Boolean).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${esc(site.name)}</title>
<link>${SITE_URL}</link>
<description>${esc(site.name)} fine jewelry</description>
${items}
</channel>
</rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
