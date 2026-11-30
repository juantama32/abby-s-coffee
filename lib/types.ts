export type Size = "" | "Cup 400ml" | "Botol 200ml";
export type Milk = "" | "Oatmilk" | "Almond Milk";
export type Sugar = "" | "Less sugar" | "No sugar" | "Less sweet";
export type Ice = "" | "Less ice" | "No ice";
export type Foam = "" | "Foam Caramel" | "Foam Vanilla" | "Foam Seasalt";
export type Shot = 0 | 1 | 2 | 3;
export type PaymentMode = "dp" | "full";
export type Courier = "termurah" | "grab" | "shopee" | "paxel" | "offline";

export interface Product {
	id: string;
	name: string;
	description: string;
	category: string;
	categoryLabel: string;
	/** Harga cup (Rupiah). Untuk non-minuman: harga satuan. */
	cupPrice: number;
	/** Harga botol 200ml (Rupiah). Sama dengan cupPrice jika tidak ada beda. */
	bottlePrice: number;
	/** Resep gelas untuk ilustrasi, mis. "Ar2,M3,E2". Kosong = bukan minuman. */
	glass: string;
	milk: boolean;
	espresso: boolean;
	/** 0 = tanpa pilihan foam, 1 = bisa tambah foam (+3K), 2 = foam bawaan (ganti gratis) */
	foam: 0 | 1 | 2;
	/** 0 = tanpa pilihan gula, 1 = sugar level, 2 = sweet level (sirup) */
	sugar: 0 | 1 | 2;
	noBottle: boolean;
	v60: boolean;
	available: boolean;
	sort: number;
}

export interface LineOptions {
	sz: Size;
	milk: Milk;
	sugar: Sugar;
	ice: Ice;
	shot: Shot;
	foam: Foam;
}

export const NOTE_MAX = 100;

export interface CartLine extends LineOptions {
	id: string;
	productId: string;
	qty: number;
	/** Catatan khusus item ini. Ikut menentukan apakah dua baris dianggap sama. */
	note: string;
}

export interface LineDraft extends LineOptions {
	qty: number;
	note: string;
}

export interface CreateOrderResult {
	success: boolean;
	error?: string;
	orderId?: string;
	total?: number;
	amountDue?: number;
	payment?: PaymentMode;
	needsChat?: boolean;
	message?: string;
	waLink?: string;
	sellerPhoneDisplay?: string;
}
