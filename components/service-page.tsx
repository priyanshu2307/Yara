import { SplitSection } from "./split-section";
import type { ReactNode } from "react";

/** Shared layout for Appointments / Bespoke / Contact: image + intro, then content. */
export function ServicePage({
  eyebrow,
  title,
  intro,
  image,
  extra,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image: { src: string; alt: string };
  /** Optional content under the intro (fills the top section). */
  extra?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-surface">
        <SplitSection image={image} preload className="py-12 md:py-16">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
          <h1 className="mt-5 font-display text-5xl leading-tight lg:text-6xl">{title}</h1>
          <div className="mt-6 max-w-lg text-lg text-muted">{intro}</div>
          {extra && <div className="mt-10">{extra}</div>}
        </SplitSection>
      </section>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-10">{children}</div>
    </>
  );
}
