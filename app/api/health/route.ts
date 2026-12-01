import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb, isFirebaseConfigured } from "@/lib/firebase-admin";

export const dynamic = "force-dynamic";

/**
 * Diagnosa koneksi Firebase di Vercel.
 * Buka: /api/health?token=<salah satu ADMIN_UIDS>
 * HAPUS file ini setelah masalah selesai.
 */
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  const allowed = (process.env.ADMIN_UIDS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!token || !allowed.includes(token)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const raw = process.env.FIREBASE_ADMIN_PRIVATE_KEY ?? "";
  const report: Record<string, unknown> = {
    env: {
      projectId: Boolean(process.env.FIREBASE_ADMIN_PROJECT_ID),
      clientEmail: Boolean(process.env.FIREBASE_ADMIN_CLIENT_EMAIL),
      privateKey: Boolean(raw),
      webApiKey: Boolean(process.env.FIREBASE_WEB_API_KEY),
      adminUids: allowed.length,
      keyStartsWithQuote: raw.trim().startsWith('"'),
      keyHasLiteralBackslashN: raw.includes("\\n"),
      keyHasRealNewline: raw.includes("\n"),
      configured: isFirebaseConfigured(),
    },
  };

  const step = async (name: string, fn: () => Promise<unknown>) => {
    try {
      report[name] = { ok: true, detail: await fn() };
    } catch (e) {
      const err = e as { code?: unknown; message?: string };
      report[name] = { ok: false, code: err.code ?? null, message: String(err.message ?? e).slice(0, 300) };
    }
  };

  await step("firestoreRead", async () => {
    const snap = await getAdminDb().collection("products").limit(1).get();
    return { productsFound: snap.size };
  });
  await step("firestoreWrite", async () => {
    await getAdminDb().collection("_health").doc("ping").set({ at: new Date() });
    return "ok";
  });
  await step("authAdmin", async () => {
    await getAdminAuth().getUser(allowed[0]);
    return "ok";
  });

  return NextResponse.json(report);
}
