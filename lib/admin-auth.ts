import "server-only";
import { cookies } from "next/headers";
import { getAdminAuth, isFirebaseConfigured } from "./firebase-admin";

export const SESSION_COOKIE = "abbys_admin";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const LOGIN_FAILED = "Email atau password salah, atau akun ini bukan admin.";

/** UID admin yang diizinkan (Firebase Console → Authentication → Users → User UID). */
function allowedUids(): Set<string> {
  return new Set(
    (process.env.ADMIN_UIDS ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  );
}

export type SessionResult = { ok: true } | { ok: false; error: string };

/** Login email+password via Firebase Auth, lalu tukar dengan session cookie httpOnly. */
export async function createAdminSession(email: string, password: string): Promise<SessionResult> {
  const apiKey = process.env.FIREBASE_WEB_API_KEY;
  const allowed = allowedUids();
  if (!apiKey || allowed.size === 0 || !isFirebaseConfigured()) {
    return { ok: false, error: "Login admin belum dikonfigurasi di server." };
  }

  let idToken: string | undefined;
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, returnSecureToken: true }),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      },
    );
    if (!res.ok) return { ok: false, error: LOGIN_FAILED };
    const data = (await res.json()) as { idToken?: string };
    idToken = data.idToken;
  } catch {
    return { ok: false, error: "Tidak bisa menghubungi layanan login. Coba lagi." };
  }
  if (!idToken) return { ok: false, error: LOGIN_FAILED };

  try {
    const auth = getAdminAuth();
    const decoded = await auth.verifyIdToken(idToken);
    if (!allowed.has(decoded.uid)) return { ok: false, error: LOGIN_FAILED };
    const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn: SESSION_MS });
    (await cookies()).set(SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MS / 1000,
    });
    return { ok: true };
  } catch (err) {
    console.error("[admin-auth] gagal membuat sesi:", err);
    return { ok: false, error: "Gagal membuat sesi. Coba lagi." };
  }
}

export interface AdminUser { uid: string; email: string }

/** Admin saat ini, atau null. Cek ulang di SETIAP halaman dan action admin (cookie dicabut = langsung ditolak). */
export async function getAdmin(): Promise<AdminUser | null> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value || !isFirebaseConfigured()) return null;
  try {
    const decoded = await getAdminAuth().verifySessionCookie(value, true);
    if (!allowedUids().has(decoded.uid)) return null;
    return { uid: decoded.uid, email: decoded.email ?? "" };
  } catch {
    return null;
  }
}

export async function destroyAdminSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}
