"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { subscribe, type SubscribeState } from "@/lib/newsletter-actions";
import { CloseIcon } from "./icons";

const KEY = "yara:welcome-dismissed";
const DELAY = 1200;

/**
 * Newsletter pop-up shown once, shortly after a visitor's first page load.
 * Dismissing or subscribing remembers the choice in this browser so it doesn't nag.
 */
export function WelcomePopup({ collectBirthday, image }: { collectBirthday: boolean; image: { src: string; alt: string } }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<SubscribeState, FormData>(subscribe, { status: "idle" });

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), DELAY);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (state.status === "success") {
      try {
        localStorage.setItem(KEY, "1");
      } catch {}
    }
  }, [state.status]);

  if (!open) return null;

  const input =
    "w-full border-b border-foreground/30 bg-transparent py-3 text-sm outline-none transition placeholder:text-muted focus:border-foreground";

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4">
      <div className="absolute inset-0 animate-[fadeIn_.4s_ease] bg-black/55" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        className="relative grid w-full max-w-3xl animate-[popIn_.5s_cubic-bezier(.2,.7,.2,1)] overflow-hidden bg-background shadow-2xl md:grid-cols-2"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-background/90 text-foreground hover:bg-surface"
        >
          <CloseIcon />
        </button>

        {/* Photo on top on phones, on the left from tablet up. */}
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[460px]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 384px, 100vw" className="object-cover" />
        </div>

        <div className="flex flex-col justify-center bg-surface px-7 py-10 sm:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Yara New York</p>
          <h2 id="welcome-title" className="mt-4 font-display text-4xl leading-tight">
            Join <em className="font-normal">Yara</em>
          </h2>
          {state.status === "success" ? (
            <div className="mt-5">
              <p className="text-muted">Thank you, you&apos;re on the list. Watch your inbox for trunk shows and new collections.</p>
              <button
                type="button"
                onClick={close}
                className="mt-8 bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background hover:bg-accent"
              >
                Continue to the site
              </button>
            </div>
          ) : (
            <>
              <p className="mt-4 text-sm text-muted">
                Be the first to know about exclusive trunk shows,
                {collectBirthday ? " birthday offers," : ""} and new collections.
              </p>
              <form action={action} className="mt-6 space-y-4">
                <input type="email" name="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={input} />
                {collectBirthday && (
                  <input
                    name="birthday"
                    placeholder="Your birthday (MM/DD)"
                    aria-label="Your birthday, month and day"
                    inputMode="numeric"
                    pattern="(0[1-9]|1[0-2])/(0[1-9]|[12][0-9]|3[01])"
                    title="Use MM/DD, for example 05/24"
                    maxLength={5}
                    className={input}
                  />
                )}
                {state.status === "error" && <p className="text-xs text-red-600">{state.message}</p>}
                <button
                  type="submit"
                  disabled={pending}
                  className="mt-2 w-full bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background transition hover:bg-accent disabled:opacity-60"
                >
                  {pending ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
              <button type="button" onClick={close} className="mt-4 self-center text-xs uppercase tracking-[0.15em] text-muted underline-offset-4 hover:underline">
                No thanks
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
