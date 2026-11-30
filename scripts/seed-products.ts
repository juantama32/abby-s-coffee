import { getAdminDb } from "../lib/firebase-admin";
import { MENU } from "./menu-data";

/** Mengisi data awal. Dokumen yang sudah ada TIDAK ditimpa, jadi aman dijalankan ulang. */
async function main() {
  const db = getAdminDb();
  const refs = MENU.map((p) => db.collection("products").doc(p.id));
  const snaps = await db.getAll(...refs);
  const batch = db.batch();
  let added = 0;
  snaps.forEach((snap, i) => {
    if (snap.exists) return;
    const data: Partial<(typeof MENU)[number]> = { ...MENU[i] };
    delete data.id;
    batch.set(refs[i], { ...data, updatedAt: new Date() });
    added++;
  });
  if (added > 0) await batch.commit();
  console.log(`✓ ${added} produk ditambahkan, ${MENU.length - added} sudah ada (tidak diubah).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
