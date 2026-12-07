import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCollections } from "@/lib/data";
import { getActiveCategories, getActiveCuratedCollections } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata = { title: "Collections" };

const eyebrow = "text-xs uppercase tracking-[0.3em] text-accent";

/** Shopify collections that aren't already covered by a curated edit. */
async function ShopifyCollections() {
  const curated = new Set(site.collections.map((c) => c.handle));
  const extra = (await getCollections()).filter((c) => !curated.has(c.handle));
  if (extra.length === 0) return null;

  return (
    <section className="mx-auto mt-24 max-w-[1760px] px-4 sm:px-6 lg:px-10">
      <h2 className="font-display text-4xl">More collections</h2>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {extra.map((c) => (
          <Link key={c.id} href={`/collections/${c.handle}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface">
              {c.image && (
                <Image
                  src={c.image.url}
                  alt={c.image.altText ?? c.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              )}
            </div>
            <h3 className="mt-3 text-xs uppercase tracking-[0.2em]">{c.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function CollectionsPage() {
  const [categories, curated] = await Promise.all([getActiveCategories(), getActiveCuratedCollections()]);
  const [feature, ...rest] = curated;

  return (
    <>
      {/* Intro */}
      <section className="mx-auto grid max-w-[1760px] items-center gap-10 px-4 pt-12 sm:px-6 lg:px-10 md:grid-cols-2 md:gap-16 md:pt-16">
        <div>
          <p className={eyebrow}>Collections</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
            Chosen by the stone, <em className="font-normal">not the season</em>
          </h1>
          <p className="mt-5 max-w-md text-muted">
            Each Yara collection starts with a gemstone. Explore emeralds, rubies, blues and
            diamonds, or browse by what you love to wear.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.title}
                href={`/shop?category=${c.title}`}
                className="border border-line px-4 py-1.5 text-xs uppercase tracking-[0.15em] hover:border-foreground"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-surface md:aspect-[5/6]">
          <Image
            src={site.collectionsHero.src}
            alt={site.collectionsHero.alt}
            fill
            preload
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Featured edit */}
      {feature && (
      <section className="mx-auto mt-24 max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <Link
          href={`/collections/${feature.handle}`}
          className="group grid overflow-hidden bg-foreground text-background md:grid-cols-2"
        >
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[640px]">
            <Image
              src={feature.image}
              alt={feature.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-20">
            <p className="text-xs uppercase tracking-[0.3em] text-background/60">Signature</p>
            <h2 className="mt-5 font-display text-5xl">{feature.title}</h2>
            <p className="mt-5 max-w-sm text-background/70">{feature.blurb}</p>
            <span className="mt-8 text-xs uppercase tracking-[0.2em] underline underline-offset-8">
              Explore {feature.title}
            </span>
          </div>
        </Link>
      </section>
      )}

      {/* All edits */}
      <section className="mx-auto mt-24 max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <h2 className="text-center font-display text-4xl">Explore by stone</h2>
        <div className="mt-10 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c) => (
            <Link key={c.handle} href={`/collections/${c.handle}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-2xl">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <Suspense fallback={null}>
        <ShopifyCollections />
      </Suspense>
    </>
  );
}
