"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type BannerPanel = { src: string; alt: string }[];

const INTERVAL = 5000; // ms between slides
const STAGGER = 160; // ms between panels, so they move one after another

/**
 * Homepage banner in the style of yaranewyork.com: portrait photos side by side, full width.
 * Every few seconds, each panel's next photo slides in over the last one,
 * panel by panel (a clean slide, no motion blur). Built from full-size photos so it stays sharp.
 * A 2x2 grid on phones, one row of four from tablet up. Respects "reduce motion".
 */
export function HomeBanner({ panels }: { panels: BannerPanel[] }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStep((n) => n + 1), INTERVAL);
    return () => clearInterval(t);
  }, []);

  return (
    <section aria-label="Yara New York" className="grid grid-cols-2 bg-foreground md:aspect-[12/5] md:grid-cols-4">
      <h1 className="sr-only">Yara New York: fine jewelry, made to be worn</h1>
      {panels.map((photos, col) => {
        const cur = step % photos.length;
        const prev = step === 0 ? -1 : (step - 1) % photos.length;
        return (
          <div
            key={col}
            className="relative aspect-[4/5] overflow-hidden md:aspect-auto"
          >
            {photos.map((p, n) => (
              <Image
                key={p.src}
                src={p.src}
                alt={n === cur ? p.alt : ""}
                aria-hidden={n !== cur}
                fill
                quality={90}
                sizes="(min-width: 768px) 25vw, 50vw"
                // Load every photo up front (first ones first), so each is ready before its turn.
                loading="eager"
                fetchPriority={n === 0 ? "high" : "low"}
                style={n === cur ? { transitionDelay: `${col * STAGGER}ms` } : undefined}
                className={`banner-photo object-cover ${n === cur ? "is-current" : n === prev ? "is-prev" : ""}`}
              />
            ))}
          </div>
        );
      })}
    </section>
  );
}
