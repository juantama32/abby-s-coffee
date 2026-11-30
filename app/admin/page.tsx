import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin-auth";
import { getAllProductsAdmin } from "@/lib/products";
import { AdminMenu } from "@/components/admin/AdminMenu";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  let products: Product[] = [];
  let loadError = "";
  try {
    products = await getAllProductsAdmin();
  } catch (err) {
    console.error("[admin] gagal memuat produk:", err);
    loadError = "Gagal memuat menu dari Firestore. Periksa konfigurasi Firebase, lalu muat ulang.";
  }
  return <AdminMenu products={products} email={admin.email} loadError={loadError} />;
}
