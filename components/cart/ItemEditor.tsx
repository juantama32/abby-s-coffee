"use client";

import { useEffect, useRef, useState } from "react";
import { XIcon } from "@/components/icons";
import { normalizeOptions, unitPrice, describeOptions } from "@/lib/pricing";
import { btn } from "@/lib/ui";
import { cn, formatRupiah } from "@/lib/utils";
import { NOTE_MAX, type CartLine, type LineDraft, type LineOptions, type Product } from "@/lib/types";
import type { EditMode } from "@/lib/cart-store";
import { OptionFields } from "./OptionFields";
import { QtyStepper } from "./QtyStepper";

const COPY: Record<EditMode, { title: string; cta: string }> = {
  edit: { title: "Edit pesanan", cta: "Simpan perubahan" },
  split: { title: "Ubah 1 saja", cta: "Simpan sebagai varian baru" },
  duplicate: { title: "Tambah varian lain", cta: "Tambah ke keranjang" },
};

export function ItemEditor({
  product: p,
  line,
  mode,
  focusNote,
  onClose,
  onSave,
}: {
  product: Product;
  line: CartLine;
  mode: EditMode;
  focusNote: boolean;
  onClose: () => void;
  onSave: (draft: LineDraft) => void;
}) {
  const [opts, setOpts] = useState<LineOptions>(() => normalizeOptions(p, line));
  const [qty, setQty] = useState(mode === "edit" ? line.qty : 1);
  const [note, setNote] = useState(line.note);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    (focusNote ? noteRef.current : closeRef.current)?.focus();
  }, [focusNote]);

  const unit = unitPrice(p, opts);
  const fixedQty = mode === "split";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${COPY[mode].title}: ${p.name}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
      className="sheet-in absolute inset-0 z-10 flex flex-col bg-paper"
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-6 py-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-tight">{COPY[mode].title}</h3>
          <p className="truncate text-sm text-muted">
            {p.name}
            {mode === "split" && line.qty > 1 ? ` · 1 dari ${line.qty} dipisah` : ""}
          </p>
        </div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Batal" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white">
          <XIcon />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <OptionFields product={p} value={opts} onChange={setOpts} />

        <div className="mt-6">
          <label htmlFor="item-note" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-muted">
            Catatan untuk item ini
          </label>
          <textarea
            id="item-note"
            ref={noteRef}
            value={note}
            onChange={(e) => setNote(e.target.value.slice(0, NOTE_MAX))}
            rows={2}
            maxLength={NOTE_MAX}
            placeholder="Contoh: es dipisah, jangan terlalu manis"
            className="w-full rounded-xl border-[1.5px] border-ink/15 bg-white px-4 py-3 text-[15px] outline-none focus:border-leaf"
          />
          <p className="mt-1 text-right text-xs text-muted" aria-live="polite">{note.length}/{NOTE_MAX}</p>
          {note.trim() && mode !== "split" && (
            <p className="text-xs text-muted">Item dengan catatan dibuat sebagai baris tersendiri.</p>
          )}
        </div>

        {!fixedQty && (
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm font-semibold">Jumlah</span>
            <QtyStepper value={qty} onChange={setQty} label={p.name} />
          </div>
        )}
      </div>

      <div className="border-t border-ink/10 bg-white px-6 py-4">
        <p className="mb-2 text-xs text-muted">{describeOptions(p, opts)}</p>
        <button
          type="button"
          onClick={() => onSave({ ...opts, qty: fixedQty ? 1 : qty, note })}
          className={cn(btn.primary, "w-full justify-between")}
        >
          <span>{COPY[mode].cta}</span>
          <span>{formatRupiah(unit * (fixedQty ? 1 : qty))}</span>
        </button>
      </div>
    </div>
  );
}
