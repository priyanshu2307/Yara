"use client";

import { useSyncExternalStore } from "react";
import type { ProductCard } from "./types";

// Per-browser wishlist kept in localStorage. It stores a snapshot of the product card so the
// wishlist page renders without an extra Shopify request; prices refresh on the product page.
// Upgrade path: sync to the customer's account (Shopify metafield) once accounts are in use.

const KEY = "yara:wishlist";
const EMPTY: ProductCard[] = [];
const listeners = new Set<() => void>();
let cache: ProductCard[] | null = null;

function read(): ProductCard[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    cache = [];
  }
  return cache!;
}

function write(items: ProductCard[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Private mode / storage blocked: keep it in memory for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useWishlist() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    items,
    has: (id: string) => items.some((p) => p.id === id),
    toggle: (product: ProductCard) =>
      write(
        items.some((p) => p.id === product.id)
          ? items.filter((p) => p.id !== product.id)
          : [product, ...items],
      ),
  };
}
