import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";
import { AdOptOut } from "@/components/ad-opt-out";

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
        <li><strong>Advertising data:</strong> the Meta Pixel records which pages and products you view and what you add to your bag, and our Shopify store tells Meta about purchases, so we can measure and improve our ads on Facebook and Instagram. See <a href="#advertising">Advertising and your choices</a> and our <Link href="/cookies">Cookies Policy</Link>.</li>
        <li><strong>Analytics data:</strong> Google Analytics and Microsoft Clarity record how visitors use the site (pages viewed, clicks, scrolling, device, approximate location and how you found us), so we can see what works and fix what doesn&apos;t. Clarity can replay anonymous sessions; it hides what you type into forms. We don&apos;t use this to identify you by name.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To process, ship and support your orders, returns and appointments.</li>
        <li>To reply to your questions and bespoke or wholesale inquiries.</li>
        <li>To send news, trunk show invitations and offers if you&apos;ve subscribed. You can unsubscribe at any time from any email.</li>
        <li>To prevent fraud and meet legal obligations.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We share personal information with:</p>
      <ul>
        <li>
          <strong>Service providers</strong> who help us run our business and may use it only to provide
          their service to us: Shopify (store, checkout and customer accounts), FedEx (delivery), our website
          host, and our email providers.
        </li>
        <li>
          <strong>WhatsApp (Meta)</strong>, when you choose to message us on WhatsApp. Those messages are
          also handled under WhatsApp&apos;s own privacy policy.
        </li>
        <li>
          <strong>Advertising partners:</strong> Meta (Facebook and Instagram) receives the advertising data
          described above and uses it under its own privacy policy, including to show and measure ads.
        </li>
        <li>
          <strong>Analytics providers:</strong> Google (Google Analytics) and Microsoft (Clarity) receive the
          analytics data described above and use it under their own privacy policies.
        </li>
      </ul>
      <p>
        We don&apos;t sell your personal information for money. Under some US state laws, such as
        California&apos;s, sharing advertising data with Meta can count as &ldquo;selling&rdquo; or
        &ldquo;sharing&rdquo; personal information, and you can opt out of it below.
      </p>

      <h2 id="advertising">Advertising and your choices</h2>
      <p>
        You can turn off advertising sharing in this browser with the button below. We also treat a{" "}
        <a href="https://globalprivacycontrol.org" target="_blank" rel="noreferrer">Global Privacy Control</a>{" "}
        signal from your browser as an opt-out. Because the choice is stored in your browser, please repeat
        it on each device and browser you use. To opt out of purchase data sent from checkout as well,
        email us.
      </p>
      <AdOptOut />

      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete your personal information, or opt out of marketing, by
        emailing <a href={`mailto:${email}`}>{email}</a>. Depending on where you live (for example
        California), you may have additional rights, such as knowing what we collect and opting out of
        selling or sharing. We will respond within 45 days, and won&apos;t treat you differently for using
        your rights.
      </p>

      <h2>Children</h2>
      <p>
        Our site is not intended for children under 16, and we don&apos;t knowingly collect their personal
        information. If you believe a child has given us information, please contact us and we&apos;ll
        delete it.
      </p>

      <h2>Keeping it safe</h2>
      <p>
        We use reputable providers and secure (HTTPS) connections, and keep information only as long as
        we need it for the purposes above or as required by law.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we&apos;ll update the date at the top of this page. For significant
        changes, we&apos;ll also let customers know by email or with a notice on the site.
      </p>

      <h2>Contact</h2>
      <p>
        {legalName}, {address.join(", ")}. <a href={`mailto:${email}`}>{email}</a>
      </p>
    </InfoPage>
  );
}
