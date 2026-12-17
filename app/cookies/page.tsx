import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Cookies Policy" };

// Keep this list in sync with what the site actually stores.
const items = [
  { name: "cartId (cookie)", purpose: "Remembers your shopping bag between visits.", type: "Essential", lasts: "14 days" },
  { name: "yara:wishlist (browser storage)", purpose: "Keeps the pieces you've saved to your wishlist on this device.", type: "Functional", lasts: "Until you clear it" },
  { name: "yara:welcome-dismissed (browser storage)", purpose: "Stops the newsletter pop-up from showing again once closed.", type: "Functional", lasts: "Until you clear it" },
  { name: "_fbp (Meta Pixel cookie)", purpose: "Set by Meta (Facebook/Instagram) to measure visits, product views and add-to-bag actions, and to show and measure our ads.", type: "Marketing", lasts: "90 days" },
  { name: "_ga, _ga_* (Google Analytics)", purpose: "Set by Google to count visits and see how visitors use the site.", type: "Analytics", lasts: "Up to 2 years" },
  { name: "_clck, _clsk (Microsoft Clarity)", purpose: "Set by Microsoft to group page views into a visit for anonymous session replays and heatmaps.", type: "Analytics", lasts: "Up to 1 year" },
  { name: "Shopify checkout cookies", purpose: "Set by Shopify on its secure checkout pages to process your order.", type: "Essential", lasts: "Set by Shopify" },
];

export default function CookiesPage() {
  const { updated } = site.policy;
  const { email } = site.contact;
  return (
    <InfoPage eyebrow="Legal" title="Cookies Policy" updated={updated}>
      <p>
        Cookies and similar browser storage are small pieces of data saved on your device. We use what
        the site needs to work, plus the Meta Pixel, which helps us measure and improve our ads on
        Facebook and Instagram, and Google Analytics and Microsoft Clarity, which show us how the site is used.
      </p>

      <h2>What we use</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
              <th className="py-3 pr-4 font-normal">Name</th>
              <th className="py-3 pr-4 font-normal">Purpose</th>
              <th className="py-3 pr-4 font-normal">Type</th>
              <th className="py-3 font-normal">Lasts</th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.name} className="border-b border-line align-top">
                <td className="py-3 pr-4 font-semibold">{c.name}</td>
                <td className="py-3 pr-4">{c.purpose}</td>
                <td className="py-3 pr-4">{c.type}</td>
                <td className="py-3">{c.lasts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Managing cookies</h2>
      <p>
        You can clear or block cookies and site data in your browser settings. If you block essential
        cookies, your bag and checkout may not work.
      </p>
      <p>
        You can turn the Meta Pixel, Google Analytics and Clarity off in this browser on our{" "}
        <Link href="/privacy#advertising">Privacy Policy</Link> page, and it stays off automatically if your
        browser sends a Global Privacy Control signal. To limit how Meta uses this data for ads, visit your{" "}
        <a href="https://accountscenter.facebook.com/ad_preferences" target="_blank" rel="noreferrer">
          Meta ad preferences
        </a>
        . Blocking third-party cookies or using a tracker blocker also stops the Meta Pixel. This does not
        affect your bag or checkout.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${email}`}>{email}</a>
      </p>
    </InfoPage>
  );
}
