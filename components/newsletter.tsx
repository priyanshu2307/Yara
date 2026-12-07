"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/lib/newsletter-actions";

export function Newsletter({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [state, action, pending] = useActionState<SubscribeState, FormData>(subscribe, { status: "idle" });
  const dark = tone === "dark";

  if (state.status === "success") {
    return <p className={`text-sm ${dark ? "text-background" : "text-foreground"}`}>{state.message}</p>;
  }

  return (
    <form action={action} className="w-full">
      <div className={`flex border-b ${dark ? "border-background/40" : "border-foreground"}`}>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your email"
          aria-label="Email address"
          className={`w-full bg-transparent py-3 text-sm outline-none ${dark ? "placeholder:text-background/50" : "placeholder:text-muted"}`}
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 pl-4 text-xs uppercase tracking-[0.2em] hover:opacity-70 disabled:opacity-50"
        >
          {pending ? "…" : "Subscribe"}
        </button>
      </div>
      {state.status === "error" && <p className="mt-2 text-xs text-red-400">{state.message}</p>}
    </form>
  );
}
