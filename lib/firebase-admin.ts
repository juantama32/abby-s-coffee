import { getApps, initializeApp, cert, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

/** Buang spasi & tanda kutip yang sering ikut tersimpan saat env di-paste ke Vercel. */
function clean(v: string | undefined): string {
  return (v ?? "").trim().replace(/^["']+|["']+$/g, "").trim();
}

/** Private key: terima format `\n` literal, baris baru asli, maupun yang masih berkutip. */
function cleanPrivateKey(v: string | undefined): string {
  return clean(v).replace(/\\n/g, "\n");
}

export function isFirebaseConfigured(): boolean {
  return Boolean(
    clean(process.env.FIREBASE_ADMIN_PROJECT_ID) &&
      clean(process.env.FIREBASE_ADMIN_CLIENT_EMAIL) &&
      clean(process.env.FIREBASE_ADMIN_PRIVATE_KEY),
  );
}

function getAdminApp(): App {
  const existing = getApps()[0];
  if (existing) return existing;
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase Admin belum dikonfigurasi. Isi environment variable.");
  }
  return initializeApp({
    credential: cert({
      projectId: clean(process.env.FIREBASE_ADMIN_PROJECT_ID),
      clientEmail: clean(process.env.FIREBASE_ADMIN_CLIENT_EMAIL),
      privateKey: cleanPrivateKey(process.env.FIREBASE_ADMIN_PRIVATE_KEY),
    }),
  });
}

let db: Firestore | undefined;
export function getAdminDb(): Firestore {
  if (!db) {
    const instance = getFirestore(getAdminApp());
    try {
      // Cegah error "Cannot use undefined as a Firestore value". Hanya boleh dipanggil sekali per instance.
      instance.settings({ ignoreUndefinedProperties: true });
    } catch {
      /* sudah diinisialisasi oleh modul lain, aman diabaikan */
    }
    db = instance;
  }
  return db;
}

export function getAdminAuth(): Auth {
  return getAuth(getAdminApp());
}
