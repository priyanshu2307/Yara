import { InquiryForm } from "@/components/inquiry-form";
import { ServicePage } from "@/components/service-page";
import { site } from "@/lib/site";

export const metadata = { title: "Book an appointment" };

const kinds = [
  { title: "In person", body: "Visit us privately in New York to see and try on pieces." },
  { title: "Virtual", body: "A one-to-one video viewing from wherever you are." },
  { title: "Bridal & bespoke", body: "Engagement rings and custom designs, starting with the stone." },
];

export default function AppointmentsPage() {
  return (
    <ServicePage
      eyebrow="Appointments"
      title={
        <>
          See it <em className="font-normal">in person</em>
        </>
      }
      intro={<p>Private appointments in New York or by video. Unhurried, personal, and with no obligation.</p>}
      image={{ src: "/images/yara-site/model-pearl-pendant.webp", alt: "Model wearing a pearl and gemstone pendant with diamond earrings" }}
    >
      <div className="grid gap-8 sm:grid-cols-3">
        {kinds.map((k) => (
          <div key={k.title} className="border-t border-foreground pt-5">
            <h2 className="font-display text-2xl">{k.title}</h2>
            <p className="mt-2 text-sm text-muted">{k.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="font-display text-3xl">Request a time</h2>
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
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "type", label: "Appointment", required: true, options: kinds.map((k) => k.title) },
                { name: "date", label: "Preferred date", type: "date" },
                { name: "time", label: "Preferred time", options: ["Morning", "Afternoon", "Evening"] },
                { name: "notes", label: "What are you looking for?", textarea: true },
              ]}
            />
          </div>
        )}
        <div className="mt-10 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-2">
          <p className="whitespace-pre-line">
            <span className="text-xs uppercase tracking-[0.15em] text-muted">Showroom</span>
            {"\n"}
            {site.contact.address.join("\n")}
            {"\nBy appointment only"}
          </p>
          <p className="whitespace-pre-line">
            <span className="text-xs uppercase tracking-[0.15em] text-muted">Opening hours</span>
            {"\n"}
            {site.contact.hours.map(([d, h]) => `${d}: ${h}`).join("\n")}
          </p>
        </div>
      </div>
    </ServicePage>
  );
}
