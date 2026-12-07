"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function AnnouncementBar({ items }: { items: { text: string; href: string }[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 4500);
    return () => clearInterval(t);
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <div className="relative h-9 overflow-hidden bg-champagne text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground sm:text-[11px] sm:tracking-[0.2em]">
      {items.map((a, n) => (
        <Link
          key={a.text}
          href={a.href}
          aria-hidden={n !== i}
          tabIndex={n === i ? 0 : -1}
          className={`absolute inset-0 grid place-items-center truncate whitespace-nowrap px-4 text-center transition-all duration-500 hover:underline ${
            n === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          {a.text}
        </Link>
      ))}
    </div>
  );
}
