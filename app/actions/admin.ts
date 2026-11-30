"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createAdminSession, destroyAdminSession, getAdmin } from "@/lib/admin-auth";
import { getAdminDb } from "@/lib/firebase-admin";
import { isValidRecipe } from "@/lib/glass";
import { rateLimit } from "@/lib/rate-limit";
import { slugify } from "@/lib/utils";

export interface LoginState { error?: string }
export type AdminResult = { ok: true; id: string } | { ok: false; error: string };

const LoginSchema = z.object({
  email: z.string().trim().email().max(120),
  password: z.string().min(1).max(200),
});

export async function adminLogin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000)) {
    return { error: "Terlalu banyak percobaan. Coba lagi 15 menit lagi." };
  }
  const parsed = LoginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: "Isi email dan password dengan benar." };

  const result = await createAdminSession(parsed.data.email, parsed.data.password);
  if (!result.ok) return { error: result.error };
  redirect("/admin");
}

export async function adminLogout(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin/login");
}

const Flag3 = z.union([z.literal(0), z.literal(1), z.literal(2)]);
const Price = z.number().int().min(0).max(1_000_000);

const ProductInputSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,60}$/).optional(),
  name: z.string().trim().min(2).max(60),
  description: z.string().trim().max(140),
  category: z.string().trim().max(40),
  categoryLabel: z.string().trim().min(2).max(40),
  cupPrice: Price,
  bottlePrice: Price,
  glass: z.string().refine(isValidRecipe, "Resep gelas tidak valid"),
  milk: z.boolean(),
  espresso: z.boolean(),
  foam: Flag3,
  sugar: Flag3,
  noBottle: z.boolean(),
  v60: z.boolean(),
  available: z.boolean(),
  sort: z.number().finite().optional(),
});

function revalidateMenu() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveProduct(input: unknown): Promise<AdminResult> {
  if (!(await getAdmin())) return { ok: false, error: "Sesi berakhir. Muat ulang dan login lagi." };
  const parsed = ProductInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Data tidak valid. Periksa nama, kategori, dan harga." };
  const d = parsed.data;

  const db = getAdminDb();
  const col = db.collection("products");
  const all = await col.get();
  const rows = all.docs.map((s) => {
    const x = s.data() as { category?: string; categoryLabel?: string; sort?: number };
    return { id: s.id, category: x.category ?? "", label: x.categoryLabel ?? "", sort: typeof x.sort === "number" ? x.sort : 0 };
  });

  // Kategori: pakai slug yang ada (label ikut yang sudah tersimpan), atau buat baru dari label.
  const slug = d.category || slugify(d.categoryLabel);
  if (!slug) return { ok: false, error: "Nama kategori tidak valid." };
  const sameCat = rows.filter((r) => r.category === slug && r.id !== d.id);
  const categoryLabel = sameCat[0]?.label || d.categoryLabel;

  // ID: tetap untuk item lama; item baru dari nama, dijamin unik.
  let id = d.id;
  if (id) {
    if (!rows.some((r) => r.id === id)) return { ok: false, error: "Item tidak ditemukan." };
  } else {
    const base = slugify(d.name) || "item";
    id = base;
    for (let n = 2; rows.some((r) => r.id === id); n++) id = `${base}-${n}`;
  }

  // Urutan: item baru di akhir kategorinya (atau di akhir menu bila kategori baru).
  const current = rows.find((r) => r.id === d.id);
  const sort =
    d.sort ??
    current?.sort ??
    (sameCat.length > 0 ? Math.max(...sameCat.map((r) => r.sort)) + 0.001 : Math.max(0, ...rows.map((r) => r.sort)) + 1);

  const flat = d.glass === "" || d.noBottle;
  await col.doc(id).set({
    name: d.name,
    description: d.description,
    category: slug,
    categoryLabel,
    cupPrice: d.cupPrice,
    bottlePrice: flat ? d.cupPrice : d.bottlePrice,
    glass: d.glass,
    milk: d.milk,
    espresso: d.espresso,
    foam: d.foam,
    sugar: d.sugar,
    noBottle: d.noBottle,
    v60: d.v60,
    available: d.available,
    sort,
    updatedAt: new Date(),
  });
  revalidateMenu();
  return { ok: true, id };
}

export async function setAvailable(id: string, available: boolean): Promise<AdminResult> {
  if (!(await getAdmin())) return { ok: false, error: "Sesi berakhir. Muat ulang dan login lagi." };
  if (!/^[a-z0-9-]{1,60}$/.test(id) || typeof available !== "boolean") return { ok: false, error: "Permintaan tidak valid." };
  const ref = getAdminDb().collection("products").doc(id);
  if (!(await ref.get()).exists) return { ok: false, error: "Item tidak ditemukan." };
  await ref.update({ available, updatedAt: new Date() });
  revalidateMenu();
  return { ok: true, id };
}

export async function deleteProduct(id: string): Promise<AdminResult> {
  if (!(await getAdmin())) return { ok: false, error: "Sesi berakhir. Muat ulang dan login lagi." };
  if (!/^[a-z0-9-]{1,60}$/.test(id)) return { ok: false, error: "Permintaan tidak valid." };
  await getAdminDb().collection("products").doc(id).delete();
  revalidateMenu();
  return { ok: true, id };
}
