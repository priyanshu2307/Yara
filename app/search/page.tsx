import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import { SearchIcon } from "@/components/icons";
import { ProductGrid, ProductGridSkeleton } from "@/components/product-grid";
import { getProducts } from "@/lib/data";
import { getActiveCuratedCollections } from "@/lib/catalog";

export const metadata = { title: "Search" };

const suggestions = ["Emerald", "Tennis bracelet", "Ruby", "Sapphire", "Diamond ring", "Pendant"];

async function Query({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const { q } = await searchParams;
  return typeof q === "string" ? q.trim() : "";
}

async function SearchBox({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const q = await Query({ searchParams });
  return (
    <Form action="/search" className="flex items-center gap-3 border-b border-foreground pb-3">
      <SearchIcon width={22} height={22} />
      <input
        name="q"
        type="search"
        defaultValue={q}
        placeholder="Search emeralds, rings, bracelets…"
        aria-label="Search products"
        autoFocus
        className="w-full bg-transparent font-display text-2xl outline-none placeholder:text-muted sm:text-3xl"
      />
      <button type="submit" className="text-xs uppercase tracking-[0.2em] hover:text-accent">
        Search
      </button>
    </Form>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const q = await Query({ searchParams });

  if (!q) {
    return (
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted">Popular searches</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <Link
              key={s}
              href={`/search?q=${encodeURIComponent(s)}`}
              className="border border-line px-4 py-1.5 text-xs uppercase tracking-[0.15em] hover:border-foreground"
            >
              {s}
            </Link>
          ))}
        </div>
        <p className="mt-12 text-xs uppercase tracking-[0.2em] text-muted">Or shop by stone</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(await getActiveCuratedCollections()).map((c) => (
            <Link
              key={c.handle}
              href={`/collections/${c.handle}`}
              className="border border-line px-4 py-1.5 text-xs uppercase tracking-[0.15em] hover:border-foreground"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const products = await getProducts(60, q);
  return (
    <>
      <p className="mb-8 text-sm text-muted">
        {products.length} {products.length === 1 ? "result" : "results"} for “{q}”
      </p>
      {products.length === 0 ? (
        <p className="text-muted">
          Nothing matched. Try a stone (emerald, ruby) or a category (rings, bracelets).
        </p>
      ) : (
        <ProductGrid products={products} />
      )}
    </>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="mx-auto max-w-[1760px] px-4 py-12 sm:px-6 lg:px-10">
      <Suspense fallback={<div className="h-14 border-b border-foreground" />}>
        <SearchBox searchParams={searchParams} />
      </Suspense>
      <div className="mt-10">
        <Suspense fallback={<ProductGridSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
