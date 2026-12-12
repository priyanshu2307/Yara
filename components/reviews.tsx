import { site } from "@/lib/site";
import { Ornament } from "./ornament";

// Shown until real reviews are added to `site.reviews`: true brand promises, not customer quotes.
const PROMISES = [
  { title: "Direct to market", body: "We are wholesale traders. Our own sourcing offices buy in the diamond and gem markets of Mumbai and Jaipur, and our own factory makes every piece." },
  { title: "Certified on request", body: "Ask for a gemologist certification with any piece, detailing the stones, carat weight and gold." },
  { title: "Insured overnight delivery", body: "Ready-stock pieces ship within 3–5 business days by overnight FedEx, insured for their full value until signed for." },
];

/** Client reviews when available; otherwise "Why clients choose Yara". */
export function Reviews() {
  const reviews = site.reviews;
  const hasReviews = reviews.length > 0;
  return (
    <section data-reveal className="mt-14 bg-surface py-12 sm:mt-28 sm:py-20">
      <div className="mx-auto max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">{hasReviews ? "What our clients say" : "Why clients choose Yara"}</p>
          <h2 className="mt-4 font-display text-4xl">
            Trusted <em className="font-normal">worldwide</em>
          </h2>
          <Ornament className="mt-4" />
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {hasReviews
            ? reviews.map((r) => (
                <li key={r.name + r.quote.slice(0, 20)}>
                  <figure className="flex h-full flex-col border border-line bg-background p-8">
                    <p aria-label={`${r.stars ?? 5} out of 5 stars`} className="tracking-[0.2em] text-gold">
                      {"★".repeat(r.stars ?? 5)}
                    </p>
                    <blockquote className="mt-4 flex-1 font-display text-xl leading-snug">“{r.quote}”</blockquote>
                    <figcaption className="mt-6 text-xs uppercase tracking-[0.18em] text-muted">
                      {r.name}
                      {r.role && ` · ${r.role}`}
                      {r.city && `, ${r.city}`}
                    </figcaption>
                  </figure>
                </li>
              ))
            : PROMISES.map((p) => (
                <li key={p.title}>
                  <div className="flex h-full flex-col border border-line bg-background p-8">
                    <span aria-hidden className="text-gold">✦</span>
                    <h3 className="mt-4 font-display text-2xl">{p.title}</h3>
                    <p className="mt-3 text-muted">{p.body}</p>
                  </div>
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
