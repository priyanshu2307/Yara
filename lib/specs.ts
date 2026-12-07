import type { Product } from "./types";

export function getSpecs(specs: Product["specs"]) {
  const m = Object.fromEntries((specs ?? []).filter(Boolean).map((s) => [s!.key, s!.value]));
  const gold = [m.gold_karat, m.gold_color].filter(Boolean).join(" ");
  return {
    rows: [
      { label: "Stone", value: m.stone },
      { label: "Carat", value: m.carat && (/ct/i.test(m.carat) ? m.carat : `${m.carat} ct`) },
      { label: "Gold", value: gold || undefined },
      { label: "Gold wt", value: m.gold_weight && (/g/i.test(m.gold_weight) ? m.gold_weight : `${m.gold_weight} g`) },
      { label: "Size", value: m.size },
    ].filter((r): r is { label: string; value: string } => Boolean(r.value)),
    instagramUrl: m.instagram_url as string | undefined,
  };
}

