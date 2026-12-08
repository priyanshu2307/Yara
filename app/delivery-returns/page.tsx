import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Delivery & Returns" };

export default function DeliveryReturnsPage() {
  const { returnDays } = site.policy;
  const { email, phone } = site.contact;
  return (
    <InfoPage
      eyebrow="Customer care"
      title="Delivery & Returns"
      intro="Every Yara piece travels to you fully insured, overnight, at no cost to you."
    >
      <h2>Delivery</h2>
      <p>
        <strong>Complimentary overnight FedEx insured delivery</strong> on every order. Your piece is
        insured for its full value from our New York showroom until it is signed for at your door.
      </p>
      <ul>
        <li>Ready-stock pieces ship promptly from our New York showroom.</li>
        <li>A signature is required on delivery for your security.</li>
        <li>You&apos;ll receive a FedEx tracking number by email as soon as your order ships.</li>
        <li>Bespoke and made-to-order pieces ship once complete; we&apos;ll confirm timing with you directly.</li>
      </ul>

      <h3>What arrives with your piece</h3>
      <ul>
        <li>A complimentary gemologist certification card detailing the stones, carat weight and gold.</li>
        <li>Our signature Yara presentation box, ready to give.</li>
      </ul>

      <h3>International orders</h3>
      <p>
        For delivery outside the United States, please <Link href="/appointments">contact us</Link> and we&apos;ll
        confirm options, timing and any duties for your destination.
      </p>

      <h2>Returns & exchanges</h2>
      <p>
        If your piece isn&apos;t quite right, you may return or exchange it within{" "}
        <strong>{returnDays} days of delivery</strong>.
      </p>
      <ul>
        <li>Pieces must be unworn, in their original condition, with the certification card and packaging.</li>
        <li>Bespoke, custom, engraved and resized pieces are made for you and can&apos;t be returned.</li>
        <li>Returns are inspected by our team on arrival; refunds go back to your original payment method.</li>
      </ul>

      <h3>How to start a return</h3>
      <p>
        Email <a href={`mailto:${email}`}>{email}</a>
        {phone && (
          <>
            {" "}or call <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
          </>
        )}{" "}
        with your order number. We&apos;ll send you an insured FedEx return label and instructions.
      </p>

      <h2>Resizing</h2>
      <p>
        Most rings can be resized by our workshop. Contact us before wearing your ring so we can advise
        on the best option for your design. See our <Link href="/faq">FAQs</Link> for more.
      </p>
    </InfoPage>
  );
}
