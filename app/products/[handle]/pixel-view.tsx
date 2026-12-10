"use client";

import { useEffect } from "react";
import { trackPixel } from "@/lib/pixel";

type Money = { amount: string; currencyCode: string };

/** Tells the Meta Pixel a product was viewed (once per product page). Renders nothing. */
export function PixelViewContent({ id, name, price }: { id: string; name: string; price: Money }) {
  useEffect(() => {
    // The pixel script loads after the page; give it a moment if it isn't ready yet.
    const send = () => trackPixel("ViewContent", { id, name, price });
    if (window.fbq) send();
    else {
      const t = setTimeout(send, 2500);
      return () => clearTimeout(t);
    }
  }, [id, name, price]);
  return null;
}
