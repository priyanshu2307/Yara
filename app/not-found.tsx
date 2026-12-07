import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1760px] px-4 py-24 text-center sm:px-6 lg:px-10">
      <h1 className="font-display text-4xl">Not found</h1>
      <p className="mt-4 text-muted">That page doesn’t exist.</p>
      <Link href="/shop" className="mt-8 inline-block underline underline-offset-4">
        Back to shop
      </Link>
    </div>
  );
}
