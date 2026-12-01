"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/primitives";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    if (!email.includes("@") || password.length < 6) { setError("Enter a valid email and a password of at least 6 characters."); return; }
    setError(""); setLoading(true); window.setTimeout(() => setLoading(false), 600);
  }
  return (
    <section className="min-h-[620px] px-4 py-12 md:py-16 flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="font-[family-name:var(--font-red-hat)] text-[32px] font-semibold">Log in</h1>
        <p className="mt-2 text-sm text-muted">This demo uses mock authentication only.</p>
        <form onSubmit={submit} noValidate className="mt-8 space-y-5">
          <div><label htmlFor="email" className="block mb-2 text-sm font-medium">Email</label><Input id="email" name="email" type="email" autoComplete="email" required /></div>
          <div><label htmlFor="password" className="block mb-2 text-sm font-medium">Password</label><Input id="password" name="password" type="password" autoComplete="current-password" required /></div>
          {error && <p role="alert" className="text-sm text-error">{error}</p>}
          <button disabled={loading} className="h-11 w-full rounded bg-navy text-white text-sm font-medium disabled:opacity-50">{loading ? "Signing in…" : "Log in"}</button>
        </form>
        <p className="mt-6 text-sm text-muted">New to ForgeShop? <Link href="/register" className="text-navy font-medium">Create an account</Link></p>
      </div>
    </section>
  );
}
