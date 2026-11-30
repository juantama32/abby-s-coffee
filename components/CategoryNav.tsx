"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface CategoryLink { slug: string; label: string }

export function CategoryNav({ categories }: { categories: CategoryLink[] }) {
  const [active, setActive] = useState(categories[0]?.slug ?? "");

  useEffect(() => {
    const els = categories
      .map((c) => document.getElementById(`cat-${c.slug}`))
      .filter((e): e is HTMLElement => e !== null);
    const obs = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setActive(en.target.id.slice(4));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [categories]);

  return (
    <nav aria-label="Kategori menu" className="sticky top-16 z-10 -mx-5 mb-8 bg-paper/95 px-5 py-3 backdrop-blur border-b border-ink/10">
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {categories.map((c) => (
          <a
            key={c.slug}
            href={`#cat-${c.slug}`}
            aria-current={active === c.slug ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition",
              active === c.slug ? "border-forest bg-forest text-cream" : "border-ink/15 bg-white hover:border-leaf-d",
            )}
          >
            {c.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
