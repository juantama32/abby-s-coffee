"use client";

import { useEffect, useState, useTransition } from "react";
import { GlassIcon } from "@/components/GlassIcon";
import { GlassBuilder } from "./GlassBuilder";
import { deleteProduct, saveProduct } from "@/app/actions/admin";
import { btn } from "@/lib/ui";
import { cn, formatK } from "@/lib/utils";
import type { Product } from "@/lib/types";

export interface CategoryOption { slug: string; label: string }

const NEW_CATEGORY = "__new";
const input = "min-h-11 w-full rounded-lg border border-ink/20 bg-white px-3 text-base";
const label = "block text-sm font-semibold";

interface Props {
  product: Product | null;
  categories: CategoryOption[];
  onClose: () => void;
  onDone: (message: string) => void;
}

export function ProductEditor({ product, categories, onClose, onDone }: Props) {
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [catSel, setCatSel] = useState(product?.category ?? categories[0]?.slug ?? NEW_CATEGORY);
  const [newCat, setNewCat] = useState("");
  const [cup, setCup] = useState(product ? String(product.cupPrice) : "");
  const [bottle, setBottle] = useState(product ? String(product.bottlePrice) : "");
  const [isDrink, setIsDrink] = useState(product ? product.glass !== "" : true);
  const [glass, setGlass] = useState(product?.glass || "M3,E2");
  const [milk, setMilk] = useState(product?.milk ?? false);
  const [espresso, setEspresso] = useState(product?.espresso ?? false);
  const [v60, setV60] = useState(product?.v60 ?? false);
  const [noBottle, setNoBottle] = useState(product?.noBottle ?? false);
  const [foam, setFoam] = useState<0 | 1 | 2>(product?.foam ?? 1);
  const [sugar, setSugar] = useState<0 | 1 | 2>(product?.sugar ?? 1);
  const [available, setAvailable] = useState(product?.available ?? true);
  const [sort, setSort] = useState(product ? String(product.sort) : "");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const hasBottle = isDrink && !noBottle;
  const cupN = Number(cup);
  const bottleN = hasBottle && bottle !== "" ? Number(bottle) : cupN;
  const categoryLabel = catSel === NEW_CATEGORY ? newCat.trim() : (categories.find((c) => c.slug === catSel)?.label ?? "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!Number.isInteger(cupN) || cupN < 0) return setError("Harga cup harus angka bulat (Rupiah), mis. 22000.");
    if (hasBottle && (!Number.isInteger(bottleN) || bottleN < 0)) return setError("Harga botol harus angka bulat (Rupiah).");
    if (categoryLabel.length < 2) return setError("Pilih kategori atau isi nama kategori baru.");
    start(async () => {
      const res = await saveProduct({
        id: product?.id,
        name,
        description,
        category: catSel === NEW_CATEGORY ? "" : catSel,
        categoryLabel,
        cupPrice: cupN,
        bottlePrice: bottleN,
        glass: isDrink ? glass : "",
        milk: isDrink && milk,
        espresso: isDrink && espresso,
        foam: isDrink ? foam : 0,
        sugar: isDrink ? sugar : 0,
        noBottle: isDrink && noBottle,
        v60: isDrink && v60,
        available,
        sort: sort.trim() === "" ? undefined : Number(sort),
      });
      if (res.ok) onDone(product ? `“${name}” tersimpan.` : `“${name}” ditambahkan.`);
      else setError(res.error);
    });
  }

  function remove() {
    if (!product || !window.confirm(`Hapus “${product.name}” dari menu? Untuk sementara, lebih aman pakai saklar “Tersedia”.`)) return;
    start(async () => {
      const res = await deleteProduct(product.id);
      if (res.ok) onDone(`“${product.name}” dihapus.`);
      else setError(res.error);
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-label={product ? `Ubah ${product.name}` : "Tambah item"}
        className="max-h-[94dvh] w-full overflow-y-auto rounded-t-2xl bg-cream p-5 sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl">{product ? "Ubah item" : "Tambah item"}</h2>
          <button type="button" onClick={onClose} aria-label="Tutup" className="grid size-11 place-items-center rounded-full hover:bg-ink/5">✕</button>
        </div>

        <div className="mb-5 rounded-xl border border-ink/10 bg-white p-3" aria-label="Pratinjau di menu">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Pratinjau di menu</p>
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3">
            <GlassIcon id="preview" recipe={isDrink ? glass : ""} />
            <div className="min-w-0">
              <p className="font-display text-lg">{name || "Nama item"}</p>
              {description && <p className="text-[13px] leading-snug text-muted">{description}</p>}
              <p className="mt-1 flex items-baseline gap-2">
                <b className="text-base">{Number.isFinite(cupN) && cup !== "" ? formatK(cupN) : "–"}</b>
                {hasBottle && bottleN !== cupN && Number.isFinite(bottleN) && <span className="text-xs font-semibold text-leaf-d">Botol {formatK(bottleN)}</span>}
              </p>
            </div>
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-leaf-d text-2xl text-white">+</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className={label}>
            Nama
            <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={60} className={cn(input, "mt-1 font-normal")} />
          </label>
          <label className={label}>
            Deskripsi <span className="font-normal text-muted">(opsional)</span>
            <input value={description} onChange={(e) => setDescription(e.target.value)} maxLength={140} className={cn(input, "mt-1 font-normal")} placeholder="Espresso + susu + gula" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Kategori
              <select value={catSel} onChange={(e) => setCatSel(e.target.value)} className={cn(input, "mt-1 font-normal")}>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                <option value={NEW_CATEGORY}>+ Kategori baru…</option>
              </select>
            </label>
            {catSel === NEW_CATEGORY && (
              <label className={label}>
                Nama kategori baru
                <input value={newCat} onChange={(e) => setNewCat(e.target.value)} maxLength={40} className={cn(input, "mt-1 font-normal")} />
              </label>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              {isDrink ? "Harga cup (Rp)" : "Harga (Rp)"}
              <input value={cup} onChange={(e) => setCup(e.target.value)} inputMode="numeric" pattern="[0-9]*" required placeholder="22000" className={cn(input, "mt-1 font-normal")} />
            </label>
            {hasBottle && (
              <label className={label}>
                Harga botol (Rp)
                <input value={bottle} onChange={(e) => setBottle(e.target.value)} inputMode="numeric" pattern="[0-9]*" placeholder="Kosong = sama dengan cup" className={cn(input, "mt-1 font-normal")} />
              </label>
            )}
          </div>

          <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
            <input type="checkbox" checked={isDrink} onChange={(e) => setIsDrink(e.target.checked)} className="size-5" />
            Ini minuman (tampilkan gelas & pilihan susu/gula/foam)
          </label>

          {isDrink && (
            <>
              <div>
                <p className="mb-2 text-sm font-semibold">Gelas</p>
                <GlassBuilder value={glass} onChange={setGlass} />
              </div>
              <div className="grid grid-cols-2 gap-x-4">
                {([["Pakai susu", milk, setMilk], ["Pakai espresso", espresso, setEspresso], ["V60 (manual brew)", v60, setV60], ["Tanpa opsi botol", noBottle, setNoBottle]] as const).map(([text, val, set]) => (
                  <label key={text} className="flex min-h-11 items-center gap-3 text-sm">
                    <input type="checkbox" checked={val} onChange={(e) => set(e.target.checked)} className="size-5" />
                    {text}
                  </label>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  Foam
                  <select value={foam} onChange={(e) => setFoam(Number(e.target.value) as 0 | 1 | 2)} className={cn(input, "mt-1 font-normal")}>
                    <option value={0}>Tanpa pilihan foam</option>
                    <option value={1}>Bisa tambah foam (+3K)</option>
                    <option value={2}>Foam bawaan (ganti gratis)</option>
                  </select>
                </label>
                <label className={label}>
                  Gula
                  <select value={sugar} onChange={(e) => setSugar(Number(e.target.value) as 0 | 1 | 2)} className={cn(input, "mt-1 font-normal")}>
                    <option value={0}>Tanpa pilihan gula</option>
                    <option value={1}>Sugar level (less / no sugar)</option>
                    <option value={2}>Sweet level (sirup)</option>
                  </select>
                </label>
              </div>
            </>
          )}

          <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
            <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} className="size-5" />
            Tersedia (tampil di menu)
          </label>

          <details className="text-sm">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">Lanjutan: urutan tampil</summary>
            <label className={label}>
              Urutan (angka kecil tampil lebih dulu)
              <input value={sort} onChange={(e) => setSort(e.target.value)} inputMode="decimal" placeholder="Kosong = otomatis di akhir kategori" className={cn(input, "mt-1 font-normal")} />
            </label>
          </details>
        </div>

        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <div className="sticky bottom-0 -mx-5 mt-5 flex flex-wrap items-center gap-3 border-t border-ink/10 bg-cream px-5 py-3">
          <button type="submit" disabled={pending} className={btn.primary}>{pending ? "Menyimpan…" : "Simpan"}</button>
          <button type="button" onClick={onClose} className={btn.outlineLight}>Batal</button>
          {product && <button type="button" onClick={remove} disabled={pending} className="ml-auto min-h-11 px-3 text-sm font-semibold text-red-700">Hapus</button>}
        </div>
      </form>
    </div>
  );
}
