import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin-auth";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="mx-auto grid min-h-dvh max-w-sm place-items-center px-5">
      <div className="w-full rounded-xl border border-ink/10 bg-white p-6">
        <h1 className="font-display text-2xl">Admin Menu</h1>
        <p className="mb-5 mt-1 text-sm text-muted">Masuk dengan akun admin Abby’s Coffee.</p>
        <LoginForm />
      </div>
    </main>
  );
}
