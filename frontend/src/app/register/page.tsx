"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/primitives";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    const confirm = String(data.get("confirm") || "");
    if (!email.includes("@")) { setError("Enter a valid email address."); return; }
    if (password.length < 6) { setError("Password must contain at least 6 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }
    setError(""); setLoading(true); window.setTimeout(() => setLoading(false), 600);
  }
  return (
    <section className="min-h-[620px] px-4 py-12 md:py-16 flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="font-[family-name:var(--font-red-hat)] text-[32px] font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-muted">Mock registration—no credentials are sent or stored.</p>
        <form onSubmit={submit} noValidate className="mt-8 space-y-5">
          <div><label htmlFor="email" className="block mb-2 text-sm font-medium">Email</label><Input id="email" name="email" type="email" autoComplete="email" required /></div>
          <div><label htmlFor="password" className="block mb-2 text-sm font-medium">Password</label><Input id="password" name="password" type="password" autoComplete="new-password" required /></div>
          <div><label htmlFor="confirm" className="block mb-2 text-sm font-medium">Confirm password</label><Input id="confirm" name="confirm" type="password" autoComplete="new-password" required /></div>
          {error && <p role="alert" className="text-sm text-error">{error}</p>}
          <button disabled={loading} className="h-11 w-full rounded bg-navy text-white text-sm font-medium disabled:opacity-50">{loading ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="mt-6 text-sm text-muted">Already have an account? <Link href="/login" className="text-navy font-medium">Log in</Link></p>
      </div>
    </section>
  );
}
