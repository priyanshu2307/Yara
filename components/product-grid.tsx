import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/shopify";
import { getSpecs } from "@/lib/specs";
import { listingPhotos } from "@/lib/product-photos";
import type { ProductCard as Product } from "@/lib/types";
import { WishlistButton } from "./wishlist-button";

export function ProductCard({ product: p, sizes, badge }: { product: Product; sizes?: string; badge?: string }) {
  const { rows } = getSpecs(p.specs);
  // Cleaned-up listing photos (white square, piece centered) when we have them; else Shopify's.
  const local = listingPhotos(p.handle);
  const mainSrc = local ? local.main : p.featuredImage?.url;
  // Second photo fades in on hover.
  const altSrc = local ? local.hover : p.images?.nodes.find((img) => img.url !== p.featuredImage?.url)?.url;
  const imgSizes = sizes ?? "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";
  return (
    <div className="relative">
      <Link href={`/products/${p.handle}`} className="group block">
        <div className="relative aspect-square overflow-hidden bg-surface">
          {mainSrc && (
            <Image
              src={mainSrc}
              alt={p.featuredImage?.altText ?? p.title}
              fill
              sizes={imgSizes}
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          )}
          {altSrc && (
            <Image
              src={altSrc}
              alt=""
              fill
              sizes={imgSizes}
              className="object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
          {!p.availableForSale ? (
            <span className="absolute left-2 top-2 bg-background px-2 py-0.5 text-[11px] uppercase tracking-[0.15em]">Sold out</span>
          ) : (
            badge && (
              <span className="absolute left-2 top-2 bg-foreground px-2 py-0.5 text-[11px] uppercase tracking-[0.15em] text-background">
                {badge}
              </span>
            )
          )}
        </div>
        <div className="mt-4 text-center">
          <h3 className="line-clamp-2 font-display text-[1.2rem] font-medium leading-snug">{p.title}</h3>
          {rows.length > 0 && (
            <p className="mt-1.5 line-clamp-1 text-[0.8125rem] text-muted">
              {rows
                .filter((r) => r.label !== "Size")
                .map((r) => r.value)
                .join(" · ")}
            </p>
          )}
          <p className="mt-2 text-[0.9375rem] font-medium tracking-[0.03em]">
            {formatMoney(p.priceRange.minVariantPrice)}
          </p>
          {p.availableForSale && (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-accent">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              Ready to ship
            </p>
          )}
        </div>
      </Link>
      <WishlistButton product={p} className="absolute right-2 top-2" />
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line px-6 py-16 text-center text-muted">
        No products yet. Add products in your Shopify admin and they will appear here.
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="animate-pulse">
          <div className="aspect-square bg-surface" />
          <div className="mt-3 h-4 w-2/3 rounded bg-surface" />
        </li>
      ))}
    </ul>
  );
}
