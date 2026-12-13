import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Delivery & Returns" };

export default function DeliveryReturnsPage() {
  const { fullRefundDays, returnDays, restockingFee, refundDays, damageReportHours, processing, customLeadTime, freeWorldwideOver, updated } =
    site.policy;
  const { email, phone } = site.contact;
  const contact = (
    <>
      email <a href={`mailto:${email}`}>{email}</a>
      {phone && (
        <>
          {" "}or call <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
        </>
      )}
    </>
  );
  return (
    <InfoPage
      eyebrow="Customer care"
      title="Delivery & Returns"
      updated={updated}
      intro="Every Yara piece travels to you fully insured. Here is exactly how delivery, returns and exchanges work."
    >
      <h2>Processing time</h2>
      <p>
        Ready-stock pieces are processed and shipped within <strong>{processing}</strong> of your order.
        If you request GIA or GAL certification, please allow the full {processing}.
      </p>
      <p>
        Custom and bespoke pieces are delivered in <strong>{customLeadTime}</strong> after your design is
        confirmed. We&apos;ll keep you updated, and tell you straight away if anything changes your delivery date.
      </p>

      <h2>Delivery</h2>
      <p>
        <strong>Complimentary overnight FedEx insured delivery</strong> on orders within the United
        States, and <strong>free insured shipping worldwide on orders over {freeWorldwideOver}</strong>. Your
        piece is insured for its full value until it is delivered.
      </p>
      <ul>
        <li>You&apos;ll receive a FedEx tracking number by email as soon as your order ships.</li>
        <li>
          An <strong>adult signature is required</strong> on delivery. If no one is available, FedEx will
          leave a notice and try again, or you can collect from a nearby FedEx location. Contact us if you
          need to change the delivery address or date.
        </li>
        <li>Responsibility for the piece passes to you once it has been delivered and signed for.</li>
        <li>
          For high-value orders we may ask you to verify your identity or payment before we ship. If we
          can&apos;t verify an order and cancel it, you&apos;ll receive a full refund.
        </li>
      </ul>

      <h3>What arrives with your piece</h3>
      <ul>
        <li>Our Yara presentation box, ready to give.</li>
        <li>
          Your GIA or GAL certificate, if you requested one. Certification is available on request; see{" "}
          <Link href="/stones#certification">certification</Link>.
        </li>
      </ul>

      <h3>International orders</h3>
      <p>
        Orders over <strong>{freeWorldwideOver}</strong> ship free worldwide. For smaller orders outside the
        United States, please <Link href="/appointments">contact us</Link> before ordering. We&apos;ll confirm
        shipping options, timing and how returns work for your destination. Import duties and taxes are set by
        your country and are payable on delivery.
      </p>

      <h2>Returns</h2>
      <p>Please contact us before sending anything back, so we can guide you through it.</p>
      <ul>
        <li>
          <strong>Within {fullRefundDays} days of delivery:</strong> full refund.
        </li>
        <li>
          <strong>From day {fullRefundDays + 1} to day {returnDays}:</strong> a {restockingFee} restocking fee applies.
        </li>
        <li>
          <strong>After {returnDays} days:</strong> we&apos;re unable to accept returns.
        </li>
        <li>
          Pieces must be unworn and undamaged, with all original packaging and certificates. Pieces that come
          back worn, damaged or incomplete can&apos;t be refunded and will be returned to you.
        </li>
        <li>
          Return postage and insurance are at your cost. Please ship fully insured with a signature
          required; we can&apos;t accept responsibility for returns lost in transit.
        </li>
        <li>
          Refunds are issued to your original payment method within {refundDays} business days of your return
          arriving and passing inspection.
        </li>
        <li>
          Custom, bespoke, engraved and resized pieces are made for you and are <strong>final sale</strong>.
        </li>
      </ul>

      <h3>Damaged or wrong item</h3>
      <p>
        If your piece arrives damaged, or isn&apos;t what you ordered, tell us within{" "}
        <strong>{damageReportHours} hours of delivery</strong> with photos, and we&apos;ll put it right.
      </p>

      <h3>Exchanges</h3>
      <p>
        You can exchange a ready-stock piece, including for a different size, within the same {returnDays}-day
        window and on the same conditions as a return. We treat an exchange as a return and a new order: if
        the new piece costs more, we&apos;ll charge the difference; if it costs less, we&apos;ll refund it.
      </p>

      <h3>How to start a return or exchange</h3>
      <p>Please {contact} with your order number and we&apos;ll send you instructions.</p>

      <h2>Resizing</h2>
      <p>
        Most rings can be resized. Please contact us before wearing your ring so we can advise on the best
        option for your design. <strong>A resized piece becomes final sale</strong> and can&apos;t be returned,
        so please check your size with our <Link href="/size-guide">Size Guide</Link> first. See our{" "}
        <Link href="/faq">FAQs</Link> for more.
      </p>
    </InfoPage>
  );
}
