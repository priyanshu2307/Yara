"use client";

import Link from "next/link";
import { useWishlist } from "@/lib/wishlist";
import type { ProductCard } from "@/lib/types";
import { HeartIcon } from "./icons";

export function WishlistButton({ product, className = "" }: { product: ProductCard; className?: string }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.id);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(product);
      }}
      className={`grid h-9 w-9 place-items-center rounded-full bg-background/90 transition hover:text-accent ${saved ? "text-accent" : ""} ${className}`}
    >
      <HeartIcon filled={saved} width={18} height={18} />
    </button>
  );
}

export function WishlistLink() {
  const { items } = useWishlist();
  return (
    <Link href="/wishlist" aria-label={`Wishlist (${items.length})`} className="relative transition hover:text-champagne">
      <HeartIcon />
      {items.length > 0 && (
        <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-champagne px-1 text-[10px] leading-none text-foreground">
          {items.length}
        </span>
      )}
    </Link>
  );
}
