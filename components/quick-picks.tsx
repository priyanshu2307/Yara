import Link from "next/link";

const picks = [
  { href: "/shop?sort=bestsellers", label: "Bestsellers" },
  { href: "/shop?sort=new", label: "New Arrivals" },
  { href: "/shop?available=1", label: "Ready to Ship" },
  { href: "/shop?tag=gift", label: "Gifts" },
];

/** Quick links right under the hero. */
export function QuickPicks() {
  return (
    <nav aria-label="Quick picks" className="border-b border-line bg-background">
      <ul className="mx-auto flex max-w-[1760px] snap-x gap-2 overflow-x-auto px-4 py-5 [scrollbar-width:none] sm:justify-center sm:gap-3 sm:px-6 lg:px-10 [&::-webkit-scrollbar]:hidden">
        {picks.map((p) => (
          <li key={p.href} className="shrink-0 snap-start">
            <Link
              href={p.href}
              className="inline-block rounded-full border border-foreground/25 px-5 py-2 text-xs uppercase tracking-[0.16em] transition hover:border-foreground hover:bg-foreground hover:text-background"
            >
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
