import { InfoPage } from "@/components/info-page";
import { site } from "@/lib/site";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  const { updated } = site.policy;
  const { email, phone } = site.contact;
  return (
    <InfoPage eyebrow="Legal" title="Accessibility Statement" updated={updated}>
      <p>
        Yara New York wants everyone to be able to discover and shop our jewelry. We are working toward
        the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, as our standard.
      </p>

      <h2>What we work to provide</h2>
      <ul>
        <li>Descriptive text for images and videos, and labels on buttons and form fields.</li>
        <li>Keyboard navigation for menus, the shopping bag and pop-ups.</li>
        <li>Readable color contrast and text that can be enlarged.</li>
        <li>Animations and autoplaying video pause for visitors who turn on &ldquo;reduce motion&rdquo; in their device settings.</li>
      </ul>

      <h2>Ongoing work</h2>
      <p>
        Accessibility is an ongoing effort. We review the site regularly and fix issues as we find them.
        Some content from third parties, such as Shopify&apos;s checkout, is outside our direct control.
      </p>

      <h2>Need help or found a problem?</h2>
      <p>
        If anything on our site is hard to use, please tell us and we&apos;ll help you place your order or
        find the information you need. Email <a href={`mailto:${email}`}>{email}</a>
        {phone && (
          <>
            {" "}or call <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
          </>
        )}
        .
      </p>
    </InfoPage>
  );
}
