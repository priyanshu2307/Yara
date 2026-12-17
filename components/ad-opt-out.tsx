"use client";

import { useSyncExternalStore } from "react";
import { AD_OPT_OUT_KEY } from "@/lib/ad-opt-out";

type Choice = "loading" | "in" | "out" | "gpc";
const subscribe = () => () => {};
function readChoice(): Choice {
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  return gpc ? "gpc" : localStorage.getItem(AD_OPT_OUT_KEY) === "1" ? "out" : "in";
}

/** "Do not sell or share my personal information": turns the Meta Pixel off (or back on) in this browser. */
export function AdOptOut() {
  const state = useSyncExternalStore(subscribe, readChoice, () => "loading" as const);

  function toggle() {
    if (state === "in") {
      localStorage.setItem(AD_OPT_OUT_KEY, "1");
      // Remove the Meta, Google Analytics and Clarity cookies too, then reload so none of them run.
      const gaProps = document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => n.startsWith("_ga_"));
      for (const name of ["_fbp", "_ga", "_clck", "_clsk", ...gaProps]) {
        for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, "")}`]) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      }
    } else {
      localStorage.removeItem(AD_OPT_OUT_KEY);
    }
    location.reload();
  }

  if (state === "loading") return null;
  if (state === "gpc") {
    return (
      <p className="border border-line bg-surface p-4 text-sm">
        Your browser is sending a Global Privacy Control signal, so advertising and analytics tracking is already{" "}
        <strong>off</strong> for you.
      </p>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-4 border border-line bg-surface p-4 text-sm">
      <span>
        Advertising and analytics tracking in this browser is <strong>{state === "out" ? "off" : "on"}</strong>.
      </span>
      <button
        type="button"
        onClick={toggle}
        className="border border-foreground px-5 py-2 text-xs uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-background"
      >
        {state === "out" ? "Turn sharing back on" : "Do not sell or share my information"}
      </button>
    </div>
  );
}
