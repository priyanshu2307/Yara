import Image from "next/image";
import type { ReactNode } from "react";

/** Shared layout for Appointments / Bespoke / Contact: image + intro, then content. */
export function ServicePage({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image: { src: string; alt: string };
  children: ReactNode;
}) {
  return (
    <>
      <section className="grid bg-surface md:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-14 sm:px-10 lg:px-20">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
          <h1 className="mt-5 font-display text-5xl leading-tight">{title}</h1>
          <div className="mt-5 max-w-md text-muted">{intro}</div>
        </div>
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[460px]">
          <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-10">{children}</div>
    </>
  );
}
