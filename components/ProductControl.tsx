"use client";

import { cartStore } from "@/lib/cart-store";
import { useCart } from "@/lib/use-cart";
import { btn } from "@/lib/ui";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { useCartUI } from "@/components/cart/CartProvider";

export function ProductControl({ product }: { product: Product }) {
  const { lines } = useCart();
  const { setOpen } = useCartUI();
  const mine = lines.filter((l) => l.productId === product.id);
  const qty = mine.reduce((s, l) => s + l.qty, 0);

  if (qty === 0) {
    return (
      <button type="button" onClick={() => cartStore.add(product)} aria-label={`Tambah ${product.name}`} className={cn(btn.primary, btn.sm, "max-md:size-11 max-md:px-0")}>
        <span aria-hidden="true" className="text-2xl leading-none md:hidden">+</span>
        <span aria-hidden="true" className="max-md:hidden">+ Tambah</span>
      </button>
    );
  }

  // Lebih dari satu varian: tombol minus ambigu, jadi arahkan ke keranjang untuk mengatur per varian.
  if (mine.length > 1) {
    return (
      <div className="inline-flex items-center gap-2">
        <button type="button" onClick={() => setOpen(true)} aria-label={`${qty} ${product.name} di keranjang, ${mine.length} varian. Buka keranjang`} className={cn(btn.outlineLight, btn.sm, "!border-leaf-d !text-leaf-d max-md:px-3")}>
          <span aria-hidden="true" className="md:hidden">{qty}×</span>
          <span aria-hidden="true" className="max-md:hidden">{qty} di keranjang · {mine.length} varian</span>
        </button>
        <button type="button" aria-label={`Tambah ${product.name}`} onClick={() => cartStore.add(product)} className="grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-leaf-d bg-white text-xl text-leaf-d">
          +
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border-[1.5px] border-leaf-d bg-white">
      <button type="button" aria-label={`Kurangi ${product.name}`} onClick={() => cartStore.decrement(product.id)} className="size-11 text-xl text-leaf-d cursor-pointer">−</button>
      <b className="min-w-8 text-center text-[15px]" aria-live="polite">{qty}</b>
      <button type="button" aria-label={`Tambah ${product.name}`} onClick={() => cartStore.add(product)} className="size-11 text-xl text-leaf-d cursor-pointer">+</button>
    </div>
  );
}
