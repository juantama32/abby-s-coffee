/** Nomor WhatsApp penjual (format internasional tanpa +). Server-only env, tanpa NEXT_PUBLIC_. */
const FALLBACK_WA = "6285117079229";

export const GRAB_URL = "https://r.grab.com/o/FUuaAiab";
export const SHOPEE_URL = "https://spf.shopee.co.id/9KjhssC4NN";

export function getSellerPhone(): string {
	const raw = (process.env.WA_SELLER_PHONE ?? "").replace(/\D/g, "");
	return raw.length >= 10 ? raw : FALLBACK_WA;
}

export function getSellerPhoneDisplay(): string {
	const p = getSellerPhone();
	const local = p.startsWith("62") ? "0" + p.slice(2) : p;
	return local.replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3");
}

export function waLink(text: string, phone = getSellerPhone()): string {
	return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
