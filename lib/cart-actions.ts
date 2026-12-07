"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { shopifyFetch } from "./shopify";
import {
  ADD_TO_CART_MUTATION,
  CREATE_CART_MUTATION,
  GET_CART_QUERY,
  REMOVE_FROM_CART_MUTATION,
  UPDATE_CART_MUTATION,
} from "./queries";
import type { Cart } from "./types";

const COOKIE = "cartId";

/** What a cart action tells the UI: ok, or a message to show the shopper. */
export type CartActionResult = { ok: true } | { ok: false; message: string };

type Problem = { message: string; target?: string };
type MutationPayload = { cart: Cart | null; userErrors: Problem[]; warnings?: Problem[] };

const GENERIC_ERROR = "Something went wrong updating your bag. Please try again.";

async function getCartId() {
  return (await cookies()).get(COOKIE)?.value;
}

async function setCartId(id: string) {
  (await cookies()).set(COOKIE, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

/** Lines Shopify keeps at quantity 0 once their piece sells out. */
function withoutEmptyLines(cart: Cart): Cart {
  return { ...cart, lines: { nodes: cart.lines.nodes.filter((l) => l.quantity > 0) } };
}

/**
 * Shopify reports most cart problems (sold out, not enough stock) as `warnings`,
 * not `userErrors`, and still answers 200, so check both. Warnings about other
 * lines in the bag (a target that `ignore` rejects) are left out.
 */
function problemOf(
  payload: MutationPayload | undefined,
  ignore: (target: string) => boolean = () => false
): string | null {
  if (!payload) return GENERIC_ERROR;
  const warnings = (payload.warnings ?? []).filter((w) => !w.target || !ignore(w.target));
  const problems = [...(payload.userErrors ?? []), ...warnings];
  return problems.length ? problems.map((p) => p.message).join(" ") : null;
}

/** Warning targets look like `gid://shopify/CartLine/<id>?cart=<key>`. */
const sameLine = (target: string, lineId: string) => target.split("?")[0] === lineId.split("?")[0];

export async function getCart(): Promise<Cart | null> {
  const cartId = await getCartId();
  if (!cartId) return null;
  try {
    const data = await shopifyFetch<{ cart: Cart | null }>(GET_CART_QUERY, { cartId });
    return data.cart ? withoutEmptyLines(data.cart) : null;
  } catch (e) {
    // A bad or stale cookie shouldn't break every page: treat it as no cart.
    console.error("getCart failed", e);
    return null;
  }
}

export async function addToCart(variantId: string, quantity = 1): Promise<CartActionResult> {
  const lines = [{ merchandiseId: variantId, quantity }];
  try {
    const cartId = await getCartId();
    const existing = cartId ? await getCart() : null;

    let payload: MutationPayload | undefined;
    if (existing) {
      const inBag = existing.lines.nodes.find((l) => l.merchandise.id === variantId);
      const stock = inBag?.merchandise.quantityAvailable;
      if (inBag && stock != null && inBag.quantity + quantity > stock) {
        return {
          ok: false,
          message:
            stock === 1
              ? "This piece is already in your bag. It's one of a kind."
              : `This piece is already in your bag. We only have ${stock}.`,
        };
      }
      const before = existing.lines.nodes.find((l) => l.merchandise.id === variantId)?.quantity ?? 0;
      const data = await shopifyFetch<{ cartLinesAdd: MutationPayload }>(ADD_TO_CART_MUTATION, {
        cartId: existing.id,
        lines,
      });
      payload = data.cartLinesAdd;
      // Shopify may warn about other lines in the bag (e.g. one that sold out since),
      // so judge success by whether this piece's quantity actually went up.
      const after =
        payload.cart?.lines.nodes.find((l) => l.merchandise.id === variantId)?.quantity ?? 0;
      if (after > before) {
        refresh();
        return { ok: true };
      }
    } else {
      // No cart yet, or the old one expired/was checked out: start fresh.
      const data = await shopifyFetch<{ cartCreate: MutationPayload }>(CREATE_CART_MUTATION, {
        lines,
      });
      payload = data.cartCreate;
      if (payload.cart) await setCartId(payload.cart.id);
      const added = payload.cart?.lines.nodes.some(
        (l) => l.merchandise.id === variantId && l.quantity > 0
      );
      if (added) {
        refresh();
        return { ok: true };
      }
    }
    refresh();
    // Includes 0-quantity lines, so warnings about sold-out pieces already in the bag are skipped.
    const otherLineIds = (payload?.cart?.lines.nodes ?? [])
      .filter((l) => l.merchandise.id !== variantId)
      .map((l) => l.id);
    return {
      ok: false,
      message:
        problemOf(payload, (t) => otherLineIds.some((id) => sameLine(t, id))) ??
        "Sorry, this piece is no longer available.",
    };
  } catch (e) {
    console.error("addToCart failed", e);
    return { ok: false, message: GENERIC_ERROR };
  }
}

export async function updateCartLine(lineId: string, quantity: number): Promise<CartActionResult> {
  try {
    const cartId = await getCartId();
    if (!cartId) return { ok: false, message: GENERIC_ERROR };
    let payload: MutationPayload;
    if (quantity <= 0) {
      const data = await shopifyFetch<{ cartLinesRemove: MutationPayload }>(
        REMOVE_FROM_CART_MUTATION,
        { cartId, lineIds: [lineId] }
      );
      payload = data.cartLinesRemove;
      refresh();
      // Removing always counts as done; ignore warnings about other lines.
      return payload.userErrors.length ? { ok: false, message: problemOf(payload)! } : { ok: true };
    }
    const data = await shopifyFetch<{ cartLinesUpdate: MutationPayload }>(UPDATE_CART_MUTATION, {
      cartId,
      lines: [{ id: lineId, quantity }],
    });
    payload = data.cartLinesUpdate;
    refresh();
    const line = payload.cart?.lines.nodes.find((l) => l.id === lineId);
    if (line && line.quantity === quantity) return { ok: true };
    const stock = line?.merchandise.quantityAvailable;
    if (line && line.quantity > 0 && stock != null && quantity > stock) {
      return { ok: false, message: `Sorry, we only have ${stock} of this piece.` };
    }
    return {
      ok: false,
      message:
        problemOf(payload, (t) => !sameLine(t, lineId)) ??
        "Sorry, we don't have that many in stock.",
    };
  } catch (e) {
    console.error("updateCartLine failed", e);
    return { ok: false, message: GENERIC_ERROR };
  }
}
