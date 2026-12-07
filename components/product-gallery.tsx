"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Img = { url: string; altText: string | null };

const arrow =
  "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-foreground shadow-md transition hover:bg-white disabled:pointer-events-none disabled:opacity-0";

/**
 * Product photos: one large image with left/right arrows, swipe on touch screens,
 * keyboard arrows, a counter and clickable thumbnails.
 */
export function ProductGallery({ images, title }: { images: Img[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const n = images.length;

  const go = useCallback((k: number) => {
    const el = track.current;
    if (!el) return;
    const to = Math.max(0, Math.min(n - 1, k));
    el.scrollTo({ left: to * el.clientWidth, behavior: "smooth" });
  }, [n]);

  // Keep the counter/thumbnails in sync with swipes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setI(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  if (n === 0) return <div className="aspect-square rounded-md bg-surface" />;

  return (
    <div className="w-full min-w-0">
      <div
        className="relative w-full"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${title} photos`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(i + 1);
          if (e.key === "ArrowLeft") go(i - 1);
        }}
      >
        <div
          ref={track}
          className="flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-md bg-surface [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, k) => (
            <div
              key={img.url}
              className="relative aspect-square w-full shrink-0 snap-center"
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${n}`}
            >
              <Image
                src={img.url}
                alt={img.altText ?? title}
                fill
                preload={k === 0}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {n > 1 && (
          <>
            <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous photo" className={`${arrow} left-3`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label="Next photo" className={`${arrow} right-3`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium tracking-[0.08em]" aria-live="polite">
              {i + 1} / {n}
            </span>
          </>
        )}
      </div>

      {n > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((img, k) => (
            <li key={img.url} className="shrink-0">
              <button
                type="button"
                onClick={() => go(k)}
                aria-label={`Show photo ${k + 1}`}
                aria-current={k === i}
                className={`relative block h-20 w-16 overflow-hidden rounded bg-surface ring-1 transition sm:h-24 sm:w-20 ${
                  k === i ? "ring-foreground" : "ring-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
