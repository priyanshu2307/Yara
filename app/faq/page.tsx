import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "FAQs" };

export default function FaqPage() {
  const { email } = site.contact;
  const { processing, customLeadTime, fullRefundDays, returnDays, restockingFee } = site.policy;
  const groups: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
    {
      title: "Orders & delivery",
      items: [
        { q: "How much is shipping?", a: `Nothing within the US: orders ship with complimentary overnight FedEx insured delivery, and an adult signature is required. Orders over ${site.policy.freeWorldwideOver} also ship free worldwide.` },
        { q: "When will my order ship?", a: `Ready-stock pieces are processed and shipped within ${processing}, and you'll get a FedEx tracking number by email. If you request certification, please allow the full ${processing}. Custom pieces are delivered in ${customLeadTime} after the design is confirmed.` },
        { q: "Do you ship internationally?", a: <>Yes. Orders over {site.policy.freeWorldwideOver} ship free, fully insured, worldwide. For smaller international orders, please <Link href="/appointments">contact us</Link> and we&apos;ll confirm shipping options. Any import duties and taxes in your country are payable on delivery.</> },
        { q: "Is my order insured?", a: "Yes, fully insured from our New York showroom until it's signed for at your door." },
      ],
    },
    {
      title: "Our jewelry",
      items: [
        { q: "Are your stones natural?", a: "Yes. Our stones are natural and untreated unless a treatment is stated on the product page or your invoice. Some gems are traditionally treated (most emeralds, for example, are oiled), and we always disclose a treatment we know of. Our diamonds are conflict-free. Ask us about any stone and we'll share its details." },
        { q: "Does my piece come with certification?", a: <>Certification is available <strong>on request</strong>. Ask when you order and we&apos;ll arrange a GIA or GAL certificate detailing the stones, carat weight and gold; please allow the full {processing} of processing. See <Link href="/stones#certification">certification</Link>.</> },
        { q: "Where do your stones come from?", a: "We are wholesale traders who go direct to market. Our own sourcing offices buy diamonds in Mumbai and color stones in Jaipur, two of the world's great gem markets, and our own factory makes the jewelry." },
        { q: "What gold do you use?", a: "Gold karat and color are listed on each product page and on your invoice." },
        { q: "How do I learn more about each stone?", a: <>Visit <Link href="/stones">The Stone Guide</Link> for origins, hardness, birthstones and care.</> },
      ],
    },
    {
      title: "Returns, sizing & care",
      items: [
        { q: "What is your return policy?", a: <>Contact us first. Unworn ready-stock pieces returned within {fullRefundDays} days of delivery get a full refund; from then until day {returnDays} a {restockingFee} restocking fee applies, and we can&apos;t accept returns after {returnDays} days. Return postage and insurance are at your cost. Custom, bespoke, engraved and resized pieces are final sale. See <Link href="/delivery-returns">Delivery &amp; Returns</Link>.</> },
        { q: "Can I customize a piece?", a: <>Ready-to-ship pieces can be sized only: ring size, bracelet length and necklace length. Metal, gold purity, weight and stones are as described on each product page. For a piece designed around you, see <Link href="/bespoke">Bespoke</Link>.</> },
        { q: "How do I find my size?", a: <>Use our <Link href="/size-guide">Size Guide</Link> for rings, bracelets and necklaces, or contact us and we&apos;ll help.</> },
        { q: "Can my ring be resized?", a: "Most rings can be resized. Please contact us before wearing it so we can advise. A resized piece becomes final sale, so please check your size first." },
        { q: "How should I care for my jewelry?", a: <>See <Link href="/care">Care for your Jewelry</Link> for stone-by-stone advice.</> },
      ],
    },
    {
      title: "Appointments, bespoke & wholesale",
      items: [
        { q: "Can I see pieces in person?", a: <>Yes, at our showroom at 580 Fifth Avenue, New York, by appointment. <Link href="/appointments">Book an appointment</Link>.</> },
        { q: "Do you make custom pieces?", a: <>Yes. From engagement rings to heirloom redesigns, custom pieces are delivered in {customLeadTime} after your design is confirmed. See <Link href="/bespoke">Bespoke</Link>.</> },
        { q: "Do you work with retailers?", a: <>Yes, we partner with boutiques, wholesale buyers and retailers, and you can start small with a single custom piece. See <Link href="/wholesale">Wholesale</Link>.</> },
        { q: "How do partners see wholesale pricing?", a: <>Approved partners receive a partner account. Once signed in, wholesale pricing is shown across the site. <Link href="/wholesale#partner">Apply to become a partner</Link>.</> },
        { q: "How do I contact you?", a: <>Email <a href={`mailto:${email}`}>{email}</a>, or use the WhatsApp button on any page.</> },
      ],
    },
  ];

  return (
    <InfoPage eyebrow="Customer care" title="Frequently asked questions">
      {groups.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <div className="divide-y divide-line border-y border-line">
            {g.items.map((it) => (
              <details key={it.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-foreground">
                  {it.q}
                  <span aria-hidden className="text-gold transition group-open:rotate-45">+</span>
                </summary>
                <div className="mt-3 text-foreground/80">{it.a}</div>
              </details>
            ))}
          </div>
        </section>
      ))}
    </InfoPage>
  );
}
