import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCollections } from "@/lib/data";
import { getActiveCategories, getActiveCuratedCollections } from "@/lib/catalog";
import { site } from "@/lib/site";
import { birthstoneLabel, stones, stonesForCollection } from "@/lib/stones";
import { SplitSection } from "@/components/split-section";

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
  const featureStone = feature && stones.find((st) => st.id === (stonesForCollection[feature.handle] ?? [])[0]);

  return (
    <>
      {/* Intro */}
      <section className="pt-12 md:pt-16">
        <SplitSection image={site.collectionsHero} preload>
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
          {curated.length > 0 && (
            <div className="mt-10 border-t border-line pt-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Our edits</p>
              <ul className="mt-4 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3">
                {curated.map((c) => (
                  <li key={c.handle}>
                    <Link href={`/collections/${c.handle}`} className="font-display text-xl hover:text-accent">
                      {c.title}
                    </Link>
                    {birthstoneLabel(c.handle) && (
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">{birthstoneLabel(c.handle)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </SplitSection>
      </section>

      {/* Featured edit */}
      {feature && (
        <section className="mt-24 bg-foreground text-background">
          <SplitSection image={{ src: feature.image, alt: feature.alt }} imageRight={false} className="py-16" frameClassName="">
            <p className="text-xs uppercase tracking-[0.3em] text-champagne">{birthstoneLabel(feature.handle) || "Featured edit"}</p>
            <h2 className="mt-5 font-display text-5xl">{feature.title}</h2>
            <p className="mt-5 max-w-lg text-lg text-background/85">{feature.blurb}</p>
            {featureStone && (
              <>
                <p className="mt-4 max-w-lg text-background/65">{featureStone.intro}</p>
                <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-8">
                  {featureStone.facts.slice(0, 4).map((f) => (
                    <div key={f.label}>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-champagne">{f.label}</dt>
                      <dd className="mt-1">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={`/collections/${feature.handle}`}
                className="inline-block bg-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-foreground hover:bg-champagne"
              >
                Explore {feature.title}
              </Link>
              {featureStone && (
                <Link
                  href={`/stones#${featureStone.id}`}
                  className="inline-block border border-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-white hover:bg-white hover:text-foreground"
                >
                  Stone guide
                </Link>
              )}
            </div>
          </SplitSection>
        </section>
      )}

      {/* All edits */}
      <section className="mx-auto mt-24 max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <h2 className="text-center font-display text-4xl">Explore by stone</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-10">
          {rest.map((c) => (
            <Link
              key={c.handle}
              href={`/collections/${c.handle}`}
              className="group block w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.67rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-xl">{c.title}</h3>
              {birthstoneLabel(c.handle) && (
                <p className="text-[11px] uppercase tracking-[0.18em] text-accent">{birthstoneLabel(c.handle)}</p>
              )}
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
