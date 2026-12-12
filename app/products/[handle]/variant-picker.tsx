"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { openCartDrawer } from "@/components/cart-drawer";
import { addToCart } from "@/lib/cart-actions";
import { trackPixel } from "@/lib/pixel";
import type { ProductVariant } from "@/lib/types";

type Option = { name: string; values: string[] };

type Certification = { title: string; body: string };

export function VariantPicker({
  productTitle,
  options,
  variants,
  certification,
}: {
  productTitle: string;
  options: Option[];
  variants: ProductVariant[];
  certification?: Certification;
}) {
  const initial = variants.find((v) => v.availableForSale) ?? variants[0];
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(initial?.selectedOptions.map((o) => [o.name, o.value]) ?? [])
  );
  const [isPending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const variant = variants.find((v) =>
    v.selectedOptions.every((o) => selected[o.name] === o.value)
  );
  // Shopify gives single-variant products one "Title" option with "Default Title": don't show it.
  const visibleOptions = options.filter(
    (o) => !(o.values.length === 1 && o.values[0] === "Default Title")
  );

  function add() {
    if (!variant) return;
    setError(null);
    startTransition(async () => {
      try {
        const result = await addToCart(variant.id);
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setAdded(true);
        trackPixel("AddToCart", { id: variant.id, name: productTitle, price: variant.price });
        openCartDrawer();
        setTimeout(() => setAdded(false), 2000);
      } catch {
        setError("Something went wrong adding this piece. Please try again.");
      }
    });
  }

  const disabled = !variant || !variant.availableForSale || isPending;

  return (
    <div className="flex flex-col gap-6">
      {visibleOptions.map((option) => (
        <fieldset key={option.name}>
          <legend className="mb-2 text-sm font-medium">{option.name}</legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const active = selected[option.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected((s) => ({ ...s, [option.name]: value }))}
                  className={`min-w-12 border px-4 py-2 text-sm transition ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-line hover:border-foreground"
                  }`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {certification && (
        <div className="space-y-2 border border-line bg-surface p-4 text-sm">
          <p className="flex gap-2">
            <span aria-hidden className="text-gold">✦</span>
            <span>
              <span className="font-semibold">{certification.title} on request. </span>
              <span className="text-muted">{certification.body}</span>
            </span>
          </p>
          <p className="flex gap-2">
            <span aria-hidden className="text-gold">✦</span>
            <span>
              <span className="font-semibold">Complimentary overnight FedEx insured delivery. </span>
              <span className="text-muted">Ships in 3–5 business days.</span>
            </span>
          </p>
          <p className="flex gap-2">
            <span aria-hidden className="text-gold">✦</span>
            <span>
              <span className="font-semibold">Sizing available. </span>
              <span className="text-muted">
                Rings, bracelets and necklaces can be sized. Metal, gold purity, weight and stones are as
                described and aren&apos;t customized on ready pieces.{" "}
              </span>
              <Link href="/size-guide" className="underline underline-offset-4">
                Size guide
              </Link>
            </span>
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={add}
        disabled={disabled}
        className="bg-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] text-background transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
      >
        {!variant
          ? "Unavailable"
          : !variant.availableForSale
            ? "Sold out"
            : isPending
              ? "Adding…"
              : added
                ? "Added to cart ✓"
                : "Add to cart"}
      </button>
      {error && (
        <p role="alert" className="-mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
