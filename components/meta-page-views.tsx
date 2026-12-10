"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * The pixel snippet counts the first page; this counts every page visited after that
 * (the site changes pages without a full reload, so Meta wouldn't see them otherwise).
 */
export function MetaPageViews() {
  const pathname = usePathname();
  const search = useSearchParams();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [pathname, search]);
  return null;
}
