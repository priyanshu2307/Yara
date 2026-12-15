import Link from "next/link";
import { Ornament } from "@/components/ornament";
import { StoneFacts } from "@/components/stone-facts";
import { site } from "@/lib/site";
import { birthstones, stones } from "@/lib/stones";

export const metadata = {
  title: "The Stone Guide",
  description: "Emerald, ruby, sapphire, aquamarine and diamond: origins, hardness, birthstones, what to look for and how to care for them.",
};

export default function StonesPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pt-20 text-center sm:px-6 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">The Stone Guide</p>
        <h1 className="mt-6 font-display text-5xl leading-tight sm:text-6xl">
          Know your <em className="font-normal">stone</em>
        </h1>
        <Ornament className="mt-6" />
        <p className="mt-6 text-lg text-muted">
          Every Yara piece begins with the stone. Diamonds from Mumbai, color stones from the gem
          markets of Jaipur, each one chosen by eye. Here is what makes each of them special.
        </p>
        <nav aria-label="Stones" className="mt-8 flex flex-wrap justify-center gap-2">
          {stones.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="border border-line px-4 py-1.5 text-xs uppercase tracking-[0.15em] hover:border-foreground"
            >
              {s.name}
            </a>
          ))}
          <a href="#birthstones" className="border border-line px-4 py-1.5 text-xs uppercase tracking-[0.15em] hover:border-foreground">
            Birthstones
          </a>
        </nav>
      </section>

      <div className="mt-20 flex flex-col gap-24">
        {stones.map((s, i) => (
          <StoneFacts key={s.id} stone={s} reverse={i % 2 === 1} />
        ))}
      </div>

      <section id="birthstones" className="mx-auto mt-24 max-w-[1200px] scroll-mt-32 px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Birthstone chart</p>
          <h2 className="mt-4 font-display text-4xl">A stone for every month</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Find the birthstone for a birthday or anniversary. Months we carry link straight to the pieces; for the
            rest, we can source the stone and make a piece to order.
          </p>
        </div>
        <ol className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {birthstones.map((b) => {
            const body = (
              <>
                <span aria-hidden className="h-9 w-9 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: b.color }} />
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">{b.month}</span>
                  <span className="mt-0.5 block font-display text-xl leading-tight">{b.stones}</span>
                  <span className={`mt-1 block text-[11px] uppercase tracking-[0.16em] ${b.href ? "text-accent" : "text-muted"}`}>
                    {b.href ? "Shop now →" : "Made to order"}
                  </span>
                </span>
              </>
            );
            return (
              <li key={b.month} className="bg-background">
                {b.href ? (
                  <Link href={b.href} className="flex h-full items-center gap-4 p-5 transition hover:bg-surface">
                    {body}
                  </Link>
                ) : (
                  <Link href="/bespoke" className="flex h-full items-center gap-4 p-5 transition hover:bg-surface">
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section id="certification" className="mx-auto mt-24 max-w-4xl scroll-mt-32 px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 bg-foreground px-8 py-12 text-background sm:px-12 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-champagne">Available on request</p>
            <h2 className="mt-4 font-display text-3xl">{site.certification.title}</h2>
            <p className="mt-3 max-w-xl text-background/75">{site.certification.body}</p>
            <p className="mt-3 text-sm text-background/60">Ask by email, phone or WhatsApp when you order, and we&apos;ll confirm the details.</p>
          </div>
          <p className="font-display text-4xl italic text-champagne">{site.certification.price}</p>
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          US orders ship within 3–5 business days with complimentary overnight FedEx insured delivery.
        </p>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-4 text-center sm:px-6 lg:px-10">
        <h2 className="font-display text-3xl">Looking for something specific?</h2>
        <p className="mt-4 text-muted">
          Our offices in Mumbai and Jaipur find stones to order, from a single emerald to a matched suite. Tell us what you have in mind.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/bespoke" className="bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent">
            Start a bespoke piece
          </Link>
          <Link href="/appointments" className="border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background">
            Book an appointment
          </Link>
        </div>
      </section>
    </>
  );
}
