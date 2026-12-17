"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { QuantityControl } from "@/app/cart/quantity-control";
import { formatMoney } from "@/lib/shopify";
import { site } from "@/lib/site";
import type { Cart } from "@/lib/types";
import { BagIcon, CloseIcon } from "./icons";

const OPEN_EVENT = "yara:cart-open";

/** Call after adding to cart to slide the bag open. */
export function openCartDrawer() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CartDrawer({ cart }: { cart: Cart | null }) {
  const [open, setOpen] = useState(false);
  const count = cart?.totalQuantity ?? 0;
  const lines = cart?.lines.nodes ?? [];

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open bag (${count} items)`}
        className="relative transition hover:text-champagne"
      >
        <BagIcon />
        {count > 0 && (
          <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-champagne px-1 text-[10px] leading-none text-foreground">
            {count}
          </span>
        )}
      </button>

      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        role="dialog"
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col whitespace-normal bg-background text-foreground normal-case tracking-normal shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-6">
          <span className="text-xs uppercase tracking-[0.2em]">Your bag ({count})</span>
          <button type="button" aria-label="Close bag" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        <p className="bg-surface px-6 py-3 text-center text-xs text-muted">
          Complimentary overnight FedEx insured delivery in the US; free worldwide over {site.policy.freeWorldwideOver}. Ships in {site.policy.processing}; GIA or GAL certification on request.
        </p>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="text-muted">Your bag is empty.</p>
            <Link
              href="/shop"
              className="bg-foreground px-7 py-3 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-5">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-surface">
                    {line.merchandise.image && (
                      <Image
                        src={line.merchandise.image.url}
                        alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/products/${line.merchandise.product.handle}`} className="text-sm font-medium hover:underline">
                          {line.merchandise.product.title}
                        </Link>
                        {line.merchandise.title !== "Default Title" && (
                          <p className="text-xs text-muted">{line.merchandise.title}</p>
                        )}
                      </div>
                      <p className="shrink-0 text-sm">{formatMoney(line.cost.totalAmount)}</p>
                    </div>
                    <QuantityControl lineId={line.id} quantity={line.quantity} maxQuantity={line.merchandise.quantityAvailable} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-6 py-5">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{cart && formatMoney(cart.cost.subtotalAmount)}</span>
              </div>
              <p className="mt-1 text-xs text-muted">Taxes calculated at checkout.</p>
              <a
                href={cart?.checkoutUrl}
                className="mt-4 block bg-foreground px-6 py-3.5 text-center text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
              >
                Checkout
              </a>
              <Link href="/cart" className="mt-3 block text-center text-xs uppercase tracking-[0.2em] text-muted hover:text-foreground">
                View bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
