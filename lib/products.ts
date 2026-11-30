import "server-only";
import type { DocumentSnapshot, QueryDocumentSnapshot } from "firebase-admin/firestore";
import { getAdminDb, isFirebaseConfigured } from "./firebase-admin";
import { ProductDocSchema } from "./schemas";
import type { Product } from "./types";

function fromDoc(id: string, data: unknown): Product | null {
  const parsed = ProductDocSchema.safeParse(data);
  if (!parsed.success) console.error(`[products] dokumen "${id}" tidak valid dan dilewati.`);
  return parsed.success ? { id, ...parsed.data } : null;
}

function requireDb() {
  if (!isFirebaseConfigured()) throw new Error("Firebase Admin belum dikonfigurasi. Isi .env.local.");
  return getAdminDb();
}

function sortProducts(list: Array<Product | null>): Product[] {
  return list.filter((p): p is Product => p !== null).sort((a: Product, b: Product) => a.sort - b.sort);
}

/** Menu publik: hanya yang tersedia. Sumber tunggal = Firestore (tanpa katalog cadangan). */
export async function getProducts(): Promise<Product[]> {
  const snap = await requireDb().collection("products").where("available", "==", true).get();
  return sortProducts(snap.docs.map((d: QueryDocumentSnapshot) => fromDoc(d.id, d.data())));
}

/** Untuk halaman admin: semua produk, termasuk yang habis. */
export async function getAllProductsAdmin(): Promise<Product[]> {
  const snap = await requireDb().collection("products").get();
  return sortProducts(snap.docs.map((d: QueryDocumentSnapshot) => fromDoc(d.id, d.data())));
}

/** Untuk order: harga harus berasal dari sumber otoritatif. */
export async function getProductsByIds(ids: string[]): Promise<Map<string, Product>> {
  const unique = [...new Set(ids)];
  const map = new Map<string, Product>();
  const db = requireDb();
  const snaps = await db.getAll(...unique.map((id) => db.collection("products").doc(id)));
  for (const s of snaps as DocumentSnapshot[]) {
    if (!s.exists) continue;
    const p = fromDoc(s.id, s.data());
    if (p) map.set(p.id, p);
  }
  return map;
}
