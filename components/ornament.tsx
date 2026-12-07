/** Thin champagne rule with a small diamond in the middle, used under section titles. */
export function Ornament({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const line = tone === "light" ? "bg-champagne/60" : "bg-gold/70";
  return (
    <div aria-hidden className={`flex items-center justify-center gap-3 ${className}`}>
      <span className={`h-px w-12 ${line}`} />
      <svg width="10" height="10" viewBox="0 0 10 10" className={tone === "light" ? "text-champagne" : "text-gold"}>
        <path d="M5 0l5 5-5 5-5-5z" fill="currentColor" />
      </svg>
      <span className={`h-px w-12 ${line}`} />
    </div>
  );
}
