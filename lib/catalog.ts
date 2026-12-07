import { cacheLife, cacheTag } from "next/cache";
import { getCollection, getProducts } from "./data";
import { site } from "./site";

/** Storefront search for a category: Shopify product type or a tag with the same name. */
export function categoryQuery(title: string) {
  const v = title.replace(/["\\]/g, "");
  return `(product_type:"${v}" OR tag:"${v}")`;
}

/**
 * Categories (Rings, Necklaces, …) that currently have at least one product.
 * Empty categories are hidden everywhere and reappear on their own once a matching
 * product is added in Shopify.
 */
export async function getActiveCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const counts = await Promise.all(
    site.categories.map((c) => getProducts(1, categoryQuery(c.title)).then((p) => p.length)),
  );
  return site.categories.filter((_, i) => counts[i] > 0);
}

/** Does a curated edit (Emeralds, Rubies, …) have any products right now? */
async function curatedHasProducts(c: (typeof site.collections)[number]) {
  const shopify = await getCollection(c.handle);
  if (shopify) return shopify.products.nodes.length > 0;
  return (await getProducts(1, c.query)).length > 0;
}

/** Curated edits that currently have at least one product. */
export async function getActiveCuratedCollections() {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", "collections");
  const has = await Promise.all(site.collections.map(curatedHasProducts));
  return site.collections.filter((_, i) => has[i]);
}
