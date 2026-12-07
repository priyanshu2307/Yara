"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Load immediately instead of waiting until the video scrolls into view. */
  eager?: boolean;
  /** Optional milliseconds to wait after the video is on screen before it starts playing (default 0). */
  delay?: number;
};

/**
 * Muted, looping, inline background video.
 * - Source is only attached once the element is near the viewport (display:none never loads).
 * - Starts playing as soon as it is on screen (optional `delay`); pauses only when scrolled away.
 * - Honors prefers-reduced-motion by showing the poster only.
 */
export function AutoVideo({ src, poster, label, className, eager = false, delay = 0 }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    // 1) Attach the source a little before the video scrolls in, so it's buffered.
    const preload = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), {
      rootMargin: eager ? "100% 0px" : "300px 0px",
    });
    // 2) Play once it is genuinely visible, after the delay; pause when it leaves.
    const visible = new IntersectionObserver(
      ([e]) => {
        clearTimeout(timer);
        if (e.isIntersecting) {
          setActive(true);
          timer = setTimeout(() => video.play().catch(() => {}), delay);
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );
    preload.observe(video);
    visible.observe(video);
    return () => {
      clearTimeout(timer);
      preload.disconnect();
      visible.disconnect();
    };
  }, [eager, delay]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      src={active ? src : undefined}
      aria-label={label}
      muted
      loop
      playsInline
      autoPlay={active}
      preload={active ? "auto" : "none"}
    />
  );
}
