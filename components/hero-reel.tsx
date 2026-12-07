"use client";

import { useEffect, useRef, useState } from "react";

export type ReelClip = { src: string; label: string };

type Props = {
  clips: ReelClip[];
  poster: string;
  className?: string;
};

const FADE_MS = 450;

/**
 * Muted hero video that plays several clips one after another and cross-fades between them.
 * Only the clip on screen and the next one are loaded, so extra clips cost nothing up front.
 * Pauses when scrolled away; honors prefers-reduced-motion by showing the poster only.
 */
export function HeroReel({ clips, poster, className = "" }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const n = clips.length;
  const next = (i + 1) % n;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // Play the current clip from the start; pause everything when off screen.
  useEffect(() => {
    const v = refs.current[i];
    if (!enabled || !v) return;
    if (visible) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [i, enabled, visible]);

  // Drop the previous clip once the cross-fade has finished.
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), FADE_MS);
    return () => clearTimeout(t);
  }, [prev]);

  const advance = () => {
    if (n < 2) return;
    setPrev(i);
    setI(next);
  };

  return (
    <div ref={wrap} className={className}>
      {clips.map((c, k) => {
        const loaded = enabled && (k === i || k === next || k === prev);
        return (
          <video
            key={c.src}
            ref={(el) => {
              refs.current[k] = el;
            }}
            src={loaded ? c.src : undefined}
            poster={k === 0 ? poster : undefined}
            aria-label={c.label}
            aria-hidden={k !== i}
            muted
            playsInline
            loop={n < 2}
            preload={loaded ? "auto" : "none"}
            onEnded={k === i ? advance : undefined}
            onError={k === i && loaded ? advance : undefined}
            onPlay={(e) => {
              if (k !== i) e.currentTarget.pause();
            }}
            style={{ transitionDuration: `${FADE_MS}ms` }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity ${k === i ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}
    </div>
  );
}
