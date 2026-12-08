import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "FAQs" };

export default function FaqPage() {
  const { email } = site.contact;
  const groups: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
    {
      title: "Orders & delivery",
      items: [
        { q: "How much is shipping?", a: "Nothing. Every order ships with complimentary overnight FedEx insured delivery." },
        { q: "When will my order ship?", a: "Ready-stock pieces ship promptly from New York, and you'll get a FedEx tracking number by email. Bespoke pieces ship once complete." },
        { q: "Do you ship internationally?", a: <>Please <Link href="/appointments">contact us</Link> and we&apos;ll confirm options and any duties for your country.</> },
        { q: "Is my order insured?", a: "Yes, fully insured from our New York showroom until it's signed for at your door." },
      ],
    },
    {
      title: "Our jewelry",
      items: [
        { q: "Are your stones natural?", a: "Our diamonds are sourced from Mumbai and our color stones from Jaipur. Ask us about any individual stone and we'll share its details." },
        { q: "Does my piece come with certification?", a: "Yes. Every piece includes a complimentary gemologist certification card detailing the stones, carat weight and gold." },
        { q: "What gold do you use?", a: "Gold karat and color are listed on each product page, and on your certification card." },
        { q: "How do I learn more about each stone?", a: <>Visit <Link href="/stones">The Stone Guide</Link> for origins, hardness, birthstones and care.</> },
      ],
    },
    {
      title: "Returns, sizing & care",
      items: [
        { q: "What is your return policy?", a: <>Returns and exchanges within {site.policy.returnDays} days of delivery for unworn standard pieces. Bespoke and custom pieces are final. See <Link href="/delivery-returns">Delivery &amp; Returns</Link>.</> },
        { q: "Can I customize a piece?", a: <>Ready-to-ship pieces can be sized only: ring size, bracelet length and necklace length. Metal, gold purity, weight and stones are as described on each product page. For a piece designed around you, see <Link href="/bespoke">Bespoke</Link>.</> },
        { q: "How do I find my size?", a: <>Use our <Link href="/size-guide">Size Guide</Link> for rings, bracelets and necklaces, or contact us and we&apos;ll help.</> },
        { q: "Can my ring be resized?", a: "Most rings can be resized by our workshop. Please contact us before wearing it so we can advise." },
        { q: "How should I care for my jewelry?", a: <>See <Link href="/care">Care for your Jewelry</Link> for stone-by-stone advice.</> },
      ],
    },
    {
      title: "Appointments, bespoke & wholesale",
      items: [
        { q: "Can I see pieces in person?", a: <>Yes, at our showroom at 580 Fifth Avenue, New York, by appointment. <Link href="/appointments">Book an appointment</Link>.</> },
        { q: "Do you make custom pieces?", a: <>Yes. From engagement rings to heirloom redesigns, see <Link href="/bespoke">Bespoke</Link>.</> },
        { q: "Do you work with retailers?", a: <>Yes, we partner with boutiques, wholesale buyers and retailers. See <Link href="/wholesale">Wholesale</Link>.</> },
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
