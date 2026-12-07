import Link from "next/link";
import { Suspense } from "react";
import { approvePartner, getApplicant } from "@/lib/wholesale-actions";
import { PARTNER_TAG } from "@/lib/wholesale";

export const metadata = { title: "Approve partner", robots: { index: false, follow: false } };

/** Private page opened from the "Approve partner" button in an application email. */
async function Approve({ searchParams }: { searchParams: PageProps<"/wholesale/approve">["searchParams"] }) {
  const { c, s, done } = await searchParams;
  const id = typeof c === "string" ? c : "";
  const sig = typeof s === "string" ? s : "";
  const customer = await getApplicant(id, sig).catch(() => null);

  if (!customer) {
    return (
      <>
        <h1 className="font-display text-4xl">Link not valid</h1>
        <p className="mt-4 text-muted">
          This approval link is invalid or has expired. You can approve partners in Shopify admin by adding the tag{" "}
          <b>{PARTNER_TAG}</b> to the customer.
        </p>
      </>
    );
  }

  const approved = customer.tags.includes(PARTNER_TAG);
  return (
    <>
      <p className="text-xs uppercase tracking-[0.3em] text-accent">Wholesale application</p>
      <h1 className="mt-4 font-display text-4xl">{customer.displayName}</h1>
      <p className="mt-1 text-muted">{customer.email}</p>
      {customer.note && (
        <pre className="mt-8 whitespace-pre-wrap border border-line bg-surface p-5 font-sans text-sm leading-relaxed">{customer.note}</pre>
      )}

      {approved ? (
        <div role="status" className="mt-8 border border-accent p-5">
          <p className="font-medium text-accent">✓ Approved as a partner</p>
          <p className="mt-1 text-sm text-muted">
            {done === "1"
              ? "We emailed them their sign-in link (a copy went to the sales inbox)."
              : done === "noemail"
                ? "Email is not set up yet, so please send them the sign-in link yourself."
                : "This partner is already approved."}
          </p>
        </div>
      ) : (
        <form action={approvePartner} className="mt-8 flex flex-wrap items-center gap-4">
          <input type="hidden" name="c" value={id} />
          <input type="hidden" name="s" value={sig} />
          <button className="bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent">
            Approve partner
          </button>
          <p className="text-sm text-muted">Tags them “{PARTNER_TAG}” in Shopify and emails their sign-in link.</p>
        </form>
      )}
    </>
  );
}

export default function ApprovePage({ searchParams }: PageProps<"/wholesale/approve">) {
  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-20 sm:px-6">
      <Suspense fallback={<div className="h-64 animate-pulse bg-surface" />}>
        <Approve searchParams={searchParams} />
      </Suspense>
      <p className="mt-12 text-sm">
        <Link href="/wholesale" className="underline underline-offset-4">
          Back to wholesale
        </Link>
      </p>
    </section>
  );
}
