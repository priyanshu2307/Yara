import type { ReactNode } from "react";
import { InquiryForm } from "@/components/inquiry-form";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { ServicePage } from "@/components/service-page";
import { site } from "@/lib/site";

export const metadata = { title: "Contact Us" };

/** Laid out like yaranewyork.com/contact: four details with icons, then the "Enquire now" form. */
export default function ContactPage() {
  const { email, phone, hours, address } = site.contact;
  const details = [
    { icon: <PinIcon />, label: "Address", value: [...address, "By appointment only"].join("\n") },
    { icon: <ClockIcon />, label: "Opening hours", value: hours.map(([d, h]) => `${d}: ${h}`).join("\n") },
    email && { icon: <MailIcon />, label: "Email", value: email, href: `mailto:${email}` },
    phone && { icon: <PhoneIcon />, label: "Phone", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
  ].filter(Boolean) as { icon: ReactNode; label: string; value: string; href?: string }[];

  return (
    <ServicePage
      eyebrow="Yara New York"
      title="Contact Us"
      intro={<p>Connect with us using the details below.</p>}
      image={site.contactImage}
    >
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {details.map((d) => (
          <li key={d.label} className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
              {d.icon}
            </span>
            <div>
              <h2 className="font-display text-xl">{d.label}</h2>
              <p className="mt-1 whitespace-pre-line text-muted">
                {d.href ? (
                  <a href={d.href} className="hover:text-accent">
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-3xl">Enquire now</h2>
        <p className="mt-2 text-muted">Fill in the form below and our team will get in touch with you soon.</p>
        <div className="mt-8">
          <InquiryForm
            subject="Website inquiry"
            submitLabel="Submit"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "phone", label: "Phone number", type: "tel", required: true },
              { name: "email", label: "Email address", type: "email", required: true },
              { name: "message", label: "Message", textarea: true },
            ]}
          />
        </div>
      </div>
    </ServicePage>
  );
}
