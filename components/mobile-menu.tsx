"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronIcon, CloseIcon, MenuIcon } from "./icons";

export type MenuGroup = { title: string; links: { href: string; label: string }[] };

export function MobileMenu({
  groups,
  links,
  accountUrl,
}: {
  groups: MenuGroup[];
  links: { href: string; label: string }[];
  accountUrl: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(groups[0]?.title ?? null);

  // Lock page scroll while open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="md:hidden">
        <MenuIcon width={22} height={22} />
      </button>

      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <nav
        aria-label="Mobile"
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 left-0 z-50 flex w-[86vw] max-w-sm flex-col bg-background text-foreground shadow-xl transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <span className="text-xs uppercase tracking-[0.2em]">Menu</span>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block border-b border-line py-4 text-sm uppercase tracking-[0.15em]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {groups.map((g) => {
            const isOpen = expanded === g.title;
            return (
              <div key={g.title} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : g.title)}
                  className="flex w-full items-center justify-between py-4 text-sm uppercase tracking-[0.15em]"
                >
                  {g.title}
                  <ChevronIcon dir="down" className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <ul className="pb-4">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="block py-2 text-sm text-muted hover:text-foreground">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex gap-6 border-t border-line px-5 py-4 text-xs uppercase tracking-[0.15em]">
          <Link href="/search">Search</Link>
          <Link href="/wishlist">Wishlist</Link>
          {accountUrl && <a href={accountUrl}>Account</a>}
        </div>
      </nav>
    </>
  );
}
