import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Cookies Policy" };

// Keep this list in sync with what the site actually stores.
const items = [
  { name: "cartId (cookie)", purpose: "Remembers your shopping bag between visits.", type: "Essential", lasts: "14 days" },
  { name: "yara:wishlist (browser storage)", purpose: "Keeps the pieces you've saved to your wishlist on this device.", type: "Functional", lasts: "Until you clear it" },
  { name: "yara:welcome-dismissed (browser storage)", purpose: "Stops the newsletter pop-up from showing again once closed.", type: "Functional", lasts: "Until you clear it" },
  { name: "Shopify checkout cookies", purpose: "Set by Shopify on its secure checkout pages to process your order.", type: "Essential", lasts: "Set by Shopify" },
];

export default function CookiesPage() {
  const { updated } = site.policy;
  const { email } = site.contact;
  return (
    <InfoPage eyebrow="Legal" title="Cookies Policy" updated={updated}>
      <p>
        Cookies and similar browser storage are small pieces of data saved on your device. We use only
        what the site needs to work: we do not use advertising or tracking cookies.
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
        If we add analytics or marketing tools in future, we&apos;ll update this page and ask for your
        consent where required.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${email}`}>{email}</a>
      </p>
    </InfoPage>
  );
}
