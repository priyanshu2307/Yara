"use client";

import { useState, useTransition } from "react";
import { updateCartLine } from "@/lib/cart-actions";

export function QuantityControl({
  lineId,
  quantity,
  maxQuantity,
}: {
  lineId: string;
  quantity: number;
  /** Units in stock; null when unknown. */
  maxQuantity?: number | null;
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const atMax = maxQuantity != null && quantity >= maxQuantity;

  const set = (q: number) => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await updateCartLine(lineId, q);
        if (!result.ok) setError(result.message);
      } catch {
        setError("Something went wrong updating your bag. Please try again.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-1">
      <div className={`flex items-center gap-4 text-sm ${isPending ? "opacity-50" : ""}`}>
        <div className="flex items-center rounded-full border border-line">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={isPending}
            onClick={() => set(quantity - 1)}
            className="px-3 py-1"
          >
            −
          </button>
          <span className="w-6 text-center">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            title={atMax ? "No more in stock" : undefined}
            disabled={isPending || atMax}
            onClick={() => set(quantity + 1)}
            className="px-3 py-1 disabled:cursor-not-allowed disabled:opacity-30"
          >
            +
          </button>
        </div>
        <button
          type="button"
          disabled={isPending}
          onClick={() => set(0)}
          className="text-muted underline-offset-4 hover:underline"
        >
          Remove
        </button>
      </div>
      {atMax && maxQuantity === 1 && <p className="text-xs text-muted">One of a kind</p>}
      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
