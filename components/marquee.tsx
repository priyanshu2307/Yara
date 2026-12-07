import Image from "next/image";

type Item = { src: string; alt: string };

/**
 * Endless, auto-scrolling image strip (CSS only). Content is rendered twice and the track
 * slides by -50%, so the loop is seamless. Pauses on hover; static + swipeable with reduced motion.
 */
export function Marquee({
  items,
  reverse = false,
  seconds = 45,
}: {
  items: Item[];
  reverse?: boolean;
  seconds?: number;
}) {
  const strip = (copy: number) =>
    items.map((p) => (
      <div
        key={`${copy}-${p.src}`}
        aria-hidden={copy === 1}
        className="shrink-0 pr-3 sm:pr-4"
      >
        <div className="relative aspect-[2/3] w-[58vw] overflow-hidden bg-surface sm:w-[34vw] lg:w-[22vw]">
          <Image
            src={p.src}
            alt={copy === 1 ? "" : p.alt}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 34vw, 58vw"
            className="object-cover"
          />
        </div>
      </div>
    ));

  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track flex w-max"
        style={{
          animationDuration: `${seconds}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {strip(0)}
        {strip(1)}
      </div>
    </div>
  );
}
