"use client";

import { useEffect, useRef } from "react";

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0, raf = 0;
    let flakes: Array<{ x: number; y: number; r: number; s: number; d: number }> = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      flakes = Array.from({ length: Math.min(70, Math.round(w / 16)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.7,
        s: Math.random() * 0.7 + 0.35,
        d: Math.random() * 6.28,
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.beginPath();
      for (const p of flakes) {
        p.y += p.s;
        p.d += 0.01;
        p.x += Math.sin(p.d) * 0.4;
        if (p.y > h + 5) {
          p.y = -5;
          p.x = Math.random() * w;
        }
        ctx.moveTo(p.x + p.r, p.y);
        ctx.arc(p.x, p.y, p.r, 0, 6.3);
      }
      ctx.fill();
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[3] h-full w-full" />;
}
