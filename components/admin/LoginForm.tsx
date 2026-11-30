"use client";

import { useActionState } from "react";
import { adminLogin, type LoginState } from "@/app/actions/admin";
import { btn } from "@/lib/ui";

const input = "min-h-11 w-full rounded-lg border border-ink/20 bg-white px-3 text-base";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(adminLogin, {});
  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-semibold">
        Email
        <input name="email" type="email" autoComplete="username" required className={`${input} mt-1 font-normal`} />
      </label>
      <label className="block text-sm font-semibold">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={`${input} mt-1 font-normal`} />
      </label>
      {state.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${btn.primary} w-full`}>
        {pending ? "Masuk…" : "Masuk"}
      </button>
    </form>
  );
}
