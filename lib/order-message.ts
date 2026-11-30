import { formatRupiah } from "./utils";
import type { Courier, PaymentMode } from "./types";
import type { PricedLine, Summary } from "./pricing";

const COURIER_LABEL: Record<Courier, string> = {
	termurah: "Termurah (dipilihkan Abby’s)",
	grab: "Grab",
	shopee: "Shopee",
	paxel: "Paxel",
	offline: "Antar langsung (offline), harga khusus",
};

export interface MessageInput {
	orderId: string;
	lines: PricedLine[];
	summary: Summary;
	courier: Courier;
	payment: PaymentMode;
	needsChat: boolean;
	name: string;
	address: string;
	notes: string;
}

export function buildOrderMessage(i: MessageInput): string {
	const { summary: s } = i;
	const hasCup = i.lines.some((l) => !l.isBottle);
	let m = `Halo Abby’s Coffee, saya mau pesan (#${i.orderId}):\n`;

	i.lines.forEach((l, idx) => {
		m += `\n${idx + 1}. ${l.name}\n`;
		if (l.detail) m += `   ${l.detail}\n`;
		if (l.note) m += `   Catatan item: ${l.note}\n`;
		m += `   ${l.qty} x ${formatRupiah(l.unit)} = ${formatRupiah(l.total)}\n`;
	});

	m += `\nSubtotal: ${formatRupiah(s.subtotal)}`;
	if (s.discountPct)
		m += `\nDiskon bulk ${s.discountPct}% (${s.qty} pcs): -${formatRupiah(s.discount)}`;
	m += `\n*Total: ${formatRupiah(s.total)}*`;

	m +=
		"\n\nPengiriman: " +
		(hasCup ?
			"Cup/V60/snack hari ini (dibuat setelah pembayaran (DP/penuh) diterima)"
		:	"") +
		(hasCup && s.bottles ? "; " : "") +
		(s.bottles ? "Botol bisa besok" : "");
	m += `\nKurir: ${COURIER_LABEL[i.courier]} (ongkir belum termasuk, dikonfirmasi via chat)`;

	if (i.needsChat) {
		m += `\nPesanan ${s.cups > 10 ? "di atas 10 cup" : "antar offline"}: mohon konfirmasi dulu sebelum pembayaran.`;
	} else if (i.payment === "dp") {
		m += `\nDP 50%: ${formatRupiah(s.total / 2)}\nSisa: ${formatRupiah(s.total / 2)}`;
	} else {
		m += `\nBayar penuh: ${formatRupiah(s.total)}`;
	}

	m += `\n\nNama penerima: ${i.name}\nAlamat kirim: ${i.address}`;
	if (i.notes) m += `\nCatatan: ${i.notes}`;
	if (!i.needsChat)
		m +=
			"\nMohon kirimkan QRIS pembayaran untuk pesanan ini. Saya bayar maks. 1 jam setelah QR diterima.";
	return m;
}
