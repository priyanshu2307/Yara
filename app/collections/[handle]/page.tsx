import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/product-grid";
import { getCollection, getProducts } from "@/lib/data";
import { site } from "@/lib/site";
import { AutoVideo } from "@/components/auto-video";
import { StoneFacts } from "@/components/stone-facts";
import { stones, stonesForCollection } from "@/lib/stones";

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  const curated = site.collections.find((c) => c.handle === handle);
  return { title: curated?.title ?? handle.replace(/-/g, " ") };
}

async function CollectionView({ params }: { params: PageProps<"/collections/[handle]">["params"] }) {
  const { handle } = await params;
  const curated = site.collections.find((c) => c.handle === handle);
  // A real Shopify collection with this handle always wins; curated edits fall back to search.
  const shopify = await getCollection(handle);
  if (!shopify && !curated) notFound();

  const title = shopify?.title ?? curated!.title;
  const blurb = shopify?.description || curated?.blurb;
  const image = curated
    ? { src: curated.image, alt: curated.alt }
    : shopify?.image
      ? { src: shopify.image.url, alt: shopify.image.altText ?? title }
      : null;
  const bannerVideo = curated && "video" in curated ? curated.video : undefined;
  const products = shopify ? shopify.products.nodes : await getProducts(100, curated!.query);
  // Curated edits with no matching products are hidden until Shopify has a match.
  if (!shopify && products.length === 0) notFound();

  return (
    <>
      <section className="grid bg-surface md:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-14 sm:px-10 lg:px-20">
          <Link href="/collections" className="text-xs uppercase tracking-[0.2em] text-muted hover:text-foreground">
            ← All collections
          </Link>
          <h1 className="mt-6 font-display text-5xl leading-tight sm:text-6xl">{title}</h1>
          {blurb && <p className="mt-5 max-w-md text-muted">{blurb}</p>}
        </div>
        {bannerVideo ? (
          <div className="relative aspect-square md:aspect-auto md:min-h-[480px]">
            <AutoVideo
              eager
              src={bannerVideo.src}
              poster={bannerVideo.poster}
              label={image?.alt ?? title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : (
          image && (
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px]">
              <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          )
        )}
      </section>

      <section className="mx-auto max-w-[1760px] px-4 pt-16 sm:px-6 lg:px-10">
        <p className="mb-8 text-xs uppercase tracking-[0.2em] text-muted">
          {products.length} {products.length === 1 ? "piece" : "pieces"}
        </p>
        <ProductGrid products={products} />
      </section>

      {(stonesForCollection[handle] ?? []).length > 0 && (
        <section className="mx-auto mt-24 max-w-[1760px] px-4 sm:px-6 lg:px-10">
          <p className="mb-12 text-center text-xs uppercase tracking-[0.3em] text-accent">About the stone</p>
          <div className="flex flex-col gap-20">
            {stones
              .filter((st) => stonesForCollection[handle].includes(st.id))
              .map((st, i) => (
                <StoneFacts key={st.id} stone={st} reverse={i % 2 === 1} shopLink={false} />
              ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function CollectionPage({ params }: PageProps<"/collections/[handle]">) {
  return (
    <Suspense
      fallback={
        <>
          <div className="h-[480px] animate-pulse bg-surface" />
          <div className="mx-auto max-w-[1760px] px-4 pt-16 sm:px-6 lg:px-10">
            <ProductGridSkeleton />
          </div>
        </>
      }
    >
      <CollectionView params={params} />
    </Suspense>
  );
}
