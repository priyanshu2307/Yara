"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type BannerPanel = { src: string; alt: string }[];

const INTERVAL = 4500; // ms each set of photos stays up
const STAGGER = 180; // ms between panels, so they change one after another

/**
 * Homepage banner in the style of yaranewyork.com: portrait photos side by side, full width.
 * Each panel cross-fades to its next photo in turn (no blur). Built from full-size photos so it
 * stays sharp on large screens. Two panels on phones, four from tablet up.
 */
export function HomeBanner({ panels }: { panels: BannerPanel[] }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStep((n) => n + 1), INTERVAL);
    return () => clearInterval(t);
  }, []);

  return (
    <section aria-label="Yara New York" className="grid grid-cols-2 md:aspect-[12/5] md:grid-cols-4">
      <h1 className="sr-only">Yara New York: fine jewelry, made to be worn</h1>
      {panels.map((photos, col) => (
        <div
          key={col}
          className={`relative aspect-[3/5] overflow-hidden md:aspect-auto ${col > 1 ? "hidden md:block" : ""}`}
        >
          {photos.map((p, n) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              loading={n === 0 ? "eager" : "lazy"}
              fetchPriority={n === 0 ? "high" : "auto"}
              style={{ transitionDelay: `${col * STAGGER}ms` }}
              className={`object-cover transition-opacity duration-1000 ease-in-out ${
                step % photos.length === n ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      ))}
    </section>
  );
}
