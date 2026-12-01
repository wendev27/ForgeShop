"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/features/cart/cart-context";

export function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 text-ink rounded-sm">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-navy shrink-0">
        <rect x="2" y="4" width="20" height="4" rx="1" fill="currentColor" />
        <rect x="2" y="10" width="13" height="4" rx="1" fill="currentColor" />
        <rect x="2" y="16" width="7" height="4" rx="1" fill="currentColor" />
      </svg>
      <span className="font-[family-name:var(--font-red-hat)] text-xl font-medium tracking-tight">ForgeShop</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <>
      <div className="bg-navy text-white py-2 px-4 text-center text-xs">Thoughtfully selected essentials. Simple. Reliable.</div>
      <header className="sticky top-0 z-30 bg-canvas border-b border-[#c4c6cf]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
          <button type="button" aria-label="Toggle navigation menu" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="md:hidden w-10 h-10 inline-flex items-center justify-center border border-[#c4c6cf] rounded bg-white">
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
          <Brand />
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm border-b-2 border-navy py-1">Home</Link>
            <Link href="/products" className="text-sm text-muted hover:text-ink">Shop</Link>
            <Link href="/orders" className="text-sm text-muted hover:text-ink">Orders</Link>
            <Link href="/admin/products" className="text-sm text-muted hover:text-ink">Admin</Link>
          </nav>
          <Link href="/cart" aria-label={`Shopping cart, ${count} items`} className="relative h-10 px-3 inline-flex items-center gap-2 border border-[#c4c6cf] rounded bg-white">
            <span aria-hidden="true">Bag</span>
            <span className="min-w-5 h-5 px-1.5 inline-flex items-center justify-center rounded-full bg-navy text-white text-xs tabular">{count}</span>
          </Link>
        </div>
        {open && (
          <nav aria-label="Mobile navigation" className="md:hidden border-t border-[#c4c6cf] bg-white px-4 py-2 flex flex-col">
            <Link href="/" onClick={() => setOpen(false)} className="py-3 border-b border-[#efedf1]">Home</Link>
            <Link href="/products" onClick={() => setOpen(false)} className="py-3 border-b border-[#efedf1]">Shop</Link>
            <Link href="/orders" onClick={() => setOpen(false)} className="py-3 border-b border-[#efedf1]">Orders</Link>
            <Link href="/admin/products" onClick={() => setOpen(false)} className="py-3">Admin</Link>
          </nav>
        )}
      </header>
    </>
  );
}
