"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HeroReel, type ReelClip } from "./hero-reel";

export type HeroSplitProps = {
  /** Clips play in order, then start over. The poster is the first clip's still. */
  videos: { poster: string; clips: ReelClip[] };
  photos: { src: string; alt: string; focus?: string }[];
  eyebrow: string;
  title: string;
  titleItalic: string;
  body: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

const INTERVAL = 4500;

/**
 * Top of the homepage.
 * Desktop: video | text column | cross-fading portrait photos. Nothing is overlaid on the jewelry.
 * Mobile: square video, then the text on green below it.
 */
export function HeroSplit({ videos, photos, eyebrow, title, titleItalic, body, primary, secondary }: HeroSplitProps) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % photos.length), INTERVAL);
    return () => clearInterval(t);
  }, [photos.length]);

  const copy = (
    <div className="max-w-md">
      <p className="text-xs uppercase tracking-[0.3em] text-white/80">{eyebrow}</p>
      <h1 className="mt-5 font-display text-5xl leading-[1.02] text-white xl:text-6xl">
        {title}
        <br />
        <em className="font-normal">{titleItalic}</em>
      </h1>
      <p className="mt-5 text-white/85">{body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={primary.href}
          className="bg-white px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-foreground transition hover:bg-champagne"
        >
          {primary.label}
        </Link>
        <Link
          href={secondary.href}
          className="border border-white px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-foreground"
        >
          {secondary.label}
        </Link>
      </div>
    </div>
  );

  return (
    <section className="grid bg-foreground md:h-[calc(100svh-7.25rem)] md:min-h-[600px] md:grid-cols-[1.15fr_0.8fr_1.05fr]">
      {/* Video */}
      <div className="relative aspect-square overflow-hidden md:aspect-auto">
        <HeroReel clips={videos.clips} poster={videos.poster} className="absolute inset-0" />
      </div>

      {/* Text: its own column, so it never covers the jewelry */}
      <div className="flex flex-col justify-center px-6 py-12 md:px-8 lg:px-12">{copy}</div>

      {/* Cross-fading photos (desktop) */}
      <div className="relative hidden overflow-hidden md:block">
        {photos.map((p, n) => (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            fill
            sizes="35vw"
            fetchPriority={n === 0 ? "high" : "auto"}
            style={p.focus ? { objectPosition: p.focus } : undefined}
            className={`object-cover transition-opacity duration-[1400ms] ease-in-out ${n === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {photos.map((p, n) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show photo ${n + 1}`}
              aria-current={n === i}
              className={`h-0.5 w-8 shadow transition ${n === i ? "bg-white" : "bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
