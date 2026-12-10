import Image from "next/image";
import { site } from "@/lib/site";
import { AutoVideo } from "./auto-video";
import { InstagramEmbeds } from "./instagram-embeds";
import { Ornament } from "./ornament";

const InstagramGlyph = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

/** Row of looping video tiles; each opens its @yaranewyork reel on Instagram. */
export function InstagramFeed() {
  const { handle, url } = site.instagram;
  const reels = site.instagramReels.filter((r) => r.video || r.image);

  return (
    <section data-reveal className="mt-28">
      <div className="mx-auto max-w-[1760px] px-4 text-center sm:px-6 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">Follow along</p>
        <a href={url} target="_blank" rel="noreferrer" className="mt-3 inline-block font-display text-4xl hover:text-accent">
          {handle}
        </a>
        <Ornament className="mt-4" />
      </div>

      {reels.length > 0 && (
        <ul
          className={`mx-auto mt-10 grid gap-1 sm:gap-2 ${
            reels.length === 4
              ? "max-w-[1760px] grid-cols-2 md:grid-cols-4"
              : reels.length === 5
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : "grid-cols-3 lg:grid-cols-6"
          }`}
        >
          {reels.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${r.label}, view on Instagram`}
                className="group relative block aspect-square overflow-hidden bg-surface"
              >
                {r.video ? (
                  <AutoVideo
                    src={r.video.src}
                    poster={r.video.poster}
                    label={r.label}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={r.image!}
                    alt={r.label}
                    fill
                    sizes="(min-width: 1024px) 17vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
                <span className="absolute left-2 top-2 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                  <InstagramGlyph size={20} />
                </span>
                <span className="absolute inset-0 grid place-items-center bg-foreground/0 text-white opacity-0 transition group-hover:bg-foreground/45 group-hover:opacity-100">
                  <InstagramGlyph size={28} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <InstagramEmbeds urls={site.instagramEmbeds} />

      <div className="mt-10 text-center">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-background"
        >
          <InstagramGlyph />
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}
