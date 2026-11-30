"use client";

import { useState, useTransition } from "react";
import { GlassIcon } from "@/components/GlassIcon";
import { ProductEditor, type CategoryOption } from "./ProductEditor";
import { adminLogout, setAvailable } from "@/app/actions/admin";
import { btn } from "@/lib/ui";
import { cn, formatK } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface Props { products: Product[]; email: string; loadError: string }

export function AdminMenu({ products, email, loadError }: Props) {
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [, start] = useTransition();

  const categories: CategoryOption[] = [];
  for (const p of products) if (!categories.some((c) => c.slug === p.category)) categories.push({ slug: p.category, label: p.categoryLabel });

  const q = query.trim().toLowerCase();
  const shown = q ? products.filter((p) => p.name.toLowerCase().includes(q)) : products;

  function toggle(p: Product) {
    setBusyId(p.id);
    start(async () => {
      const res = await setAvailable(p.id, !p.available);
      setNotice(res.ok ? `${p.name}: ${p.available ? "ditandai habis" : "tersedia lagi"}.` : res.error);
      setBusyId(null);
    });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-5">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl">Kelola menu</h1>
          <p className="text-xs text-muted">{email} · {products.length} item</p>
        </div>
        <div className="flex gap-2">
          <a href="/" target="_blank" rel="noopener" className={cn(btn.outlineLight, btn.sm)}>Lihat web</a>
          <form action={adminLogout}><button type="submit" className={cn(btn.outlineLight, btn.sm)}>Keluar</button></form>
        </div>
      </header>

      {loadError && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{loadError}</p>}
      <p role="status" aria-live="polite" className={cn("mb-3 rounded-lg bg-leaf/20 px-3 py-2 text-sm", !notice && "hidden")}>{notice}</p>

      <div className="sticky top-0 z-10 -mx-4 mb-4 flex gap-2 bg-paper/95 px-4 py-2 backdrop-blur">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="search"
          aria-label="Cari item"
          placeholder="Cari item…"
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-ink/20 bg-white px-3 text-base"
        />
        <button type="button" onClick={() => { setNotice(""); setEditing("new"); }} className={cn(btn.primary, btn.sm)}>+ Tambah</button>
      </div>

      {categories.map((c) => {
        const items = shown.filter((p) => p.category === c.slug);
        if (items.length === 0) return null;
        return (
          <section key={c.slug} className="mb-6" aria-label={c.label}>
            <h2 className="mb-2 font-display text-lg">{c.label}</h2>
            <ul className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-white">
              {items.map((p) => (
                <li key={p.id} className={cn("flex items-center gap-3 p-3", !p.available && "bg-ink/[0.03]")}>
                  <div className={cn(!p.available && "opacity-50")}><GlassIcon id={`adm-${p.id}`} recipe={p.glass} /></div>
                  <div className={cn("min-w-0 flex-1", !p.available && "opacity-60")}>
                    <p className="truncate font-semibold">{p.name}</p>
                    <p className="text-sm text-muted">
                      {formatK(p.cupPrice)}{p.cupPrice !== p.bottlePrice && ` · Botol ${formatK(p.bottlePrice)}`}{!p.available && " · Habis"}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={p.available}
                    aria-label={`${p.name} tersedia`}
                    disabled={busyId === p.id}
                    onClick={() => toggle(p)}
                    className="grid h-11 w-14 shrink-0 place-items-center disabled:opacity-50"
                  >
                    <span className={cn("relative h-6 w-11 rounded-full transition", p.available ? "bg-leaf-d" : "bg-ink/25")}>
                      <span className={cn("absolute top-0.5 size-5 rounded-full bg-white transition-all", p.available ? "left-[22px]" : "left-0.5")} />
                    </span>
                  </button>
                  <button type="button" onClick={() => { setNotice(""); setEditing(p); }} className={cn(btn.outlineLight, btn.sm, "shrink-0")}>Ubah</button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {products.length > 0 && shown.length === 0 && <p className="py-8 text-center text-muted">Tidak ada item yang cocok.</p>}
      {products.length === 0 && !loadError && (
        <p className="py-8 text-center text-muted">Belum ada item. Jalankan <code>npm run seed</code> sekali atau tambah item pertama.</p>
      )}

      {editing && (
        <ProductEditor
          key={editing === "new" ? "new" : editing.id}
          product={editing === "new" ? null : editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onDone={(m) => { setEditing(null); setNotice(m); }}
        />
      )}
    </main>
  );
}
