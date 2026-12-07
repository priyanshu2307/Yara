import Link from "next/link";
import { Suspense } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/product-grid";
import { getCollection, getCollections, getProducts } from "@/lib/data";
import { categoryQuery, getActiveCategories } from "@/lib/catalog";

export const metadata = { title: "Shop" };

async function Results({ searchParams }: { searchParams: PageProps<"/shop">["searchParams"] }) {
  const { collection, category, sort, available, tag } = await searchParams;
  const handle = typeof collection === "string" ? collection : undefined;
  const cat = typeof category === "string" ? category : undefined;

  if (handle) {
    const c = await getCollection(handle);
    if (!c) return <p className="text-muted">Collection not found.</p>;
    return (
      <>
        {c.description && <p className="mb-8 max-w-2xl text-muted">{c.description}</p>}
        <ProductGrid products={c.products.nodes} />
      </>
    );
  }
  // Category = Shopify "product type" or a matching tag (e.g. "Rings"); Ready to ship = in stock;
  // Gifts = products tagged "gift".
  const clean = (v: string) => v.replace(/["\\]/g, "");
  const parts = [
    cat && categoryQuery(cat),
    available === "1" && "available_for_sale:true",
    typeof tag === "string" && `tag:"${clean(tag)}"`,
  ].filter(Boolean);
  const query = parts.length ? parts.join(" AND ") : undefined;
  const order = sort === "bestsellers" ? "bestsellers" : "new";
  const view =
    order === "bestsellers" ? "Bestsellers" : available === "1" ? "Ready to ship" : tag === "gift" ? "Gifts" : sort === "new" ? "New arrivals" : null;
  return (
    <>
      {view && <h2 className="mb-8 font-display text-3xl">{view}</h2>}
      <ProductGrid products={await getProducts(100, query, order)} />
    </>
  );
}

const pill = "border border-line px-4 py-1.5 text-xs uppercase tracking-[0.15em] hover:border-foreground";

async function Filters() {
  const [collections, categories] = await Promise.all([getCollections(), getActiveCategories()]);
  return (
    <div className="mb-10 flex flex-wrap gap-2">
      <Link href="/shop" className={pill}>
        All
      </Link>
      {categories.map((c) => (
        <Link key={c.title} href={`/shop?category=${c.title}`} className={pill}>
          {c.title}
        </Link>
      ))}
      {collections.map((c) => (
        <Link
          key={c.id}
          href={`/collections/${c.handle}`}
          className={pill}
        >
          {c.title}
        </Link>
      ))}
    </div>
  );
}

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <div className="mx-auto max-w-[1760px] px-4 py-12 sm:px-6 lg:px-10">
      <h1 className="mb-8 font-display text-4xl">Shop</h1>
      <Filters />
      <Suspense fallback={<ProductGridSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
