"use client";

import { useState } from "react";
import { btn } from "@/lib/ui";
import { cn } from "@/lib/utils";

export interface Quote { text: string; tag: string; name: string }

const INITIAL_MOBILE = 6;

/** Di HP tampil 6 dulu agar halaman tidak sepanjang 17 kartu; di tablet/desktop semua tampil. */
export function TestimonialGrid({ quotes }: { quotes: Quote[] }) {
  const [all, setAll] = useState(false);
  const hiddenCount = Math.max(0, quotes.length - INITIAL_MOBILE);

  return (
    <>
      <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
        {quotes.map((q, i) => (
          <figure key={i} className={cn("mb-4 break-inside-avoid rounded-xl border border-ink/10 bg-white p-5", i >= INITIAL_MOBILE && !all && "hidden md:block")}>
            <blockquote className="mb-3 text-[15px] leading-relaxed">“{q.text}”</blockquote>
            <figcaption className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <span className="rounded-full border border-ink/10 bg-paper px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">{q.tag}</span>
              {q.name}
            </figcaption>
          </figure>
        ))}
      </div>
      {hiddenCount > 0 && !all && (
        <button type="button" onClick={() => setAll(true)} className={cn(btn.outlineLight, "mt-2 w-full md:hidden")}>
          Lihat {hiddenCount} testimoni lainnya
        </button>
      )}
    </>
  );
}
