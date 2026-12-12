import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  const { legalName, governingState, updated, fullRefundDays, returnDays, restockingFee, refundDays, damageReportHours, processing, customLeadTime, lateFee } =
    site.policy;
  const { email } = site.contact;
  return (
    <InfoPage eyebrow="Legal" title="Terms & Conditions" updated={updated}>
      <p>
        These terms apply to your use of this website and to purchases from {legalName} (&ldquo;Yara&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the site or placing an order you agree to them.
      </p>

      <h2>Authenticity</h2>
      <p>
        Our stones are natural and untreated unless stated on the product page or your invoice. Our
        diamonds are conflict-free. Gemological grading is an expert opinion and may vary between labs.
        Gemologist certification is available on request.
      </p>

      <h2>Products & pricing</h2>
      <p>
        We describe and photograph our jewelry as accurately as we can. Natural stones vary, and colors
        can look different on different screens. Prices are shown in US dollars and may change without
        notice; the price at checkout is the price you pay. If a price is listed in error, we&apos;ll
        contact you before shipping and you may cancel.
      </p>

      <h2>Orders & payment</h2>
      <p>
        Checkout and payment are handled securely by Shopify. An order is accepted when we ship it; we
        may decline or cancel an order, for example if an item is unavailable or we can&apos;t verify the
        payment or your identity, and will refund you in full.
      </p>
      <p>
        Goods remain ours until paid for in full, and a payment counts as made only once the funds have
        cleared. On invoiced orders, past-due balances incur a late charge of {lateFee}.
      </p>

      <h2>Delivery</h2>
      <p>
        Ready-stock pieces are processed and shipped within {processing}. US delivery is complimentary by
        overnight FedEx, insured until delivered. An adult signature is required, and responsibility for
        the piece passes to you on delivery.
      </p>

      <h2>Returns & exchanges</h2>
      <p>
        Please contact us before returning anything. Unworn, undamaged ready-stock pieces returned with
        their packaging and certificates within {fullRefundDays} days of delivery receive a full refund.
        After {fullRefundDays} days a {restockingFee} restocking fee applies, and we can&apos;t accept returns
        after {returnDays} days. Return postage and insurance are at your cost. Refunds are made within{" "}
        {refundDays} business days of the return arriving and passing inspection. Tell us about a damaged or
        wrong item within {damageReportHours} hours of delivery, with photos. Custom, bespoke, engraved and
        resized pieces are final sale. Full details are in our{" "}
        <Link href="/delivery-returns">Delivery &amp; Returns</Link> policy.
      </p>

      <h2>Bespoke commissions</h2>
      <p>
        Bespoke work begins once a design and deposit are agreed in writing. Custom pieces are delivered
        in {customLeadTime} after the design is confirmed. Because each piece is made for you, deposits
        and finished custom pieces are final sale and non-refundable unless we agree otherwise.
      </p>

      <h2>Care</h2>
      <p>
        Fine jewelry needs care; see <Link href="/care">Care for your Jewelry</Link>. We are not liable
        for normal wear, accidental damage or the loss of stones after delivery.
      </p>

      <h2>Disputes</h2>
      <p>
        By paying for an order you agree to these terms. If something isn&apos;t right, please contact us
        first so we can resolve it. Chargebacks filed without giving us that chance will be disputed using
        the invoice, delivery and signature records.
      </p>

      <h2>Wholesale partners</h2>
      <p>
        These terms also apply to wholesale and trade orders unless your invoice or a written agreement
        with us says otherwise.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All designs, photographs, videos, text and logos on this site belong to Yara or its licensors and
        may not be copied or used without our written permission.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, our liability for any order is limited to the price you paid for
        it. Nothing in these terms limits rights you have under applicable consumer law.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of {governingState}, USA.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </InfoPage>
  );
}
