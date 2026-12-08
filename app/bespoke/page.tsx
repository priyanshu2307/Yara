import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { SketchToJewel } from "@/components/sketch-to-jewel";
import { Ornament } from "@/components/ornament";

export const metadata = {
  title: "Bespoke",
  description: "Bespoke fine jewelry designed around your stone, from engagement rings to heirloom redesigns.",
};

const creations = [
  {
    title: "Engagement rings",
    body: "Solitaires, toi et moi and halo rings, built around a diamond or colored stone chosen just for you.",
    image: "/images/yara-site/ring-emerald-eternity.webp",
    alt: "Emerald eternity band with gold links",
  },
  {
    title: "Heirloom redesigns",
    body: "Bring us a family stone and we'll give it a new setting, keeping its story and giving it a new life.",
    image: "/images/yara-site/ring-diamond-emerald-wrap.webp",
    alt: "Wrap ring with a row of diamonds and a row of emeralds in yellow gold",
  },
  {
    title: "One of a kind",
    body: "Statement necklaces, cocktail rings and bracelets made once, for one person.",
    image: "/images/yara-site/emerald-necklace-close.webp",
    alt: "Emerald riviera necklace worn close to the neck",
  },
];

const steps = [
  { n: "01", title: "Consult", body: "Tell us what you have in mind: a stone, a sketch, a feeling. In New York or by video." },
  { n: "02", title: "Choose the stone", body: "We source options from Mumbai and Jaipur and you choose by eye." },
  { n: "03", title: "Design", body: "Renderings of the setting, refined with you until every detail is right." },
  { n: "04", title: "Craft & deliver", body: "Set by hand, then sent to you by overnight FedEx, fully insured." },
];

const promise = [
  { title: "Complimentary certification card", body: "A signed gemologist card with every piece." },
  { title: "Overnight FedEx insured delivery", body: "Complimentary, wherever you are." },
  { title: "Private appointments", body: "580 Fifth Avenue, New York, or by video." },
];

const eyebrow = "text-xs uppercase tracking-[0.3em] text-accent";

export default function BespokePage() {
  return (
    <>
      {/* Banner: text on green beside the photo, so nothing covers the jewelry */}
      <section className="grid bg-foreground md:min-h-[70svh] md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16">
          <p className="text-xs uppercase tracking-[0.3em] text-champagne">Bespoke</p>
          <h1 className="mt-5 font-display text-5xl leading-tight text-white sm:text-6xl">
            Designed around <em className="font-normal">your stone</em>
          </h1>
          <p className="mt-5 max-w-md text-white/85">
            From engagement rings to heirloom redesigns, every bespoke Yara piece begins with a stone
            chosen by eye and a conversation with you.
          </p>
          <a
            href="#start"
            className="mt-8 self-start bg-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-foreground transition hover:bg-champagne"
          >
            Start your design
          </a>
        </div>
        <div className="relative aspect-[4/3] md:aspect-auto">
          <Image src="/images/yara-site/emerald-full-look.webp" alt="Emerald necklace, emerald rings and an emerald bracelet worn with a white top" fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* What we create */}
      <section data-reveal className="mx-auto max-w-[1760px] px-4 pt-24 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className={eyebrow}>What we create</p>
          <h2 className="mt-4 font-display text-4xl">Made once, made for you</h2>
          <Ornament className="mt-4" />
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {creations.map((c) => (
            <li key={c.title}>
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-5 font-display text-2xl">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <SketchToJewel cta={{ href: "#start", label: "Start your design" }} />

      {/* Journey */}
      <section data-reveal className="mx-auto max-w-[1760px] px-4 pt-24 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className={eyebrow}>The journey</p>
          <h2 className="mt-4 font-display text-4xl">From idea to heirloom</h2>
          <Ornament className="mt-4" />
        </div>
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gold/50 lg:block" />
          {steps.map((s) => (
            <li key={s.n} className="relative text-center">
              <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold bg-background font-display text-lg text-gold">
                {s.n}
              </span>
              <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Promise */}
      <section data-reveal className="mt-24 bg-foreground text-background">
        <div className="mx-auto grid max-w-[1760px] gap-10 px-4 py-16 text-center sm:px-6 lg:px-10 md:grid-cols-3">
          {promise.map((p) => (
            <div key={p.title}>
              <span aria-hidden className="text-champagne">✦</span>
              <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm text-background/70">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section id="start" className="mx-auto grid max-w-[1760px] scroll-mt-32 gap-10 px-4 pt-24 sm:px-6 lg:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="relative hidden aspect-[4/5] overflow-hidden bg-surface lg:block">
          <Image src="/images/yara-site/custom-piece-coffee.webp" alt="Two friends over coffee wearing Yara rings and bracelets, with a Yara catalogue" fill sizes="35vw" className="object-cover" />
        </div>
        <div className="bg-surface p-6 sm:p-10">
          <p className={eyebrow}>Start a design</p>
          <h2 className="mt-4 font-display text-4xl">Tell us about your piece</h2>
          <p className="mt-3 text-sm text-muted">
            We usually reply within one business day. Prefer to talk?{" "}
            <Link href="/appointments" className="text-foreground underline underline-offset-4">
              Book an appointment
            </Link>
            .
          </p>
          <div className="mt-8">
            <InquiryForm
              subject="Bespoke inquiry"
              submitLabel="Send inquiry"
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "piece", label: "Type of piece", options: ["Engagement ring", "Ring", "Necklace", "Earrings", "Bracelet", "Redesign an heirloom", "Other"] },
                { name: "stone", label: "Preferred stone", options: ["Emerald", "Ruby", "Sapphire", "Aquamarine", "Diamond", "Not sure yet"] },
                { name: "budget", label: "Budget (USD)", options: ["Under 5,000", "5,000 to 15,000", "15,000 to 50,000", "50,000+"] },
                { name: "details", label: "Tell us about your idea", textarea: true, required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
