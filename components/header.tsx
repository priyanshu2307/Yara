import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCart } from "@/lib/cart-actions";
import { getActiveCategories, getActiveCuratedCollections } from "@/lib/catalog";
import { site } from "@/lib/site";
import { birthstoneLabel } from "@/lib/stones";
import { AnnouncementBar } from "./announcement-bar";
import { CartDrawer } from "./cart-drawer";
import { SearchIcon, UserIcon } from "./icons";
import { MobileMenu, type MenuGroup } from "./mobile-menu";
import { WishlistLink } from "./wishlist-button";

// Shopify-hosted customer accounts (login, orders, addresses). Requires "Customer accounts"
// to be enabled in Shopify admin → Settings → Customer accounts.
const shopId = process.env.NEXT_PUBLIC_SHOPIFY_SHOP_ID;
const accountUrl = shopId ? `https://shopify.com/${shopId}/account` : null;

function jewelryMenu(
  categories: typeof site.categories,
  curated: typeof site.collections,
): MenuGroup[] {
  return [
  {
    title: "Shop by category",
    links: [
      { href: "/shop", label: "Shop all" },
      ...categories.map((c) => ({ href: `/shop?category=${c.title}`, label: c.title })),
    ],
  },
  {
    title: "Shop by stone",
    links: curated
      .filter((c) => c.handle !== "statement" && c.handle !== "toi-et-moi")
      .map((c) => ({ href: `/collections/${c.handle}`, label: `${c.title} · ${birthstoneLabel(c.handle).replace(/ birthstones?$/, "")}` })),
  },
  {
    title: "Collections",
    links: [
      ...curated
        .filter((c) => c.handle === "statement" || c.handle === "toi-et-moi")
        .map((c) => ({ href: `/collections/${c.handle}`, label: c.title })),
      { href: "/collections", label: "All collections" },
      { href: "/stones", label: "The Stone Guide" },
    ],
  },
  ];
}

const house = [
  { href: "/about", label: "About Yara" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/appointments", label: "Book an appointment" },
];

const navLink = "py-7 transition hover:text-champagne";

async function Cart() {
  return <CartDrawer cart={await getCart()} />;
}

export async function Header() {
  const [categories, curated] = await Promise.all([getActiveCategories(), getActiveCuratedCollections()]);
  const jewelry = jewelryMenu(categories, curated);
  return (
    <>
      <AnnouncementBar items={site.announcements} />
      <header className="sticky top-0 z-30 bg-foreground text-background">
        <div className="mx-auto grid h-16 max-w-[1760px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-10 md:h-20">
          {/* Left: desktop nav / mobile menu */}
          <div className="flex items-center">
            <MobileMenu
              groups={[...jewelry, { title: "The House", links: house }]}
              links={[{ href: "/", label: "Home" }]}
              accountUrl={accountUrl}
            />
            <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap text-xs uppercase tracking-[0.14em] md:flex 2xl:gap-7 2xl:tracking-[0.18em]">
              <Link href="/" className={navLink}>
                Home
              </Link>
              {/* Jewelry mega-menu: opens on hover and keyboard focus, no JS needed */}
              <div className="group">
                <Link href="/shop" className={navLink} aria-haspopup="true">
                  Jewelry
                </Link>
                <div className="invisible absolute inset-x-0 top-full border-b border-line bg-background text-foreground opacity-0 shadow-lg transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="mx-auto grid max-w-[1760px] grid-cols-[1fr_1fr_1fr_1.3fr] gap-10 px-6 py-10">
                    {jewelry.map((g) => (
                      <div key={g.title}>
                        <p className="mb-4 text-[11px] text-muted">{g.title}</p>
                        <ul className="space-y-3 normal-case tracking-normal">
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="font-display text-lg hover:text-accent">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href="/collections/emeralds" className="group/tile relative block aspect-[4/3] overflow-hidden bg-surface">
                      <Image
                        src={site.collections[0].image}
                        alt={site.collections[0].alt}
                        fill
                        sizes="25vw"
                        className="object-cover transition duration-700 group-hover/tile:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                        The Emerald Edit
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <Link href="/collections" className={navLink}>
                Collections
              </Link>
              <Link href="/bespoke" className={`${navLink} hidden lg:inline`}>
                Bespoke
              </Link>
            </nav>
          </div>

          <Link href="/" aria-label={site.name} className="justify-self-center px-6 lg:px-10">
            <Image
              src="/logo-white.png"
              alt={site.name}
              width={645}
              height={285}
              preload
              className="h-10 w-auto md:h-12"
            />
          </Link>

          {/* Right: utilities */}
          <div className="flex items-center gap-5 justify-self-end whitespace-nowrap text-xs uppercase tracking-[0.14em] 2xl:tracking-[0.18em]">
            <Link href="/wholesale" className="hidden py-7 transition hover:text-champagne lg:inline">
              Wholesale
            </Link>
            <Link href="/about" className="hidden py-7 transition hover:text-champagne lg:inline">
              About
            </Link>
            <Link href="/appointments" className="hidden py-7 transition hover:text-champagne 2xl:inline">
              Book an appointment
            </Link>
            <Link href="/search" aria-label="Search" className="transition hover:text-champagne">
              <SearchIcon />
            </Link>
            {accountUrl && (
              <a href={accountUrl} aria-label="Account" className="hidden transition hover:text-champagne sm:inline">
                <UserIcon />
              </a>
            )}
            <span className="hidden sm:inline-flex">
              <WishlistLink />
            </span>
            <Suspense fallback={<CartDrawer cart={null} />}>
              <Cart />
            </Suspense>
          </div>
        </div>
      </header>
    </>
  );
}
