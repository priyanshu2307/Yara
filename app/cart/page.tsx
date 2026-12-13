import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCart } from "@/lib/cart-actions";
import { formatMoney } from "@/lib/shopify";
import { site } from "@/lib/site";
import { QuantityControl } from "./quantity-control";

export const metadata = { title: "Bag" };

async function CartContents() {
  const cart = await getCart();

  if (!cart || cart.lines.nodes.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted">Your bag is empty.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block bg-foreground px-7 py-3 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
      <ul className="divide-y divide-line border-y border-line">
        {cart.lines.nodes.map((line) => (
          <li key={line.id} className="flex gap-4 py-6">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded bg-surface">
              {line.merchandise.image && (
                <Image
                  src={line.merchandise.image.url}
                  alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex justify-between gap-4">
                <div>
                  <Link
                    href={`/products/${line.merchandise.product.handle}`}
                    className="font-medium hover:underline"
                  >
                    {line.merchandise.product.title}
                  </Link>
                  {line.merchandise.title !== "Default Title" && (
                    <p className="text-sm text-muted">{line.merchandise.title}</p>
                  )}
                </div>
                <p className="text-sm">{formatMoney(line.cost.totalAmount)}</p>
              </div>
              <QuantityControl lineId={line.id} quantity={line.quantity} maxQuantity={line.merchandise.quantityAvailable} />
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-lg bg-surface p-6">
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>{formatMoney(cart.cost.subtotalAmount)}</span>
        </div>
        <p className="mt-2 text-xs text-muted">Complimentary overnight FedEx insured delivery in the US; free worldwide over {site.policy.freeWorldwideOver}. Ships in {site.policy.processing}. GIA or GAL certification on request. Taxes calculated at checkout.</p>
        <a
          href={cart.checkoutUrl}
          className="mt-6 block bg-foreground px-6 py-3.5 text-center text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
        >
          Checkout
        </a>
      </aside>
    </div>
  );
}

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1760px] px-4 py-12 sm:px-6 lg:px-10">
      <h1 className="mb-8 font-display text-4xl">Your bag</h1>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-lg bg-surface" />}>
        <CartContents />
      </Suspense>
    </div>
  );
}
