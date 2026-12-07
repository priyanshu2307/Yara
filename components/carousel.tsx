"use client";

import { Children, useRef, type ReactNode } from "react";
import { ChevronIcon } from "./icons";

/** Horizontal, swipeable row with arrow buttons. Children are rendered as slides. */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={ref}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:gap-6 sm:px-6 lg:-mx-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li className="w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-[30vw] lg:w-[calc((100%-4.5rem)/4)]">
            {child}
          </li>
        ))}
      </ul>
      {[-1, 1].map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => scroll(d as 1 | -1)}
          aria-label={d < 0 ? "Scroll left" : "Scroll right"}
          className={`absolute top-[calc(50%-2.5rem)] hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-background shadow-sm transition hover:border-foreground md:grid ${d < 0 ? "-left-5" : "-right-5"}`}
        >
          <ChevronIcon dir={d < 0 ? "left" : "right"} />
        </button>
      ))}
    </div>
  );
}
