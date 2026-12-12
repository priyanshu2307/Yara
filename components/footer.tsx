import Image from "next/image";
import Link from "next/link";
import { getActiveCategories } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Newsletter } from "./newsletter";
import { TrustBar } from "./trust-bar";

function footerColumns(categories: typeof site.categories) {
  return [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "Shop all" },
      { href: "/collections", label: "Collections" },
      ...categories.map((c) => ({ href: `/shop?category=${c.title}`, label: c.title })),
    ],
  },
  {
    title: "The House",
    links: [
      { href: "/about", label: "About Yara" },
      { href: "/stones", label: "The Stone Guide" },
      { href: "/bespoke", label: "Bespoke" },
      { href: "/wholesale", label: "Wholesale" },
    ],
  },
  {
    title: "Customer care",
    links: [
      { href: "/appointments", label: "Book an appointment" },
      { href: "/delivery-returns", label: "Delivery & returns" },
      { href: "/faq", label: "FAQs" },
      { href: "/size-guide", label: "Size guide" },
      { href: "/care", label: "Care for your jewelry" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms & conditions" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/cookies", label: "Cookies policy" },
      { href: "/privacy#advertising", label: "Do not sell or share my info" },
      { href: "/accessibility", label: "Accessibility" },
    ],
  },
  ];
}

export async function Footer() {
  const columns = footerColumns(await getActiveCategories());
  const { email, phone, address } = site.contact;
  return (
    <footer className="mt-14 sm:mt-28">
      <div className="border-y border-line">
        <TrustBar />
      </div>

      {/* Memberships */}
      <div className="bg-surface">
        <div className="mx-auto flex max-w-[1760px] flex-col items-center gap-6 px-4 py-10 sm:px-6 lg:px-10 md:flex-row md:justify-between">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Proud member of</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {site.memberships.map((m) => (
              <li key={m.name}>
                <Image src={m.logo} alt={m.name} title={m.name} width={369} height={163} className="h-14 w-auto mix-blend-multiply" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-champagne text-foreground">
        {/* Compact: newsletter, then the links as a table (2x2 on phones, one row of four from tablet up). */}
        <div className="mx-auto grid max-w-[1760px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_3fr] lg:gap-12 lg:px-10 lg:py-12">
          <div className="max-w-sm">
            <Image src="/logo-green.png" alt={site.name} width={525} height={212} className="h-10 w-auto" />
            <p className="mt-4 font-display text-2xl">Join Yara</p>
            <p className="mt-1 text-sm text-foreground/70">New pieces, private previews and events, first.</p>
            <div className="mt-4">
              <Newsletter tone="light" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title} className="flex flex-col gap-1.5 text-[13px] sm:text-sm">
                <span className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/60 sm:text-xs">{c.title}</span>
                {c.links.map((l) => (
                  <Link key={l.href} href={l.href} className="py-0.5 text-foreground/85 hover:text-foreground hover:underline">
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto grid max-w-[1760px] gap-3 border-t border-foreground/15 px-4 py-6 text-sm text-foreground/70 sm:px-6 lg:px-10 md:grid-cols-3">
          <p>{address.join(", ")} · by appointment only</p>
          <p className="md:text-center">
            {email && (
              <a href={`mailto:${email}`} className="hover:text-foreground">
                {email}
              </a>
            )}
            {email && phone && " · "}
            {phone && (
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-foreground">
                {phone}
              </a>
            )}
          </p>
          <div className="flex gap-6 md:justify-end">
            <a href={site.instagram.url} target="_blank" rel="noreferrer" className="hover:text-foreground">
              Instagram
            </a>
            <span>© {site.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
