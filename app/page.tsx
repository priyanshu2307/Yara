import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Carousel } from "@/components/carousel";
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
const btnLight =
  "inline-block border border-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-white hover:bg-white hover:text-foreground";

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
  return (
    <>
      {/* Full-width animated banner, as on yaranewyork.com. Served as-is so the animation is kept. */}
      <section aria-label="Yara New York">
        <h1 className="sr-only">Yara New York: fine jewelry, made to be worn</h1>
        <Image
          src="/images/yara-site/home-banner.webp"
          alt="Yara New York jewelry worn: emerald rings, diamond bracelets and drop earrings"
          width={960}
          height={400}
          unoptimized
          loading="eager"
          fetchPriority="high"
          className="block h-auto w-full"
        />
      </section>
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
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {stones.filter((st) => liveEdits.has(st.collection)).map((st) => (
            <li key={st.id}>
              <Link href={st.collection} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={st.image}
                    alt={st.name}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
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

      {/* Editorial / story */}
      <section data-reveal className="mt-28 grid bg-foreground text-background md:grid-cols-2">
        <div className="relative aspect-[3/4]">
          <Image
            src={site.editorial.src}
            alt={site.editorial.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-16 sm:px-10 lg:px-20">
          <p className="text-xs uppercase tracking-[0.3em] text-champagne">Signature collection</p>
          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
            Inspired by the energy of <em className="font-normal">New York</em>
          </h2>
          <p className="mt-6 max-w-md text-background/75">
            Our collections bring together refined designs, exceptional diamonds, and rare color stones
            crafted with precision and guided by generations of expertise. Each piece is created to
            transcend trends and reflect lasting elegance.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-background/20 pt-8">
            {site.stats
              .filter((st) => st.value)
              .map((st) => (
                <div key={st.label}>
                  <dt className="sr-only">{st.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl text-champagne sm:text-4xl">{st.value}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-background/70">{st.label}</span>
                  </dd>
                </div>
              ))}
          </dl>
          <div className="mt-10">
            <Link href="/about" className={btnLight}>
              About Yara
            </Link>
          </div>
        </div>
      </section>

      <SketchToJewel />

      <Reviews />

      {/* Services */}
      <section data-reveal className="mx-auto mt-28 max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <p className={`${eyebrow} text-center`}>At your service</p>
        <h2 className="mt-4 text-center font-display text-4xl">The Yara experience</h2>
        <Ornament className="mt-4" />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {site.services.map((s) => (
            <Link key={s.href} href={s.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
              <span className="mt-4 inline-block text-xs uppercase tracking-[0.2em] underline underline-offset-8 group-hover:text-accent">
                {s.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <InstagramFeed />
    </>
  );
}
