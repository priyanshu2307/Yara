import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  /** A photo, or pass `media` for anything else (e.g. a video). */
  image?: { src: string; alt: string };
  media?: ReactNode;
  /** Photo on the right (default) or on the left. */
  imageRight?: boolean;
  /** Load the photo first (use for the top section of a page). */
  preload?: boolean;
  /** Extra classes for the row, e.g. vertical padding inside a coloured band. */
  className?: string;
  /** Extra classes for the photo frame, e.g. a background colour. */
  frameClassName?: string;
  children: ReactNode;
};

/**
 * Photo + text side by side, used across the site so every page has the same rhythm:
 * same side margins as the header, a portrait photo about a third of the width,
 * and the text in the wider column. Stacks on phones (photo capped at ~24rem).
 */
export function SplitSection({ image, media, imageRight = true, preload, className = "", frameClassName = "bg-surface", children }: Props) {
  const frame = (
    <div
      className={`relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden md:col-span-5 md:mx-0 md:max-w-none lg:col-span-4 ${
        imageRight ? "lg:col-start-9" : ""
      } ${frameClassName}`}
    >
      {media ??
        (image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            quality={90}
            preload={preload}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 384px"
            className="object-cover"
          />
        ))}
    </div>
  );
  const text = <div className={`max-w-2xl md:col-span-7 ${imageRight ? "" : "lg:col-start-6"}`}>{children}</div>;

  return (
    <div className={`mx-auto grid max-w-[1760px] items-center gap-10 px-4 sm:px-6 md:grid-cols-12 lg:gap-16 lg:px-10 ${className}`}>
      {imageRight ? (
        <>
          {text}
          {frame}
        </>
      ) : (
        <>
          {frame}
          {text}
        </>
      )}
    </div>
  );
}
