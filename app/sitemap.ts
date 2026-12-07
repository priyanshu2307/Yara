import type { MetadataRoute } from "next";
import { getCollections, getProducts } from "@/lib/data";
import { getActiveCategories, getActiveCuratedCollections } from "@/lib/catalog";
import { SITE_URL } from "@/lib/url";

const PAGES = [
  "", "/shop", "/collections", "/stones", "/bespoke", "/wholesale", "/about", "/appointments", "/contact",
  "/size-guide", "/faq", "/care", "/delivery-returns", "/terms", "/privacy", "/cookies", "/accessibility",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections, curated, categories] = await Promise.all([
    getProducts(250).catch(() => []),
    getCollections().catch(() => []),
    getActiveCuratedCollections().catch(() => []),
    getActiveCategories().catch(() => []),
  ]);
  const handles = new Set([
    ...collections.map((c) => c.handle),
    ...curated.map((c) => c.handle),
  ]);
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p ? 0.7 : 1 })),
    ...categories.map((c) => ({ url: `${SITE_URL}/shop?category=${encodeURIComponent(c.title)}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...[...handles].map((h) => ({ url: `${SITE_URL}/collections/${h}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.handle}`, changeFrequency: "weekly" as const, priority: 0.9 })),
  ];
}
