import type { ReactNode } from "react";
import { InquiryForm } from "@/components/inquiry-form";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { ServicePage } from "@/components/service-page";
import { site } from "@/lib/site";

export const metadata = { title: "Book an appointment" };

const kinds = [
  { title: "In person", body: "Visit us privately in New York to see and try on pieces." },
  { title: "Virtual", body: "A one-to-one video viewing from wherever you are." },
  { title: "Bridal & bespoke", body: "Engagement rings and custom designs, starting with the stone." },
];

/**
 * Book an appointment + contact details in one page (/contact redirects here, see next.config.ts).
 * Contact details are laid out like yaranewyork.com/contact.
 */
export default function AppointmentsPage() {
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
      title="Book an appointment"
      intro={
        <p>
          Private appointments in New York or by video. Unhurried, personal, and with no obligation. Connect with us
          using the details below.
        </p>
      }
      image={site.contactImage}
      extra={
        <ul className="grid gap-x-10 gap-y-8 border-t border-line pt-10 sm:grid-cols-2">
          {details.map((d) => (
            <li key={d.label} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-background [&_svg]:h-5 [&_svg]:w-5">
                {d.icon}
              </span>
              <div>
                <h2 className="font-display text-2xl leading-tight">{d.label}</h2>
                <p className="mt-1.5 whitespace-pre-line text-base leading-relaxed text-muted">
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
      }
    >
      {/* Kinds of appointment */}
      <div className="grid gap-8 sm:grid-cols-3">
        {kinds.map((k) => (
          <div key={k.title} className="border-t border-foreground pt-5">
            <h2 className="font-display text-2xl">{k.title}</h2>
            <p className="mt-2 text-sm text-muted">{k.body}</p>
          </div>
        ))}
      </div>

      <div id="enquire" className="mt-20 border-t border-line pt-14">
        <h2 className="font-display text-3xl">Request a time</h2>
        <p className="mt-2 text-muted">Fill in the form below and our team will get in touch with you soon.</p>
        {site.bookingUrl ? (
          <>
            <iframe
              src={site.bookingUrl}
              title="Book an appointment with Yara New York"
              loading="lazy"
              className="mt-6 h-[720px] w-full border border-line bg-white"
            />
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
            >
              Open booking page
            </a>
          </>
        ) : (
          <div className="mt-8">
            <InquiryForm
              subject="Appointment request"
              submitLabel="Request appointment"
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "phone", label: "Phone number", type: "tel", required: true },
                { name: "email", label: "Email address", type: "email", required: true },
                { name: "type", label: "Appointment", required: true, options: kinds.map((k) => k.title) },
                { name: "date", label: "Preferred date", type: "date" },
                { name: "time", label: "Preferred time", options: ["Morning", "Afternoon", "Evening"] },
                { name: "notes", label: "Message", textarea: true },
              ]}
            />
          </div>
        )}
      </div>
    </ServicePage>
  );
}
