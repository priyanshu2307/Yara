"use client";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type Money = { amount: string; currencyCode: string };

/** Sends a standard Meta Pixel event. Does nothing if the pixel isn't set up (no NEXT_PUBLIC_META_PIXEL_ID). */
export function trackPixel(
  event: "ViewContent" | "AddToCart",
  item: { id: string; name: string; price: Money },
) {
  window.fbq?.("track", event, {
    content_ids: [item.id],
    content_name: item.name,
    content_type: "product",
    value: Number(item.price.amount),
    currency: item.price.currencyCode,
  });
}
