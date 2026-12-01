"use server";

import { headers } from "next/headers";
import type { Transaction } from "firebase-admin/firestore";
import { CreateOrderInputSchema } from "@/lib/schemas";
import { getProductsByIds } from "@/lib/products";
import { getAdminDb, isFirebaseConfigured } from "@/lib/firebase-admin";
import { rateLimit } from "@/lib/rate-limit";
import { getSellerPhoneDisplay, waLink } from "@/lib/config";
import { amountDue, effectiveCourier, needsChatFirst, priceLine, summarize, type PricedLine } from "@/lib/pricing";
import { buildOrderMessage } from "@/lib/order-message";
import type { CreateOrderResult } from "@/lib/types";

function jakartaYmd(d: Date): string {
  // en-CA => YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(d).replaceAll("-", "");
}

async function createOrderImpl(input: unknown): Promise<CreateOrderResult> {
  // 1. Rate limit per IP
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(`order:${ip}`, 3, 10 * 60 * 1000)) {
    return { success: false, error: "Terlalu banyak percobaan. Coba lagi 10 menit lagi." };
  }

  // 2. Validasi
  const parsed = CreateOrderInputSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: "Data pesanan tidak valid. Periksa nama dan alamat." };
  const d = parsed.data;

  // 3. Cek bot
  if (d.honeypot !== "") return { success: false, error: "Validasi gagal." };
  if (Date.now() - d.formLoadedAt < 3000) {
    return { success: false, error: "Form terkirim terlalu cepat. Coba lagi." };
  }

  // 4. Harga asli dari server (client tidak pernah dipercaya)
  let products: Awaited<ReturnType<typeof getProductsByIds>>;
  try {
    products = await getProductsByIds(d.items.map((i) => i.productId));
  } catch (err) {
    console.error("[order] gagal membaca produk:", err);
    return { success: false, error: "Menu belum bisa dimuat. Coba lagi sebentar." };
  }
  const lines: PricedLine[] = [];
  for (const it of d.items) {
    const p = products.get(it.productId);
    if (!p) return { success: false, error: "Ada produk yang tidak ditemukan. Muat ulang halaman." };
    if (!p.available) return { success: false, error: `${p.name} sedang tidak tersedia.` };
    lines.push(priceLine(p, it));
  }

  // 5. Total otoritatif
  const summary = summarize(lines);
  const courier = effectiveCourier(d.courier, summary);
  const needsChat = needsChatFirst(summary, courier);
  const due = amountDue(summary.total, d.payment);

  // 6. Order ID + simpan
  const ymd = jakartaYmd(new Date());
  let orderId: string;

  if (isFirebaseConfigured()) {
    try {
      const db = getAdminDb();
      const counterRef = db.collection("counters").doc(`orderId-${ymd}`);
      orderId = await db.runTransaction(async (tx: Transaction) => {
        const snap = await tx.get(counterRef);
        const prev = snap.exists ? Number(snap.data()?.count ?? 0) : 0;
        const next = prev + 1;
        tx.set(counterRef, { date: ymd, count: next });
        return `AB-${ymd}-${String(next).padStart(4, "0")}`;
      });

      await db.collection("orders").doc(orderId).set({
        orderId,
        items: lines.map((l) => ({
          productId: l.productId,
          name: l.name,
          qty: l.qty,
          unit: l.unit,
          total: l.total,
          note: l.note,
          ...l.options,
        })),
        subtotal: summary.subtotal,
        discountPct: summary.discountPct,
        discount: summary.discount,
        total: summary.total,
        payment: d.payment,
        amountDue: due,
        courier,
        needsChat,
        customerName: d.customerName,
        address: d.address,
        notes: d.notes,
        status: "PENDING",
        source: "web",
        createdAt: new Date(),
      });
    } catch (err) {
      console.error("[order] gagal menyimpan pesanan:", err);
      return { success: false, error: "Pesanan belum bisa disimpan. Coba lagi sebentar, atau pesan lewat WhatsApp." };
    }
  } else {
    orderId = `AB-${ymd}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`;
    console.info("[DEV] Order (tanpa Firestore):", { orderId, total: summary.total, items: lines.length });
  }

  // 7. Pesan & link WhatsApp (nomor penjual dari env server)
  const message = buildOrderMessage({
    orderId,
    lines,
    summary,
    courier,
    payment: d.payment,
    needsChat,
    name: d.customerName,
    address: d.address,
    notes: d.notes,
  });

  return {
    success: true,
    orderId,
    total: summary.total,
    amountDue: due,
    payment: d.payment,
    needsChat,
    message,
    waLink: waLink(message),
    sellerPhoneDisplay: getSellerPhoneDisplay(),
  };
}

export async function createOrder(input: unknown): Promise<CreateOrderResult> {
  try {
    return await createOrderImpl(input);
  } catch (err) {
    console.error("[order] error tak terduga:", err);
    return { success: false, error: "Terjadi kendala di server. Coba lagi sebentar, atau pesan lewat WhatsApp." };
  }
}
