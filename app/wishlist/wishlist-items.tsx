"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product-grid";
import { useWishlist } from "@/lib/wishlist";

export function WishlistItems() {
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line px-6 py-16 text-center">
        <p className="text-muted">Nothing saved yet.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block bg-foreground px-7 py-3 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
        >
          Discover the collection
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
