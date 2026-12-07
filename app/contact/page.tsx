import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { ServicePage } from "@/components/service-page";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const { email, phone, whatsapp, hours, address } = site.contact;
  const rows = [
    { label: "Showroom", value: [...address, "By appointment only"].join("\n") },
    { label: "Opening hours", value: hours.map(([d, h]) => `${d}: ${h}`).join("\n") },
    email && { label: "Email", value: email, href: `mailto:${email}` },
    phone && { label: "Phone", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    whatsapp && { label: "WhatsApp", value: "Message us", href: `https://wa.me/${whatsapp}` },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <ServicePage
      eyebrow="Client care"
      title="We're here to help"
      intro={
        <p>
          Sizing, gifting, care, orders, or anything else. Prefer to talk in person?{" "}
          <Link href="/appointments" className="text-foreground underline underline-offset-4">
            Book an appointment
          </Link>
          .
        </p>
      }
      image={site.contactImage}
    >
      <dl className="grid gap-6 sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.label} className="border-t border-line pt-4">
            <dt className="text-xs uppercase tracking-[0.15em] text-muted">{r.label}</dt>
            <dd className="mt-1 whitespace-pre-line">
              {r.href ? (
                <a href={r.href} className="hover:text-accent" target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {r.value}
                </a>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16">
        <h2 className="font-display text-3xl">Send a message</h2>
        <div className="mt-8">
          <InquiryForm
            subject="Website inquiry"
            submitLabel="Send message"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true },
              { name: "order", label: "Order number (optional)" },
              { name: "topic", label: "Topic", options: ["Product question", "Order & shipping", "Returns & exchanges", "Sizing", "Care & repair", "Other"] },
              { name: "message", label: "Message", textarea: true, required: true },
            ]}
          />
        </div>
      </div>
    </ServicePage>
  );
}
