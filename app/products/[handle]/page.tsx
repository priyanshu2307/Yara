import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct } from "@/lib/data";
import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/url";
import type { Product } from "@/lib/types";
import { formatMoney } from "@/lib/shopify";
import { getSpecs } from "@/lib/specs";
import { TrustBar } from "@/components/trust-bar";
import { WishlistButton } from "@/components/wishlist-button";
import { ProductGallery } from "@/components/product-gallery";
import { VariantPicker } from "./variant-picker";
import { PixelViewContent } from "./pixel-view";

/** Plain-text description for search results: the Shopify SEO description, else the product copy, else a short default. */
function metaDescription(product: Product) {
  const text = (product.seo?.description || product.description || "").replace(/\s+/g, " ").trim();
  if (!text) return `${product.title}, fine jewelry by ${site.name}. Natural diamonds and colored stones set in gold.`;
  return text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, "")}…` : text;
}

export async function generateMetadata({ params }: PageProps<"/products/[handle]">) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return { title: "Product not found" };
  const seoTitle = product.seo?.title?.trim();
  const title = seoTitle || product.title;
  const description = metaDescription(product);
  const image = product.featuredImage ?? product.images.nodes[0];
  return {
    // A Shopify SEO title that already names the brand is used as is; otherwise the layout adds " · Yara New York".
    title: seoTitle && seoTitle.toLowerCase().includes("yara") ? { absolute: seoTitle } : title,
    description,
    alternates: { canonical: `/products/${product.handle}` },
    openGraph: {
      title,
      description,
      url: `/products/${product.handle}`,
      images: image ? [{ url: image.url, width: image.width, height: image.height, alt: image.altText ?? product.title }] : undefined,
    },
  };
}

/** schema.org Product data so search engines can show price, stock and image in results. */
function ProductJsonLd({ product }: { product: Product }) {
  const url = `${SITE_URL}/products/${product.handle}`;
  const images = (product.images.nodes.length ? product.images.nodes : product.featuredImage ? [product.featuredImage] : [])
    .slice(0, 6)
    .map((i) => i.url);
  const prices = product.variants.nodes.map((v) => Number(v.price.amount)).filter((n) => n > 0);
  const currency = product.priceRange.minVariantPrice.currencyCode;
  const availability = product.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
  const seller = { "@type": "Organization", name: site.name };
  const offers =
    prices.length > 1 && Math.min(...prices) !== Math.max(...prices)
      ? {
          "@type": "AggregateOffer",
          lowPrice: Math.min(...prices).toFixed(2),
          highPrice: Math.max(...prices).toFixed(2),
          offerCount: prices.length,
          priceCurrency: currency,
          availability,
          url,
          seller,
        }
      : {
          "@type": "Offer",
          price: Number(product.priceRange.minVariantPrice.amount).toFixed(2),
          priceCurrency: currency,
          availability,
          itemCondition: "https://schema.org/NewCondition",
          url,
          seller,
        };
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: metaDescription(product),
    image: images,
    url,
    brand: { "@type": "Brand", name: site.name },
    offers,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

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
      <ProductJsonLd product={product} />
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
