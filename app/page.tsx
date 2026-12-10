import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Carousel } from "@/components/carousel";
import { AutoVideo } from "@/components/auto-video";
import { HomeBanner } from "@/components/home-banner";
import { QuickPicks } from "@/components/quick-picks";
import { InstagramFeed } from "@/components/instagram-feed";
import { Reviews } from "@/components/reviews";
import { SketchToJewel } from "@/components/sketch-to-jewel";
import { Ornament } from "@/components/ornament";
import { ProductCard, ProductGridSkeleton } from "@/components/product-grid";
import { getProducts } from "@/lib/data";
import { getActiveCategories, getActiveCuratedCollections } from "@/lib/catalog";
import { site } from "@/lib/site";
import { stones } from "@/lib/stones";

const eyebrow = "text-xs uppercase tracking-[0.3em] text-accent";

async function NewArrivals() {
  const products = await getProducts(12);
  if (products.length === 0) {
    return (
      <div className="border border-line bg-surface px-6 py-14 text-center">
        <p className="font-display text-2xl">New pieces are on their way</p>
        <p className="mt-2 text-sm text-muted">In the meantime, explore our collections or book a private viewing.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/collections" className="bg-foreground px-7 py-3 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent">
            Explore collections
          </Link>
          <Link href="/appointments" className="border border-foreground px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background">
            Book an appointment
          </Link>
        </div>
      </div>
    );
  }
  const cards = products.map((p) => (
    <ProductCard key={p.id} product={p} badge="New" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 30vw, 62vw" />
  ));
  // Fewer than 5 items doesn't need a slider.
  if (products.length < 5) {
    return <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">{cards}</div>;
  }
  return <Carousel label="New arrivals">{cards}</Carousel>;
}

export default async function HomePage() {
  const [categories, curated] = await Promise.all([getActiveCategories(), getActiveCuratedCollections()]);
  const liveEdits = new Set(curated.map((c) => `/collections/${c.handle}`));
  const liveStones = stones.filter((st) => liveEdits.has(st.collection));
  return (
    <>
      {/* Full-width photo banner, as on yaranewyork.com (photos in lib/site.ts → banner). */}
      <HomeBanner panels={site.banner} />
      <QuickPicks />


      {/* Categories */}
      <section data-reveal className="mx-auto max-w-[1760px] px-4 pt-24 sm:px-6 lg:px-10">
        <div className="text-center">
          <h2 className="font-display text-4xl">Shop by category</h2>
          <Ornament className="mt-4" />
          <Link
            href="/collections"
            className="mt-3 inline-block text-xs uppercase tracking-[0.2em] text-accent underline-offset-4 hover:underline"
          >
            Explore all collections
          </Link>
        </div>
        {/* Only categories with products are shown; a short row stays centred. */}
        <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
          {categories.map((c) => (
            <Link
              key={c.title}
              href={`/shop?category=${c.title}`}
              className="group relative block aspect-[4/5] w-[calc(50%-0.375rem)] overflow-hidden bg-surface sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <Image
                src={c.image}
                alt={c.alt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4 text-xs uppercase tracking-[0.2em] text-white sm:p-6 sm:text-sm">
                {c.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* New arrivals (Shopify) */}
      <section data-reveal className="mx-auto max-w-[1760px] px-4 pt-24 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl">Latest arrivals</h2>
            <p className="mt-2 text-sm text-muted">Full specifications shown. Every piece is in stock and ready to ship.</p>
          </div>
          <Link href="/shop" className="text-xs uppercase tracking-[0.2em] underline-offset-4 hover:underline">
            View all new arrivals
          </Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton />}>
          <NewArrivals />
        </Suspense>
      </section>

      {/* The Stone Edit */}
      <section data-reveal className="mx-auto max-w-[1760px] px-4 pt-24 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className={eyebrow}>The Stone Edit</p>
          <h2 className="mt-4 font-display text-4xl">Shop by stone</h2>
          <Ornament className="mt-4" />
        </div>
        {/* Only stones with products are shown; the row stays full and centred whatever the count. */}
        <ul className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
          {liveStones.map((st) => (
            <li
              key={st.id}
              className={`w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.67rem)] ${
                liveStones.length > 4 ? "lg:w-[calc(20%-0.8rem)]" : "lg:w-[calc(25%-0.75rem)]"
              }`}
            >
              <Link href={st.collection} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={st.image}
                    alt={st.name}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 text-center font-display text-xl">{st.name}</h3>
                <p className="text-center text-[11px] uppercase tracking-[0.18em] text-muted">
                  {st.facts.find((f) => f.label === "Birthstone")?.value} birthstone
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link href="/stones" className="text-xs uppercase tracking-[0.2em] text-accent underline underline-offset-8">
            Read the stone guide
          </Link>
        </p>
      </section>

      {/* Signature collection: compact section with the three-photo collage from yaranewyork.com */}
      <section data-reveal className="mx-auto max-w-[1400px] px-4 pt-24 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          {/* One tall photo on the left, two stacked on the right (Dec 2026 design). */}
          <div className="grid aspect-[5/4] grid-cols-[1.6fr_1fr] grid-rows-2 gap-3 sm:gap-4">
            {site.editorial.map((ph, n) => (
              <div key={ph.src} className={`relative overflow-hidden bg-surface ${n === 0 ? "row-span-2" : ""}`}>
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  quality={90}
                  sizes={n === 0 ? "(min-width: 768px) 30vw, 60vw" : "(min-width: 768px) 18vw, 38vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="max-w-lg">
            <p className={eyebrow}>Signature collection</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">
              Inspired by the energy of <em className="font-normal">New York</em>
            </h2>
            <p className="mt-5 text-muted">
              Our collections bring together refined designs, exceptional diamonds, and rare color stones
              crafted with precision and guided by generations of expertise. Each piece is created to
              transcend trends and reflect lasting elegance.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6">
              {site.stats
                .filter((st) => st.value)
                .map((st) => (
                  <div key={st.label}>
                    <dt className="sr-only">{st.label}</dt>
                    <dd>
                      <span className="block font-display text-2xl text-accent">{st.value}</span>
                      <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-muted">{st.label}</span>
                    </dd>
                  </div>
                ))}
            </dl>
            <Link
              href="/about"
              className="mt-8 inline-block bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
            >
              Know more
            </Link>
          </div>
        </div>
      </section>

      <SketchToJewel media={site.homeSketch} />

      <Reviews />

      {/* Services */}
      <section data-reveal className="mx-auto mt-28 max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <p className={`${eyebrow} text-center`}>At your service</p>
        <h2 className="mt-4 text-center font-display text-4xl">The Yara experience</h2>
        <Ornament className="mt-4" />
        {/* Three across on every screen size, phones included. */}
        <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-4 md:gap-8">
          {site.services.map((s) => (
            <Link key={s.title} href={s.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-display text-base leading-tight sm:mt-5 sm:text-2xl">{s.title}</h3>
              <p className="mt-1 text-[11px] leading-snug text-muted sm:mt-2 sm:text-sm">{s.body}</p>
              <span className="mt-2 inline-block text-[10px] uppercase tracking-[0.15em] underline underline-offset-4 group-hover:text-accent sm:mt-4 sm:text-xs sm:tracking-[0.2em] sm:underline-offset-8">
                {s.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <InstagramFeed />

      {/* "Interested in working with us?": video + call to action, as on yaranewyork.com */}
      <section data-reveal className="mx-auto mt-24 grid max-w-[1760px] md:grid-cols-3 md:px-6 lg:px-10">
        <div className="relative aspect-[9/16] max-h-[640px] w-full md:aspect-auto md:h-[525px] md:max-h-none">
          <AutoVideo
            src="/videos/working-with-us.mp4"
            poster="/videos/posters/working-with-us.webp"
            label="Model wearing a pearl and gemstone pendant with a ruby and diamond ring"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-foreground px-6 py-14 text-background sm:px-12 md:col-span-2 lg:px-20">
          <p className="text-xs uppercase tracking-[0.3em] text-champagne">Fine jewelry for stores &amp; stories</p>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Interested in working with us?</h2>
          <p className="mt-5 max-w-md text-background/80">
            Let&apos;s create something exceptional together. We&apos;d love to hear from you.
          </p>
          <div className="mt-8">
            <Link
              href="/wholesale"
              className="inline-block border border-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-white hover:bg-white hover:text-foreground"
            >
              Connect now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
