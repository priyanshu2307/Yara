import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  const { legalName, governingState, updated, returnDays } = site.policy;
  const { email } = site.contact;
  return (
    <InfoPage eyebrow="Legal" title="Terms & Conditions" updated={updated}>
      <p>
        These terms apply to your use of this website and to purchases from {legalName} (&ldquo;Yara&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the site or placing an order you agree to them.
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
        may decline or cancel an order, for example if an item is unavailable, and will refund you in full.
      </p>

      <h2>Delivery, returns & exchanges</h2>
      <p>
        Delivery is complimentary by overnight FedEx, insured until signed for. Standard pieces may be
        returned within {returnDays} days of delivery as described in our{" "}
        <Link href="/delivery-returns">Delivery &amp; Returns</Link> policy. Bespoke, custom, engraved and
        resized pieces are final sale.
      </p>

      <h2>Bespoke commissions</h2>
      <p>
        Bespoke work begins once a design and deposit are agreed in writing. Because each piece is made
        for you, deposits and finished bespoke pieces are non-refundable unless we agree otherwise.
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
