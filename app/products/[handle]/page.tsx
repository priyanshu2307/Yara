import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct } from "@/lib/data";
import { site } from "@/lib/site";
import { formatMoney } from "@/lib/shopify";
import { getSpecs } from "@/lib/specs";
import { TrustBar } from "@/components/trust-bar";
import { WishlistButton } from "@/components/wishlist-button";
import { ProductGallery } from "@/components/product-gallery";
import { VariantPicker } from "./variant-picker";
import { PixelViewContent } from "./pixel-view";

async function ProductDetail({ params }: { params: PageProps<"/products/[handle]">["params"] }) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();
  const specs = getSpecs(product.specs);

  const images = product.images.nodes.length
    ? product.images.nodes
    : product.featuredImage
      ? [product.featuredImage]
      : [];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
      <div className="min-w-0 md:sticky md:top-24 md:self-start">
        <ProductGallery images={images} title={product.title} />
      </div>

      <div className="md:sticky md:top-24 md:self-start">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-display text-4xl leading-tight">{product.title}</h1>
          <WishlistButton
            product={{
              id: product.id,
              title: product.title,
              handle: product.handle,
              availableForSale: product.availableForSale,
              priceRange: product.priceRange,
              featuredImage: product.featuredImage,
            }}
            className="shrink-0 border border-line"
          />
        </div>
        <p className="mt-3 text-xl font-medium tracking-[0.02em]">{formatMoney(product.priceRange.minVariantPrice)}</p>
        {product.availableForSale && (
          <p className="mt-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-accent">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            Ready to ship
          </p>
        )}
        {specs.rows.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-line py-5 text-sm sm:grid-cols-3">
            {specs.rows.map((r) => (
              <div key={r.label}>
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{r.label}</dt>
                <dd className="mt-0.5">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {specs.instagramUrl && (
          <a
            href={specs.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] underline-offset-4 hover:underline"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            See it worn on Instagram
          </a>
        )}
        <PixelViewContent id={product.id} name={product.title} price={product.priceRange.minVariantPrice} />
        <div className="mt-8">
          <VariantPicker
            productTitle={product.title}
            options={product.options}
            variants={product.variants.nodes}
            certification={{ title: site.certification.title, body: site.certification.body }}
          />
        </div>
        <div className="mt-10 border-t border-line pt-8">
          <TrustBar compact />
        </div>
        {product.descriptionHtml && (
          <div
            className="prose-shop mt-10 border-t border-line pt-8 text-sm leading-relaxed text-foreground/80"
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />
        )}
      </div>
    </div>
  );
}

export default function ProductPage({ params }: PageProps<"/products/[handle]">) {
  return (
    <div className="mx-auto max-w-[1760px] px-4 py-12 sm:px-6 lg:px-10">
      <Suspense
        fallback={
          <div className="grid animate-pulse gap-10 md:grid-cols-2">
            <div className="aspect-[4/5] rounded-md bg-surface" />
            <div className="h-10 w-2/3 rounded bg-surface" />
          </div>
        }
      >
        <ProductDetail params={params} />
      </Suspense>
    </div>
  );
}
