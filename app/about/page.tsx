import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "About us" };

// Copy from yaranewyork.com (home + about-us pages).
const partnerPerks = [
  "Diamonds sourced directly from Mumbai",
  "Color stones from Jaipur’s finest markets, including sapphires, emeralds, rubies and beyond",
  "Fine gold craftsmanship rooted in generational expertise",
  "Private label options for partners building their own line",
  "A team that understands your business, your buyer and your goals",
];

const eyebrow = "text-xs uppercase tracking-[0.3em] text-accent";

const founders = [
  {
    name: "Arihant",
    title: "The Color Hunter",
    body: "Raised on color. He has turned more emeralds, sapphires and rubies over in the light than most people have met people, and he’ll stare at a single stone for an hour before saying a word.",
  },
  {
    name: "Saiyam",
    title: "The Diamond Whisperer",
    body: "Speaks fluent Mumbai: cut, clarity, fire, and the quiet math of a stone that’s truly worth it. If a diamond doesn’t stop him in his tracks, it doesn’t make it into Yara.",
  },
  {
    name: "Vivek",
    title: "The Alchemist",
    body: "Hand him a sketch on a napkin and he’ll tell you how the gold will move, where every prong will sit, and how it will feel on the hand ten years from now. If it can be imagined, Vivek can make it, and make it last.",
  },
];

export default function AboutPage() {
  const { team, tray, showcase } = site.about;
  return (
    <>
      {/* Intro */}
      <section className="mx-auto max-w-3xl px-4 pt-20 text-center sm:px-6 lg:px-10">
        <p className={eyebrow}>About us</p>
        <h1 className="mt-6 font-display text-5xl leading-tight sm:text-6xl">
          Shaped by <em className="font-normal">New York</em>
        </h1>
        <p className="mt-6 text-lg text-muted">
          Yara is shaped by a city that celebrates individuality, creativity, and bold self
          expression. A place where cultures, perspectives, and styles converge, New York inspires a
          way of creating that is both timeless and constantly evolving.
        </p>
      </section>

      {/* Founders */}
      <section className="mx-auto mt-20 grid max-w-[1760px] items-start gap-10 px-4 sm:px-6 lg:px-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface md:sticky md:top-28">
          <Image src={team.src} alt="Yara founders Arihant, Saiyam and Vivek" fill preload sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className={eyebrow}>Our founders</p>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            Three friends. <em className="font-normal">One obsession.</em>
          </h2>
          <div className="mt-6 space-y-4 text-muted">
            <p>
              Every great jewel has an origin story. Ours begins with three friends who could never
              leave a stone alone: a color hunter, a diamond whisperer and an alchemist, each the best at
              exactly the thing the other two needed.
            </p>
            <p>
              Put them in one room and something reckless happens. Arguments about the perfect shade of
              green. Loupes out past midnight. A tray of rings that was supposed to be “just a few
              samples” quietly turning into a collection.
            </p>
            <p>
              Somewhere between the diamond bourses of Mumbai, the gem lanes of Jaipur and the rush of
              Fifth Avenue, they made a pact: build the jewelry house they’d want to buy from. No
              middlemen. No shortcuts. No stone they wouldn’t put on someone they love.
            </p>
            <p className="font-display text-2xl italic text-foreground">
              That pact has a name. Yara: the friend.
            </p>
          </div>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {founders.map((f) => (
              <li key={f.name} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-display text-3xl">{f.name}</h3>
                  <span className="text-xs uppercase tracking-[0.2em] text-accent">{f.title}</span>
                </div>
                <p className="mt-2 text-muted">{f.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-muted">
            So every Yara piece carries a little of all three: Arihant’s eye, Saiyam’s fire, Vivek’s
            hands, and the friendship that started it all.
          </p>
        </div>
      </section>

      {/* Meaning of Yara */}
      <section className="mx-auto mt-24 grid max-w-[1120px] items-center gap-10 px-4 sm:px-6 md:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="max-w-xl">
          <p className={eyebrow}>The collections</p>
          <h2 className="mt-5 font-display text-4xl leading-tight">Character, confidence, effortless sophistication</h2>
          <p className="mt-5 text-muted">
            Our collections reflect the spirit of New York through exceptional diamonds and vibrant
            colored gemstones, from deep emerald greens and rich sapphires to striking rubies and rare
            natural treasures. Each piece is designed to capture a sense of character, confidence, and
            effortless sophistication.
          </p>
          <p className="mt-4 text-muted">
            Guided by the meaning of Yara, we create jewelry that becomes part of the stories,
            milestones, and memories that define a life well lived.
          </p>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-surface md:max-w-none">
          <Image src="/images/yara-site/necklace-emerald.webp" alt="Emerald riviera necklace worn with a white shirt" fill quality={90} sizes="(min-width: 1120px) 440px, (min-width: 768px) 40vw, 384px" className="object-cover" />
        </div>
      </section>

      {/* Sourcing */}
      <section className="mt-24 bg-foreground text-background">
        <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[7fr_5fr] lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden md:order-2 md:max-w-none">
            <Image src={tray.src} alt={tray.alt} fill quality={90} sizes="(min-width: 1120px) 440px, (min-width: 768px) 40vw, 384px" className="object-cover" />
          </div>
          <div className="max-w-xl md:order-1">
            <p className="text-xs uppercase tracking-[0.3em] text-champagne">Earned at the source</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">Where New York meets India</h2>
            <p className="mt-5 text-background/75">
              Diamonds from Mumbai, India’s diamond capital. Color stones from Jaipur, the Pink City and
              one of the world’s most storied gemstone markets. Fine gold craftsmanship guided by
              generations of expertise. All of it brought together under one roof and designed for the
              global luxury market.
            </p>
            <p className="mt-4 text-background/75">
              We sit at the intersection of New York and India. One side tells us what the luxury buyer
              wants. The other gives us direct, uncompromised access to the stones that deliver it.
            </p>
            <p className="mt-6 font-display text-2xl italic text-champagne">
              Most brands cannot offer both. We are built on it.
            </p>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="mx-auto mt-24 grid max-w-[1120px] items-center gap-10 px-4 sm:px-6 md:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-surface md:max-w-none">
          <Image src={showcase.src} alt={showcase.alt} fill quality={90} sizes="(min-width: 1120px) 440px, (min-width: 768px) 40vw, 384px" className="object-cover" />
        </div>
        <div className="max-w-xl">
          <p className={eyebrow}>Fine jewelry for stores &amp; stories</p>
          <h2 className="mt-5 font-display text-4xl leading-tight">What you get as a Yara partner</h2>
          <ul className="mt-6 space-y-3">
            {partnerPerks.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted">
            Whether you are a boutique curating your first fine jewelry edit, a wholesale buyer looking
            for a reliable long-term partner, or an established retailer raising the bar on what you
            carry, every great partnership starts with a conversation. Looking for a piece of your
            own? We also work one-on-one with private clients on bespoke jewelry.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/appointments"
              className="inline-block bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
            >
              Connect now
            </Link>
            <Link
              href="/bespoke"
              className="inline-block border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background"
            >
              Bespoke
            </Link>
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="mx-auto mt-24 max-w-5xl px-4 text-center sm:px-6 lg:px-10">
        <p className={eyebrow}>Trusted by the trade</p>
        <h2 className="mt-4 font-display text-3xl">Proud member of</h2>
        <ul className="mt-10 grid items-center gap-8 sm:grid-cols-3">
          {site.memberships.map((m) => (
            <li key={m.name} className="flex flex-col items-center gap-3">
              <Image src={m.logo} alt={m.name} width={369} height={163} className="h-20 w-auto" />
              <span className="text-sm text-muted">{m.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
