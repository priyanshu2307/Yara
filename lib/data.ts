import { cacheLife, cacheTag } from "next/cache";
import { shopifyFetch } from "./shopify";
import {
  COLLECTIONS_QUERY,
  COLLECTION_PRODUCTS_QUERY,
  PRODUCTS_QUERY,
  PRODUCT_BY_HANDLE_QUERY,
} from "./queries";
import { site } from "./site";
import type { Collection, Product, ProductCard } from "./types";

const hidden = new Set(site.hiddenProducts);
const visible = <T extends { handle: string }>(products: T[]) => products.filter((p) => !hidden.has(p.handle));

export type ProductSort = "new" | "bestsellers";

export async function getProducts(first = 24, query?: string, sort: ProductSort = "new") {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const data = await shopifyFetch<{ products: { nodes: ProductCard[] } }>(PRODUCTS_QUERY, {
    first,
    query,
    ...(sort === "bestsellers" ? { sortKey: "BEST_SELLING", reverse: false } : { sortKey: "CREATED_AT", reverse: true }),
  });
  return visible(data.products.nodes);
}

export async function getProduct(handle: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", `product:${handle}`);
  const data = await shopifyFetch<{ product: Product | null }>(PRODUCT_BY_HANDLE_QUERY, {
    handle,
  });
  return data.product && !hidden.has(data.product.handle) ? data.product : null;
}

export async function getCollections() {
  "use cache";
  cacheLife("hours");
  cacheTag("collections");
  const data = await shopifyFetch<{ collections: { nodes: Collection[] } }>(COLLECTIONS_QUERY);
  // "frontpage" is Shopify's default internal collection: hide it from navigation.
  return data.collections.nodes.filter((c) => c.handle !== "frontpage");
}

export async function getCollection(handle: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("collections", `collection:${handle}`);
  const data = await shopifyFetch<{
    collection: (Collection & { products: { nodes: ProductCard[] } }) | null;
  }>(COLLECTION_PRODUCTS_QUERY, { handle });
  return data.collection && { ...data.collection, products: { nodes: visible(data.collection.products.nodes) } };
}
