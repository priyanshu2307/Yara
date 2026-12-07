import Image from "next/image";
import Link from "next/link";
import type { Stone } from "@/lib/stones";

/** One stone's full guide entry: photo, story, quick facts, what to look for, care. */
export function StoneFacts({ stone, reverse = false, shopLink = true }: { stone: Stone; reverse?: boolean; shopLink?: boolean }) {
  return (
    <article id={stone.id} data-reveal className="grid scroll-mt-32 items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={`relative aspect-[4/5] overflow-hidden bg-surface ${reverse ? "md:order-2" : ""}`}>
        <Image src={stone.image} alt={stone.name} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-accent">{stone.tagline}</p>
        <h2 className="mt-4 font-display text-5xl">{stone.name}</h2>
        <p className="mt-5 text-muted">{stone.intro}</p>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6">
          {stone.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-gold">{f.label}</dt>
              <dd className="mt-1 text-sm">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 space-y-4 text-sm">
          <p>
            <span className="font-semibold">What to look for. </span>
            <span className="text-muted">{stone.lookFor}</span>
          </p>
          <p>
            <span className="font-semibold">Caring for it. </span>
            <span className="text-muted">{stone.care}</span>
          </p>
        </div>

        {shopLink && (
          <Link
            href={stone.collection}
            className="mt-8 inline-block border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-background"
          >
            Shop {stone.name.toLowerCase()}
          </Link>
        )}
      </div>
    </article>
  );
}
