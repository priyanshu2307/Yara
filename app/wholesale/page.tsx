import { SplitSection } from "@/components/split-section";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { Ornament } from "@/components/ornament";
import { site } from "@/lib/site";

export const metadata = {
  title: "Wholesale & Partnerships",
  description:
    "Wholesale and retail partnerships with Yara New York: wholesale traders going direct to market, with sourcing offices in Mumbai and Jaipur, our own factory, and private label. Start with a single custom piece.",
};

const shopId = process.env.NEXT_PUBLIC_SHOPIFY_SHOP_ID;
const partnerLogin = shopId ? `https://shopify.com/${shopId}/account` : "/appointments";

const eyebrow = "text-xs uppercase tracking-[0.3em] text-accent";

const benefits = [
  {
    title: "Direct-to-market pricing",
    body: "We are wholesale traders: our own offices buy in the Mumbai and Jaipur markets and our own factory makes every piece, with no middlemen in between. Pricing among the most competitive in the market.",
  },
  {
    title: "1,000+ designs in ready stock",
    body: "Rings, necklaces, bracelets and earrings ready to ship, so you can stock quickly and reorder with confidence.",
  },
  {
    title: "Private label",
    body: "Build your own line with your branding, designed and made by our team.",
  },
  {
    title: "Partner account & pricing",
    body: "Approved partners get a partner account: sign in to see wholesale pricing and order online.",
  },
  {
    title: "Start with a custom piece",
    body: "No large first order needed. Begin with a single custom piece, delivered 4–6 weeks after the design is confirmed, and grow from there.",
  },
  {
    title: "Certified on request, insured",
    body: "Gemologist certification on request, and overnight FedEx insured delivery. A dedicated contact who understands your business.",
  },
];

const partners = [
  { title: "Boutiques", body: "Curating your first fine jewelry edit, or growing one." },
  { title: "Wholesale buyers", body: "Looking for a reliable, long-term source of diamonds and color stones." },
  { title: "Established retailers", body: "Raising the bar on what you carry, from everyday pieces to high jewelry." },
];

const steps = [
  { n: "01", title: "Connect", body: "Tell us about your store, your clients and what you're looking for. Happy to start small, with a single custom piece." },
  { n: "02", title: "Curate", body: "Review our line sheets, visit our New York showroom, or join a video viewing." },
  { n: "03", title: "Order", body: "Once approved, sign in to your partner account to see wholesale pricing and order. We ship overnight by FedEx, fully insured." },
];

export default function WholesalePage() {
  return (
    <>
      {/* Banner: text on green beside the photo, so nothing covers the jewelry */}
      <section className="bg-foreground">
        <SplitSection image={{ src: "/images/yara-site/ring-trinity-emerald.webp", alt: "Trinity emerald and diamond halo ring in yellow gold" }} preload className="py-12 md:py-16" frameClassName="">
          <p className="text-xs uppercase tracking-[0.3em] text-champagne">Wholesale & partnerships</p>
          <h1 className="mt-5 font-display text-5xl leading-tight text-white sm:text-6xl">
            Fine jewelry for <em className="font-normal">stores & stories</em>
          </h1>
          <p className="mt-5 max-w-md text-white/85">
            We partner with boutiques, wholesale buyers and retailers across the US and worldwide,
            as wholesale traders going direct to market. Start small, with a single custom piece.
          </p>
          <a href="#partner" className="mt-8 inline-block bg-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-foreground transition hover:bg-champagne">
            Become a partner
          </a>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {site.stats
              .filter((st) => st.value)
              .slice(0, 3)
              .map((st) => (
                <div key={st.label}>
                  <dt className="sr-only">{st.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl text-champagne sm:text-3xl">{st.value}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-white/70">{st.label}</span>
                  </dd>
                </div>
              ))}
          </dl>
        </SplitSection>
      </section>

      {/* Intro */}
      <section data-reveal className="mx-auto max-w-3xl px-4 pt-24 text-center sm:px-6 lg:px-10">
        <p className={eyebrow}>Wholesale traders, direct to market</p>
        <h2 className="mt-4 font-display text-4xl leading-tight">Our own offices, our own factory</h2>
        <Ornament className="mt-4" />
        <p className="mt-6 text-muted">
          We have sourcing offices in Mumbai, India’s diamond capital, and Jaipur, one of the world’s great
          colored gemstone markets, buying directly in those markets. Our own factory makes every piece,
          with fine gold craftsmanship guided by generations of expertise. Our New York showroom tells us
          what the luxury buyer wants; our offices and factory give us direct access to deliver it.
        </p>
      </section>

      {/* Benefits */}
      <section data-reveal className="mx-auto max-w-[1760px] px-4 pt-20 sm:px-6 lg:px-10">
        <h2 className="text-center font-display text-4xl">What you get as a Yara partner</h2>
        <ul className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="bg-background p-8">
              <span aria-hidden className="text-gold">✦</span>
              <h3 className="mt-3 font-display text-2xl">{b.title}</h3>
              <p className="mt-2 text-sm text-muted">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Who we work with + how it works */}
      <section data-reveal className="mx-auto grid max-w-[1760px] gap-16 px-4 pt-24 sm:px-6 lg:px-10 lg:grid-cols-2">
        <div>
          <p className={eyebrow}>Who we work with</p>
          <h2 className="mt-4 font-display text-4xl">Partners of every size</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {partners.map((p) => (
              <li key={p.title} className="py-5">
                <h3 className="font-display text-2xl">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={eyebrow}>How it works</p>
          <h2 className="mt-4 font-display text-4xl">Three simple steps</h2>
          <ol className="mt-8 space-y-6">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold font-display text-lg text-gold">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Memberships */}
      <section data-reveal className="mx-auto max-w-5xl px-4 pt-24 text-center sm:px-6 lg:px-10">
        <p className={eyebrow}>Trusted by the trade</p>
        <ul className="mt-8 grid items-center gap-8 sm:grid-cols-3">
          {site.memberships.map((m) => (
            <li key={m.name} className="flex flex-col items-center gap-2">
              <Image src={m.logo} alt={m.name} width={369} height={163} className="h-16 w-auto" />
              <span className="text-xs text-muted">{m.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Form */}
      <section id="partner" className="mx-auto max-w-4xl scroll-mt-32 px-4 pt-24 sm:px-6 lg:px-10">
        <div className="bg-surface p-6 sm:p-10">
          <p className={eyebrow}>Become a partner</p>
          <h2 className="mt-4 font-display text-4xl">Every great partnership starts with a conversation</h2>
          <p className="mt-3 text-sm text-muted">
            Tell us about your business. Once approved, you’ll receive a partner account to sign in, see
            wholesale pricing and order online. Prefer to talk?{" "}
            <Link href="/appointments" className="text-foreground underline underline-offset-4">
              Book a showroom visit
            </Link>
            .
          </p>
          <p className="mt-3 text-sm text-muted">
            Already a partner?{" "}
            <a href={partnerLogin} className="text-foreground underline underline-offset-4">
              Sign in to your partner account
            </a>
          </p>
          <div className="mt-8">
            <InquiryForm
              kind="wholesale"
              mailTo="sales@yaranewyork.com"
              subject="Wholesale partner application"
              submitLabel="Apply to become a partner"
              successMessage="Thank you. Your application is with our team. We review every application personally and will reply within two business days."
              fields={[
                { name: "business", label: "Business name", required: true },
                { name: "name", label: "Your name", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel", required: true },
                { name: "type", label: "Business type", options: ["Boutique", "Wholesale buyer", "Retailer / chain", "Online store", "Private label", "Other"] },
                { name: "location", label: "City & country" },
                { name: "website", label: "Website or Instagram" },
                { name: "interest", label: "Interested in", options: ["A custom piece to start", "Ready stock", "Private label", "All of these"] },
                { name: "details", label: "Tell us about your needs", textarea: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
