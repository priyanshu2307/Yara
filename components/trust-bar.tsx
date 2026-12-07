import Image from "next/image";
import { site } from "@/lib/site";

export function TrustBar({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      className={
        compact
          ? "grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3"
          : "mx-auto grid max-w-[1760px] grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-10 lg:grid-cols-5"
      }
    >
      {site.trust.map((t) => (
        <li key={t.title} className="flex items-center gap-3">
          <Image src={t.icon} alt="" width={compact ? 28 : 36} height={compact ? 28 : 36} />
          <span className="text-[11px] uppercase leading-snug tracking-[0.15em]">{t.title}</span>
        </li>
      ))}
    </ul>
  );
}
