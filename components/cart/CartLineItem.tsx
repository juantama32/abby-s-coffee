"use client";

import { TrashIcon } from "@/components/icons";
import { cartStore, type EditMode } from "@/lib/cart-store";
import { formatRupiah } from "@/lib/utils";
import { QtyStepper } from "./QtyStepper";
import type { CartRow } from "./CartProvider";

const action =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-leaf-d transition hover:bg-leaf-d/10";

/** Satu baris = satu konfigurasi. Ringkas; opsi lengkap ada di lembar Edit. */
export function CartLineItem({
  row,
  onEdit,
  onRemove,
}: {
  row: CartRow;
  onEdit: (id: string, mode: EditMode, focusNote?: boolean) => void;
  onRemove: (id: string) => void;
}) {
  const { line, product: p, priced } = row;

  return (
    <li className="py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <b className="font-display text-lg leading-tight">{p.name}</b>
          <p className="mt-0.5 text-[13px] leading-snug text-muted">{priced.detail}</p>
          {line.note ? (
            <p className="mt-1 text-[13px] italic leading-snug">“{line.note}”</p>
          ) : (
            <button type="button" onClick={() => onEdit(line.id, "edit", true)} className="-ml-3 inline-flex min-h-11 cursor-pointer items-center px-3 text-[13px] font-semibold text-copper underline underline-offset-4">
              + Catatan
            </button>
          )}
        </div>
        <div className="shrink-0 text-right font-bold">
          {formatRupiah(priced.total)}
          {line.qty > 1 && <small className="block text-xs font-medium text-muted">{line.qty} x {formatRupiah(priced.unit)}</small>}
        </div>
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-x-1">
        <QtyStepper value={line.qty} onChange={(n) => cartStore.setQty(line.id, n)} onMinusAtMin={() => onRemove(line.id)} label={p.name} className="mr-1" />
        <button type="button" onClick={() => onEdit(line.id, "edit")} className={action}>Edit</button>
        {line.qty > 1 && <button type="button" onClick={() => onEdit(line.id, "split")} className={action}>Ubah 1 saja</button>}
        <button type="button" onClick={() => onEdit(line.id, "duplicate")} className={action}>Varian lain</button>
        <button type="button" onClick={() => onRemove(line.id)} aria-label={`Hapus ${p.name}`} className="ml-auto inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[#b3402f] transition hover:bg-[#b3402f]/10">
          <TrashIcon className="size-4" /> Hapus
        </button>
      </div>
    </li>
  );
}
