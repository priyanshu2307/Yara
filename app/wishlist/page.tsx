import { WishlistItems } from "./wishlist-items";

export const metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-[1760px] px-4 py-12 sm:px-6 lg:px-10">
      <h1 className="font-display text-4xl">Your wishlist</h1>
      <p className="mt-2 text-sm text-muted">Saved on this device. Tap the heart on any piece to add or remove it.</p>
      <div className="mt-10">
        <WishlistItems />
      </div>
    </div>
  );
}
