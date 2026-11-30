"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { useCart } from "@/lib/use-cart";
import { priceLine, summarize, type PricedLine, type Summary } from "@/lib/pricing";
import type { CartLine, Product } from "@/lib/types";
import { CartDrawer } from "./CartDrawer";

interface Ctx {
  open: boolean;
  setOpen: (v: boolean) => void;
  productsMap: Map<string, Product>;
}

const CartCtx = createContext<Ctx | null>(null);

export function useCartUI(): Ctx {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCartUI harus di dalam <CartProvider>");
  return c;
}

export interface CartRow { line: CartLine; product: Product; priced: PricedLine }

/** Harga hanya untuk tampilan. Server menghitung ulang dari katalog saat checkout. */
export function usePricedCart(): { rows: CartRow[]; summary: Summary } {
  const { lines } = useCart();
  const { productsMap } = useCartUI();
  return useMemo(() => {
    const rows: CartRow[] = [];
    for (const line of lines) {
      const product = productsMap.get(line.productId);
      if (product) rows.push({ line, product, priced: priceLine(product, line) });
    }
    return { rows, summary: summarize(rows.map((r) => r.priced)) };
  }, [lines, productsMap]);
}

export function CartProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const productsMap = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const value = useMemo(() => ({ open, setOpen, productsMap }), [open, productsMap]);
  return (
    <CartCtx.Provider value={value}>
      {children}
      <CartDrawer />
    </CartCtx.Provider>
  );
}
