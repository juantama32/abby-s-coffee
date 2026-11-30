"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export interface Spotlight { text: string; name: string }

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const getRM = () => window.matchMedia(RM).matches;

/** Lama tampil menyesuaikan panjang kutipan agar sempat terbaca. */
const duration = (t: string) => Math.min(14000, Math.max(6500, 3500 + t.length * 55));

const btn =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-cream/25 text-cream transition hover:bg-cream/10";

/**
 * Highlight testimoni yang berputar otomatis.
 * Perilaku: jeda saat hover/fokus/sentuh, saat tab tersembunyi, dan saat di luar layar;
 * tidak berputar sama sekali jika prefers-reduced-motion; ada tombol jeda, panah, titik, swipe, dan keyboard.
 * Timer = animasi CSS bar progres (onAnimationEnd), jadi jeda selalu sinkron dengan yang terlihat.
 */
export function TestimonialSpotlight({ items }: { items: Spotlight[] }) {
  const reduced = useSyncExternalStore(subscribeRM, getRM, () => true);
  const [i, setI] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [touching, setTouching] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const root = useRef<HTMLElement>(null);
  const startX = useRef<number | null>(null);
  const n = items.length;

  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);
  const running = !reduced && !userPaused && !hover && !focus && !touching && onScreen && tabVisible;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Testimoni pelanggan"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(i - 1);
        if (e.key === "ArrowRight") go(i + 1);
      }}
      onPointerDown={(e) => {
        startX.current = e.clientX;
        if (e.pointerType !== "mouse") setTouching(true);
      }}
      onPointerUp={(e) => {
        setTouching(false);
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 48) go(dx < 0 ? i + 1 : i - 1);
      }}
      onPointerCancel={() => {
        setTouching(false);
        startX.current = null;
      }}
      className="relative mb-6 overflow-hidden rounded-xl bg-forest p-6 text-cream [touch-action:pan-y] md:p-8"
    >
      {!reduced && (
        <div
          key={i}
          aria-hidden="true"
          onAnimationEnd={() => go(i + 1)}
          className="spot-progress absolute left-0 top-0 h-[3px] w-full bg-leaf"
          style={{ animationDuration: `${duration(items[i].text)}ms`, animationPlayState: running ? "running" : "paused" }}
        />
      )}

      <div className="grid" aria-live={running ? "off" : "polite"}>
        {items.map((it, k) => (
          <figure
            key={k}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} dari ${n}`}
            aria-hidden={k !== i}
            inert={k !== i}
            className={cn(
              "col-start-1 row-start-1 transition-opacity duration-500 motion-reduce:transition-none",
              k === i ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <blockquote className="mb-4 max-w-[40ch] font-display text-[clamp(20px,3.2vw,30px)] leading-tight">“{it.text}”</blockquote>
            <figcaption className="text-sm text-leaf">{it.name}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="-ml-3 flex items-center" role="group" aria-label="Pilih testimoni">
          {items.map((_, k) => (
            <button key={k} type="button" onClick={() => go(k)} aria-label={`Testimoni ${k + 1}`} aria-current={k === i ? "true" : undefined} className="grid size-11 cursor-pointer place-items-center">
              <span className={cn("h-2 rounded-full transition-all duration-300 motion-reduce:transition-none", k === i ? "w-6 bg-leaf" : "w-2 bg-cream/40")} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {!reduced && (
            <button type="button" onClick={() => setUserPaused((v) => !v)} aria-pressed={userPaused} aria-label={userPaused ? "Putar otomatis" : "Jeda otomatis"} className={btn}>
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                {userPaused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zm6 0h4v14h-4z" />}
              </svg>
            </button>
          )}
          <button type="button" onClick={() => go(i - 1)} aria-label="Testimoni sebelumnya" className={`${btn} max-sm:hidden`}>
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true"><path d="M15.4 6 14 4.6 6.6 12 14 19.4 15.4 18 9.4 12z" /></svg>
          </button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Testimoni berikutnya" className={`${btn} max-sm:hidden`}>
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true"><path d="M8.6 6 10 4.6 17.4 12 10 19.4 8.6 18l6-6z" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
