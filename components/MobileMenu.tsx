"use client";

import { useEffect, useState } from "react";
import { MenuIcon, XIcon } from "./icons";
import { GRAB_URL, SHOPEE_URL } from "@/lib/config";

export function MobileMenu({ links }: { links: ReadonlyArray<readonly [string, string]> }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-cream/25"
      >
        {open ? <XIcon /> : <MenuIcon />}
      </button>
      {open && (
        <nav id="mobile-nav" aria-label="Navigasi utama" className="absolute inset-x-0 top-full border-b border-cream/15 bg-forest px-5 pb-4 shadow-xl">
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block border-b border-cream/10 py-3 text-base font-medium last:border-0">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-cream/70">Pesan lewat aplikasi</p>
          <div className="mt-2 flex gap-2">
            <a href={GRAB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#00a74f] text-sm font-semibold text-white">Grab</a>
            <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#ee4d2d] text-sm font-semibold text-white">ShopeeFood</a>
          </div>
        </nav>
      )}
    </div>
  );
}
