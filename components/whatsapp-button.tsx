import { site } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);
const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

/**
 * Floating contact bar on the right edge of every page: WhatsApp, Instagram, email.
 * Desktop: vertically centred on the right. Mobile: stacked bottom-right.
 */
export function WhatsAppButton() {
  const { whatsapp, email } = site.contact;
  const items = [
    whatsapp && {
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hi Yara, I have a question about…")}`,
      label: "Chat with us on WhatsApp",
      className: "bg-[#25D366] text-white",
      icon: <WhatsAppIcon width={24} height={24} />,
    },
    {
      href: site.instagram.url,
      label: "Follow Yara on Instagram",
      className: "bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)] text-white",
      icon: <InstagramIcon />,
    },
    email && {
      href: `mailto:${email}`,
      label: `Email ${email}`,
      className: "bg-foreground text-background",
      icon: <MailIcon />,
    },
  ].filter(Boolean) as { href: string; label: string; className: string; icon: React.ReactNode }[];

  return (
    <nav
      aria-label="Contact Yara"
      className="fixed bottom-4 right-3 z-30 flex flex-col gap-2 md:bottom-auto md:right-0 md:top-1/2 md:-translate-y-1/2 md:gap-0 md:overflow-hidden md:rounded-l-lg md:shadow-lg"
    >
      {items.map((it) => (
        <a
          key={it.href}
          href={it.href}
          target={it.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={it.label}
          title={it.label}
          className={`grid h-10 w-10 place-items-center rounded-full shadow-lg transition hover:brightness-110 md:h-12 md:w-12 md:rounded-none md:shadow-none ${it.className}`}
        >
          {it.icon}
        </a>
      ))}
    </nav>
  );
}
