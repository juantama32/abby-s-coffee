"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { createOrder } from "@/app/actions/create-order";
import { BagIcon, WaIcon } from "@/components/icons";
import { cartStore, type EditMode } from "@/lib/cart-store";
import { MAX_BOTTLES_FOR_COURIER, amountDue, effectiveCourier, needsChatFirst } from "@/lib/pricing";
import { btn } from "@/lib/ui";
import { cn, formatRupiah } from "@/lib/utils";
import type { CartLine, Courier, CreateOrderResult, LineDraft, PaymentMode } from "@/lib/types";
import { CartLineItem } from "./CartLineItem";
import { Chips } from "./Chips";
import { ItemEditor } from "./ItemEditor";
import { OrderResult } from "./OrderResult";
import { usePricedCart } from "./CartProvider";

const field = "w-full rounded-xl border-[1.5px] border-ink/15 bg-white px-4 py-3 text-[15px] outline-none focus:border-leaf";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 rounded-xl border border-ink/10 bg-white p-4">
      <h4 className="mb-3 font-display text-lg">{title}</h4>
      {children}
    </section>
  );
}

export function CartPanel({ open }: { open: boolean }) {
  const { rows, summary } = usePricedCart();
  const [courier, setCourier] = useState<Courier>("termurah");
  const [payment, setPayment] = useState<PaymentMode>("dp");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CreateOrderResult | null>(null);
  const [pending, startTransition] = useTransition();
  const loadedAt = useRef(0);
  const [confirmClear, setConfirmClear] = useState(false);
  const [editing, setEditing] = useState<{ id: string; mode: EditMode; focusNote: boolean } | null>(null);
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function showToast(text: string, undo?: () => void) {
    clearTimeout(toastTimer.current);
    setToast({ text, undo });
    toastTimer.current = setTimeout(() => setToast(null), 5000);
  }

  function handleRemove(id: string) {
    const name = rows.find((r) => r.line.id === id)?.product.name ?? "Item";
    const removed = cartStore.remove(id);
    if (removed) showToast(`${name} dihapus`, () => cartStore.restore(removed.line, removed.index));
  }

  function handleSave(draft: LineDraft) {
    if (!editing) return;
    const merged = cartStore.applyEdit(editing.mode, editing.id, draft);
    setEditing(null);
    showToast(merged ? "Digabung dengan baris yang sama" : editing.mode === "edit" ? "Perubahan disimpan" : "Varian ditambahkan");
  }

  // Dasar cek "form terlalu cepat": waktu terakhir drawer dibuka.
  useEffect(() => {
    if (open) loadedAt.current = Date.now();
  }, [open]);

  const eff = effectiveCourier(courier, summary);
  const needsChat = needsChatFirst(summary, eff);
  const due = amountDue(summary.total, payment);
  const showOffline = summary.bottles > MAX_BOTTLES_FOR_COURIER;

  if (result?.success && rows.length === 0) {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">
        <OrderResult result={result} onNew={() => setResult(null)} />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="flex-1 px-6 py-16 text-center text-muted">
        <BagIcon className="mx-auto mb-3 size-10" />
        <b className="block text-ink">Keranjang masih kosong</b>
        <p>Pilih menu lalu ketuk Tambah.</p>
      </div>
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2 || address.trim().length < 5) {
      setError("Nama penerima dan alamat kirim wajib diisi.");
      return;
    }
    if (!needsChat && !agree) {
      setError("Centang persetujuan pembayaran terlebih dahulu.");
      return;
    }
    const honeypot = String(new FormData(e.currentTarget).get("website") ?? "");
    startTransition(async () => {
      try {
        const res = await createOrder({
          items: rows.map(({ line, priced }) => ({
            productId: line.productId,
            qty: line.qty,
            note: line.note,
            ...priced.options,
          })),
          customerName: name.trim(),
          address: address.trim(),
          notes: notes.trim(),
          payment,
          courier: eff,
          honeypot,
          formLoadedAt: loadedAt.current,
        });
        if (!res.success) {
          setError(res.error ?? "Terjadi kesalahan. Coba lagi.");
          return;
        }
        cartStore.clear();
        setResult(res);
        setAgree(false);
        if (res.waLink) window.open(res.waLink, "_blank", "noopener,noreferrer");
      } catch {
        setError("Koneksi bermasalah. Coba lagi.");
      }
    });
  }

  const editingRow = editing ? rows.find((r) => r.line.id === editing.id) : undefined;

  return (
    <>
    <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-4">
        <ul className="divide-y divide-ink/10">
          {rows.map((r) => (
            <CartLineItem key={r.line.id} row={r} onRemove={handleRemove} onEdit={(id, mode, focusNote = false) => setEditing({ id, mode, focusNote })} />
          ))}
        </ul>

        <div className="mt-2 text-right">
          <button
            type="button"
            onClick={() => {
              if (!confirmClear) {
                setConfirmClear(true);
                setTimeout(() => setConfirmClear(false), 4000);
              } else {
                cartStore.clear();
                setConfirmClear(false);
              }
            }}
            className={cn(btn.outlineLight, btn.sm, "!text-[#b3402f]")}
          >
            {confirmClear ? "Yakin kosongkan semua?" : "Kosongkan keranjang"}
          </button>
        </div>

        <Block title="Ringkasan">
          <dl className="space-y-1 text-[15px]">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatRupiah(summary.subtotal)}</dd></div>
            {summary.discountPct > 0 && (
              <div className="flex justify-between text-leaf-d">
                <dt>Diskon bulk {summary.discountPct}% ({summary.qty} pcs)</dt>
                <dd className="font-bold">-{formatRupiah(summary.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-ink/10 pt-2 text-lg font-bold"><dt>Total</dt><dd>{formatRupiah(summary.total)}</dd></div>
          </dl>
          <p className="mt-2 text-xs text-muted">Total final dihitung ulang oleh server saat pesanan dikirim.</p>
        </Block>

        <Block title="Pengantaran">
          <Chips<Courier>
            label="Kurir"
            value={eff}
            onChange={setCourier}
            options={[
              ["termurah", "Termurah (kami pilihkan)"],
              ["grab", "Grab"],
              ["shopee", "Shopee"],
              ["paxel", "Paxel"],
              ...(showOffline ? ([["offline", "Antar langsung (offline)"]] as const) : []),
            ]}
          />
          <p className="mt-3 text-xs text-muted">Ongkir dibayar pelanggan dan dikonfirmasi via WhatsApp. Kami bantu pilihkan kurir termurah ke alamat Anda.</p>
          <p className="mt-2 text-xs text-muted">
            {summary.cups > 0 && <><b>Cup, V60, dan snack:</b> dikirim hari ini, dibuat setelah pembayaran (DP/penuh) diterima.</>}
            {summary.bottles > 0 && <>{summary.cups > 0 && <br />}<b>Botol:</b> bisa dikirim besok.</>}
          </p>
          {needsChat && (
            <p className="mt-3 rounded-xl border border-[#f0cf86] bg-[#fff5dc] px-3 py-2 text-sm">
              <b>Harap chat dulu.</b>{" "}
              {summary.cups > 10 && "Pemesanan di atas 10 cup perlu dikonfirmasi lewat chat sebelum pembayaran."}
              {eff === "offline" && " Pengantaran offline untuk lebih dari 10 botol memakai harga khusus, kami infokan lewat chat WhatsApp."}
            </p>
          )}
        </Block>

        <Block title="Data penerima">
          <div className="space-y-3">
            <label className="block">
              <span className="sr-only">Nama penerima</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama penerima *" autoComplete="name" required minLength={2} maxLength={60} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Alamat kirim lengkap</span>
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Alamat kirim lengkap *" autoComplete="street-address" rows={2} required minLength={5} maxLength={300} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Catatan pesanan</span>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Catatan pesanan (opsional), mis. titip ke satpam" rows={2} maxLength={300} className={field} />
            </label>
          </div>
          {/* Honeypot: disembunyikan lewat posisi, bukan display:none, agar bot mengisinya */}
          <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
            <label>Jangan diisi<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
        </Block>

        <Block title="Pembayaran">
          <Chips<PaymentMode> label="Metode pembayaran" value={payment} onChange={setPayment} options={[["dp", "DP 50%"], ["full", "Bayar penuh"]]} />
          <div className="mt-3 flex justify-between text-[15px]">
            <span>{payment === "dp" ? "DP 50% (dibayar di awal)" : "Bayar penuh"}</span>
            <b>{formatRupiah(due)}</b>
          </div>
          {payment === "dp" && <p className="mt-1 text-xs text-muted">Sisa dibayar saat pesanan diterima: <b>{formatRupiah(summary.total - due)}</b></p>}
          {!needsChat && (
            <label className="mt-3 flex items-start gap-2 text-sm">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 size-4 accent-[#3f8a52]" />
              <span>Saya setuju melakukan pembayaran maksimal 1 jam setelah QRIS dikirim lewat chat; lewat dari itu pesanan dibatalkan.</span>
            </label>
          )}
        </Block>
      </div>

      {toast && (
        <div role="status" className="mx-6 mb-3 flex items-center justify-between gap-3 rounded-xl bg-forest px-4 text-sm text-cream">
          <span className="py-3">{toast.text}</span>
          {toast.undo && (
            <button type="button" onClick={() => { toast.undo?.(); setToast(null); }} className="min-h-11 cursor-pointer font-semibold text-leaf underline underline-offset-4">
              Urungkan
            </button>
          )}
        </div>
      )}

      <div className="border-t border-ink/10 bg-white px-6 py-4">
        {error && <p role="alert" className="mb-3 rounded-xl border border-[#f0cf86] bg-[#fff5dc] px-3 py-2 text-sm">{error}</p>}
        <button type="submit" disabled={pending} className={cn(btn.wa, "w-full")}>
          <WaIcon />
          {pending ? "Memproses…" : needsChat ? "Chat dulu via WhatsApp" : "Pesan via WhatsApp"}
        </button>
      </div>
    </form>
    {editing && editingRow && (
      <ItemEditor
        key={`${editing.id}:${editing.mode}`}
        product={editingRow.product}
        line={editingRow.line as CartLine}
        mode={editing.mode}
        focusNote={editing.focusNote}
        onClose={() => setEditing(null)}
        onSave={handleSave}
      />
    )}
    </>
  );
}
