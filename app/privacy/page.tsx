import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  const { legalName, updated } = site.policy;
  const { email, address } = site.contact;
  return (
    <InfoPage eyebrow="Legal" title="Privacy Policy" updated={updated}>
      <p>
        This policy explains how {legalName} collects and uses personal information when you visit this
        site, shop with us or contact us.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Orders:</strong> name, email, phone, shipping and billing address. Payment details are entered on Shopify&apos;s secure checkout; we never see or store your full card number.</li>
        <li><strong>Newsletter:</strong> your email (and your birthday, if you choose to share it) when you subscribe.</li>
        <li><strong>Inquiries:</strong> what you send us by email, WhatsApp or our appointment, bespoke and wholesale forms.</li>
        <li><strong>Technical data:</strong> a small amount of information needed to run the site, such as the contents of your bag. See our <Link href="/cookies">Cookies Policy</Link>.</li>
        <li><strong>Advertising data:</strong> the Meta Pixel records which pages and products you view and what you add to your bag, so we can measure and improve our ads on Facebook and Instagram. Meta processes this under its own privacy policy. See our <Link href="/cookies">Cookies Policy</Link>.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To process, ship and support your orders, returns and appointments.</li>
        <li>To reply to your questions and bespoke or wholesale inquiries.</li>
        <li>To send news, trunk show invitations and offers if you&apos;ve subscribed. You can unsubscribe at any time from any email.</li>
        <li>To prevent fraud and meet legal obligations.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We don&apos;t sell your personal information. We share it only with providers who help us run our
        business: Shopify (store, checkout and customer accounts), FedEx (delivery), our website host, and
        email providers, each of whom may only use it to provide their service to us.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete your personal information, or opt out of marketing, by
        emailing <a href={`mailto:${email}`}>{email}</a>. Depending on where you live (for example
        California), you may have additional rights, which we will honor.
      </p>

      <h2>Keeping it safe</h2>
      <p>
        We use reputable providers and secure (HTTPS) connections, and keep information only as long as
        we need it for the purposes above or as required by law.
      </p>

      <h2>Contact</h2>
      <p>
        {legalName}, {address.join(", ")}. <a href={`mailto:${email}`}>{email}</a>
      </p>
    </InfoPage>
  );
}
