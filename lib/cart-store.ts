"use client";

import {
	cleanNote,
	defaultOptions,
	isDefaultOptions,
	lineKey,
} from "./pricing";
import type { CartLine, LineDraft, LineOptions, Product } from "./types";

const KEY = "abbeys_cart_v3";
const EVENT = "abbeys_cart_changed";
const MAX_QTY = 500;
const EMPTY: CartLine[] = [];

export type EditMode = "edit" | "split" | "duplicate";

let cacheRaw: string | null = null;
let cacheLines: CartLine[] = EMPTY;
let counter = 0;

const newId = () => `l${Date.now().toString(36)}${(counter++).toString(36)}`;

function isRecord(v: unknown): v is Record<string, unknown> {
	return typeof v === "object" && v !== null;
}

/** Baca & bersihkan data localStorage. Harga TIDAK pernah disimpan; server menghitung ulang. */
function parse(raw: string | null): CartLine[] {
	if (!raw) return EMPTY;
	try {
		const data: unknown = JSON.parse(raw);
		if (!Array.isArray(data)) return EMPTY;
		const out: CartLine[] = [];
		for (const row of data) {
			if (
				!isRecord(row) ||
				typeof row.productId !== "string" ||
				typeof row.qty !== "number"
			)
				continue;
			out.push({
				id: typeof row.id === "string" ? row.id : newId(),
				productId: row.productId,
				qty: Math.max(1, Math.min(MAX_QTY, Math.floor(row.qty))),
				sz: (row.sz as LineOptions["sz"]) ?? "",
				milk: (row.milk as LineOptions["milk"]) ?? "",
				sugar: (row.sugar as LineOptions["sugar"]) ?? "",
				ice: (row.ice as LineOptions["ice"]) ?? "",
				shot: ([0, 1, 2, 3].includes(Number(row.shot)) ?
					Number(row.shot)
				:	0) as LineOptions["shot"],
				foam: (row.foam as LineOptions["foam"]) ?? "",
				note: typeof row.note === "string" ? cleanNote(row.note) : "",
			});
		}
		return out;
	} catch {
		return EMPTY;
	}
}

function getSnapshot(): CartLine[] {
	let raw: string | null = null;
	try {
		raw = localStorage.getItem(KEY);
	} catch {
		return cacheLines;
	}
	if (raw !== cacheRaw) {
		cacheRaw = raw;
		cacheLines = parse(raw);
	}
	return cacheLines;
}

function write(lines: CartLine[]) {
	try {
		const raw = JSON.stringify(lines);
		localStorage.setItem(KEY, raw);
		cacheRaw = raw;
	} catch {
		/* storage penuh / diblokir: abaikan */
	}
	cacheLines = lines.length ? lines : EMPTY;
	window.dispatchEvent(new Event(EVENT));
}

/** Gabungkan baris berkonfigurasi sama (termasuk catatan); posisi baris pertama dipertahankan. */
function mergeLines(lines: CartLine[]): CartLine[] {
	const out: CartLine[] = [];
	const at = new Map<string, number>();
	for (const l of lines) {
		const k = lineKey(l);
		const i = at.get(k);
		if (i === undefined) {
			at.set(k, out.length);
			out.push(l);
		} else {
			out[i] = { ...out[i], qty: Math.min(MAX_QTY, out[i].qty + l.qty) };
		}
	}
	return out;
}

export const cartStore = {
	getSnapshot,
	getServerSnapshot: (): CartLine[] => EMPTY,

	subscribe(cb: () => void): () => void {
		window.addEventListener(EVENT, cb);
		window.addEventListener("storage", cb);
		return () => {
			window.removeEventListener(EVENT, cb);
			window.removeEventListener("storage", cb);
		};
	},

	/** Tambah cepat dari kartu menu: masuk ke baris default (tanpa catatan), atau baris terakhir produk itu. */
	add(p: Product) {
		const lines = [...getSnapshot()];
		const same = lines.filter((l) => l.productId === p.id);
		const target =
			same.find((l) => isDefaultOptions(p, l) && !l.note) ??
			same[same.length - 1];
		if (target) {
			write(
				lines.map((l) =>
					l.id === target.id ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l,
				),
			);
		} else {
			write([
				...lines,
				{
					id: newId(),
					productId: p.id,
					qty: 1,
					note: "",
					...defaultOptions(p),
				},
			]);
		}
	},

	decrement(productId: string) {
		const lines = getSnapshot();
		const idx = lines.map((l) => l.productId).lastIndexOf(productId);
		if (idx < 0) return;
		write(
			lines
				.map((l, i) => (i === idx ? { ...l, qty: l.qty - 1 } : l))
				.filter((l) => l.qty > 0),
		);
	},

	setQty(id: string, qty: number) {
		const q = Math.max(1, Math.min(MAX_QTY, Math.floor(qty)));
		write(getSnapshot().map((l) => (l.id === id ? { ...l, qty: q } : l)));
	},

	/**
	 * Simpan hasil lembar Edit. Draft baru ditulis ke store hanya saat Simpan, jadi Batal tidak
	 * meninggalkan baris kembar.
	 *  - edit: ubah baris ini (semua qty-nya)
	 *  - split: pisahkan 1 dari baris ini jadi varian baru
	 *  - duplicate: tambah varian baru di bawah baris ini
	 * Mengembalikan true jika hasilnya digabung dengan baris lain yang identik.
	 */
	applyEdit(mode: EditMode, id: string, draft: LineDraft): boolean {
		const lines = getSnapshot();
		const i = lines.findIndex((l) => l.id === id);
		if (i < 0) return false;
		const src = lines[i];
		const note = cleanNote(draft.note);
		const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(draft.qty)));
		const fresh: CartLine = {
			...draft,
			note,
			qty,
			id: newId(),
			productId: src.productId,
		};

		let out: CartLine[];
		if (mode === "edit") {
			out = lines.map((l) => (l.id === id ? { ...l, ...draft, note, qty } : l));
		} else if (mode === "split") {
			out = [
				...lines.slice(0, i),
				...(src.qty > 1 ? [{ ...src, qty: src.qty - 1 }] : []),
				{ ...fresh, qty: 1 },
				...lines.slice(i + 1),
			];
		} else {
			out = [...lines.slice(0, i + 1), fresh, ...lines.slice(i + 1)];
		}
		const merged = mergeLines(out);
		write(merged);
		return merged.length < out.length;
	},

	remove(id: string): { line: CartLine; index: number } | null {
		const lines = getSnapshot();
		const index = lines.findIndex((l) => l.id === id);
		if (index < 0) return null;
		write(lines.filter((l) => l.id !== id));
		return { line: lines[index], index };
	},

	/** Urungkan hapus. */
	restore(line: CartLine, index: number) {
		const lines = [...getSnapshot()];
		lines.splice(Math.min(index, lines.length), 0, line);
		write(mergeLines(lines));
	},

	clear() {
		write([]);
	},
};
