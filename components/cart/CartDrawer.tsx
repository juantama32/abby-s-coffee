"use client";

import { useEffect, useRef } from "react";
import { XIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { useCartUI } from "./CartProvider";
import { CartPanel } from "./CartPanel";

export function CartDrawer() {
  const { open, setOpen } = useCartUI();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open, setOpen]);

  // Tombol Back Android/browser menutup keranjang, bukan meninggalkan halaman.
  useEffect(() => {
    if (!open) return;
    window.history.pushState({ ...window.history.state, abbeysCart: true }, "");
    const onPop = () => setOpen(false);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (window.history.state?.abbeysCart) window.history.back();
    };
  }, [open, setOpen]);

  return (
    <div className={cn("fixed inset-0 z-[60]", open ? "visible" : "invisible transition-[visibility] delay-300")} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-[#0a140e]/55 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang"
        className={cn(
          "absolute inset-x-0 bottom-0 flex max-h-[94dvh] flex-col rounded-t-[20px] bg-paper text-ink shadow-[0_-12px_40px_rgba(0,0,0,0.25)] transition-transform duration-300",
          "md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[480px] md:rounded-none md:shadow-[-12px_0_40px_rgba(0,0,0,0.25)]",
          open ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-3">
          <h3 className="font-display text-xl">Keranjang</h3>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Tutup keranjang" className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white">
            <XIcon />
          </button>
        </div>
        <CartPanel open={open} />
      </aside>
    </div>
  );
}
