import {
	NOTE_MAX,
	type CartLine,
	type Courier,
	type Foam,
	type Ice,
	type LineOptions,
	type Milk,
	type PaymentMode,
	type Product,
	type Shot,
	type Size,
	type Sugar,
} from "./types";

export const SHOT_PRICE = 5000;
export const ALMOND_PRICE = 5000;
export const FOAM_PRICE = 3000;
export const MAX_CUPS_WITHOUT_CHAT = 10;
export const MAX_BOTTLES_FOR_COURIER = 10;

export const CUP: Size = "Cup 400ml";
export const BOTTLE: Size = "Botol 200ml";

export const isDrink = (p: Product) => p.glass !== "";
export const hasPackaging = (p: Product) => isDrink(p) && !p.v60;

/** Dua baris dengan kunci sama digabung jadi satu (qty dijumlahkan). */
export function lineKey(
	l: LineOptions & { productId: string; note: string },
): string {
	return [
		l.productId,
		l.sz,
		l.milk,
		l.sugar,
		l.ice,
		l.shot,
		l.foam,
		l.note.trim().toLowerCase(),
	].join("|");
}

export function cleanNote(s: string): string {
	return s
		.replace(/[\u0000-\u001f\u007f]+/g, " ")
		.replace(/\s+/g, " ")
		.trim()
		.slice(0, NOTE_MAX);
}

export function defaultOptions(p: Product): LineOptions {
	return {
		sz: hasPackaging(p) ? CUP : "",
		milk: "",
		sugar: "",
		ice: "",
		shot: 0,
		foam: "",
	};
}

export function isDefaultOptions(p: Product, o: LineOptions): boolean {
	const d = defaultOptions(p);
	return (Object.keys(d) as Array<keyof LineOptions>).every(
		(k) => d[k] === o[k],
	);
}

/** Buang opsi yang tidak valid untuk produk ini. Dipakai di server (otoritatif) dan client. */
export function normalizeOptions(
	p: Product,
	o: Partial<LineOptions>,
): LineOptions {
	const out = defaultOptions(p);
	if (!isDrink(p)) return out;

	if (hasPackaging(p) && o.sz === BOTTLE && !p.noBottle) out.sz = BOTTLE;
	const bottle = out.sz === BOTTLE;

	if (p.milk && (o.milk === "Oatmilk" || o.milk === "Almond Milk"))
		out.milk = o.milk as Milk;
	if (p.sugar === 1 && (o.sugar === "Less sugar" || o.sugar === "No sugar"))
		out.sugar = o.sugar as Sugar;
	if (p.sugar === 2 && o.sugar === "Less sweet") out.sugar = "Less sweet";
	if (!bottle && !p.v60 && (o.ice === "Less ice" || o.ice === "No ice"))
		out.ice = o.ice as Ice;
	if (p.v60 && (o.ice === "Less ice" || o.ice === "No ice"))
		out.ice = o.ice as Ice;
	if (p.espresso && o.shot && o.shot >= 1 && o.shot <= 3)
		out.shot = o.shot as Shot;
	if (
		p.foam > 0 &&
		!bottle &&
		(o.foam === "Foam Caramel" ||
			o.foam === "Foam Vanilla" ||
			o.foam === "Foam Seasalt")
	) {
		out.foam = o.foam as Foam;
	}
	return out;
}

export function unitPrice(p: Product, o: LineOptions): number {
	const base = o.sz === BOTTLE ? p.bottlePrice : p.cupPrice;
	return (
		base +
		(o.milk === "Almond Milk" ? ALMOND_PRICE : 0) +
		o.shot * SHOT_PRICE +
		(o.foam && p.foam !== 2 ? FOAM_PRICE : 0)
	);
}

export function describeOptions(p: Product, o: LineOptions): string {
	return [
		o.sz,
		p.milk ?
			o.milk ?
				"Susu " + o.milk
			:	"Susu biasa"
		:	"",
		p.sugar ? o.sugar || (p.sugar === 2 ? "Normal sweet" : "Gula normal") : "",
		isDrink(p) && o.sz !== BOTTLE ? o.ice || "Es normal" : "",
		o.shot ? `+${o.shot} shot` : "",
		o.foam,
	]
		.filter(Boolean)
		.join(" · ");
}

export interface PricedLine {
	productId: string;
	name: string;
	qty: number;
	options: LineOptions;
	note: string;
	detail: string;
	unit: number;
	total: number;
	isCup: boolean;
	isBottle: boolean;
}

export function priceLine(
	p: Product,
	line: Pick<CartLine, "qty"> & Partial<LineOptions> & { note?: string },
): PricedLine {
	const options = normalizeOptions(p, line);
	const unit = unitPrice(p, options);
	return {
		productId: p.id,
		name: p.name,
		qty: line.qty,
		options,
		note: cleanNote(line.note ?? ""),
		detail: describeOptions(p, options),
		unit,
		total: unit * line.qty,
		isCup: isDrink(p) && options.sz !== BOTTLE,
		isBottle: options.sz === BOTTLE,
	};
}

export interface Summary {
	qty: number;
	cups: number;
	bottles: number;
	subtotal: number;
	discountPct: number;
	discount: number;
	total: number;
}

export function discountPercent(qty: number): number {
	return (
		qty > 100 ? 20
		: qty > 50 ? 15
		: qty > 30 ? 10
		: 0
	);
}

export function summarize(lines: PricedLine[]): Summary {
	let qty = 0,
		cups = 0,
		bottles = 0,
		subtotal = 0;
	for (const l of lines) {
		qty += l.qty;
		subtotal += l.total;
		if (l.isCup) cups += l.qty;
		if (l.isBottle) bottles += l.qty;
	}
	const discountPct = discountPercent(qty);
	const discount = Math.round((subtotal * discountPct) / 100);
	return {
		qty,
		cups,
		bottles,
		subtotal,
		discountPct,
		discount,
		total: subtotal - discount,
	};
}

/** Offline hanya valid untuk > 10 botol; selain itu jatuh ke "termurah". */
export function effectiveCourier(c: Courier, s: Summary): Courier {
	return c === "offline" && s.bottles <= MAX_BOTTLES_FOR_COURIER ?
			"termurah"
		:	c;
}

export function needsChatFirst(s: Summary, courier: Courier): boolean {
	return s.cups > MAX_CUPS_WITHOUT_CHAT || courier === "offline";
}

export function amountDue(total: number, mode: PaymentMode): number {
	return mode === "dp" ? Math.round(total / 2) : total;
}
