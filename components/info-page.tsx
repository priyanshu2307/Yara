import type { ReactNode } from "react";
import { Ornament } from "./ornament";

/** Shared layout for customer care and legal pages. Style plain HTML children as readable prose. */
export function InfoPage({
  eyebrow,
  title,
  intro,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-8 pt-16 sm:px-6 lg:px-10">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h1 className="mt-5 font-display text-5xl leading-tight">{title}</h1>
        <Ornament className="mt-5" />
        {intro && <div className="mx-auto mt-6 max-w-2xl text-muted">{intro}</div>}
        {updated && <p className="mt-4 text-xs uppercase tracking-[0.15em] text-muted">Last updated {updated}</p>}
      </header>
      <div
        className="mt-14 text-[1.0625rem] leading-relaxed text-foreground/85 [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-foreground [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:text-foreground [&_li]:mb-1.5 [&_p]:mb-4 [&_strong]:text-foreground [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6"
      >
        {children}
      </div>
    </div>
  );
}
