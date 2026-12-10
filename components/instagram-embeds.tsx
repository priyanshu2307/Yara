"use client";

import Script from "next/script";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/**
 * Instagram's own playable reel boxes (official embed). Each link becomes Instagram's frame
 * once Instagram's script loads, which happens after the rest of the page so it never slows it down.
 * Until then (or if Instagram is blocked) each box is a plain "View on Instagram" link.
 */
export function InstagramEmbeds({ urls }: { urls: string[] }) {
  if (urls.length === 0) return null;
  return (
    <>
      <ul className="mx-auto mt-10 grid max-w-[1400px] justify-items-center gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        {urls.map((url) => (
          <li key={url} className="w-full max-w-[340px]">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={`${url}?utm_source=ig_embed`}
              data-instgrm-version="14"
              style={{ margin: 0, minWidth: 0, width: "100%", maxWidth: 340, border: 0 }}
            >
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="flex aspect-[9/16] items-center justify-center border border-line bg-surface text-xs uppercase tracking-[0.2em] text-muted"
              >
                View on Instagram
              </a>
            </blockquote>
          </li>
        ))}
      </ul>
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        // Also re-run when coming back to the page, since the script is only loaded once.
        onReady={() => window.instgrm?.Embeds.process()}
      />
    </>
  );
}
