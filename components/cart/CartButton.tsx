"use client";

import { BagIcon } from "@/components/icons";
import { cn, formatRupiah } from "@/lib/utils";
import { useCartUI, usePricedCart } from "./CartProvider";

export function CartButton() {
  const { setOpen } = useCartUI();
  const { rows, summary } = usePricedCart();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={summary.qty ? `Buka keranjang, ${summary.qty} item` : "Buka keranjang"}
      className="inline-flex h-14 cursor-pointer items-center gap-3 rounded-full border-[1.5px] border-cream/25 bg-forest pl-4 pr-4 text-cream sm:pr-5 shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition hover:scale-[1.02]"
    >
      <span className="relative">
        <BagIcon className="size-6" />
        {rows.length > 0 && (
          <span className="absolute -left-3 -top-2 min-w-[22px] rounded-full bg-[#e0574c] px-1.5 text-center text-xs font-bold leading-[22px] text-white">
            {summary.qty}
          </span>
        )}
      </span>
      <span className={cn("text-[15px] font-bold", rows.length === 0 && "hidden sm:inline")}>{rows.length ? formatRupiah(summary.total) : "Keranjang"}</span>
    </button>
  );
}
