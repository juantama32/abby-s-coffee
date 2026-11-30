"use client";

import { useState } from "react";
import { WaIcon } from "@/components/icons";
import { btn } from "@/lib/ui";
import { cn, formatRupiah } from "@/lib/utils";
import type { CreateOrderResult } from "@/lib/types";

export function OrderResult({ result, onNew }: { result: CreateOrderResult; onNew: () => void }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(result.message ?? "");
      setCopied(true);
    } catch {
      /* clipboard diblokir: user bisa salin manual dari kotak teks */
    }
  }

  return (
    <div className="space-y-5 py-2">
      <div className="text-center">
        <div className="mb-2 text-4xl" aria-hidden="true">✅</div>
        <h4 className="font-display text-xl">Pesanan #{result.orderId} tercatat</h4>
        <p className="mt-1 text-lg font-bold">{formatRupiah(result.total ?? 0)}</p>
      </div>

      <p className="rounded-xl border border-[#f0cf86] bg-[#fff5dc] px-4 py-3 text-sm">
        {result.needsChat ? (
          <><b>Harap chat dulu.</b> Pesanan ini perlu dikonfirmasi lewat WhatsApp sebelum pembayaran.</>
        ) : (
          <>
            <b>Lanjut ke WhatsApp.</b> Kami akan mengirim QRIS khusus pesanan ini dengan nominal{" "}
            <b>{formatRupiah(result.amountDue ?? 0)}</b>. Bayar maksimal 1 jam setelah QR dikirim, lalu kirim bukti bayar di chat yang sama.
          </>
        )}
      </p>

      <div className="space-y-2 text-sm">
        <p>
          Jika WhatsApp tidak terbuka, salin pesanan ini lalu tempel di chat Abby’s ({result.sellerPhoneDisplay}):
        </p>
        <textarea readOnly value={result.message} rows={6} aria-label="Isi pesanan" className="w-full rounded-xl border-[1.5px] border-ink/15 bg-white p-3 text-xs" />
        <button type="button" onClick={copy} className={cn(btn.outlineLight, "w-full")}>{copied ? "Tersalin ✓" : "Salin pesanan"}</button>
        <a href={result.waLink} target="_blank" rel="noopener noreferrer" className={cn(btn.wa, "w-full")}>
          <WaIcon /> Buka chat WhatsApp Abby’s
        </a>
      </div>

      <button type="button" onClick={onNew} className="w-full cursor-pointer py-2 text-sm font-semibold text-leaf-d">Buat pesanan baru</button>
    </div>
  );
}
