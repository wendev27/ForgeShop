"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useCart } from "@/features/cart/cart-context";
import { Input, EmptyState } from "@/components/ui/primitives";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const required = ["name","email","address","city","postal"];
    if (required.some((name) => !String(data.get(name) || "").trim())) { setError("Complete all customer and shipping fields."); return; }
    setError(""); setConfirmed(true); clear();
  }
  if (!items.length && !confirmed) return <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12"><EmptyState title="Nothing to check out"><Link href="/products" className="text-navy font-medium">Add products to your cart</Link></EmptyState></section>;
  if (confirmed) return <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-16"><div className="max-w-xl border border-[#c4c6cf] rounded-md bg-white p-8"><BadgeText /><h1 className="mt-4 font-[family-name:var(--font-red-hat)] text-[32px] font-semibold">Order confirmed</h1><p className="mt-3 text-muted">This was a mock checkout. No payment was processed and no personal information was sent or stored.</p><div className="mt-6 flex flex-col sm:flex-row gap-3"><Link href="/orders" className="h-11 inline-flex items-center justify-center px-5 rounded bg-navy text-white text-sm font-medium">View orders</Link><Link href="/products" className="h-11 inline-flex items-center justify-center px-5 rounded border border-[#c4c6cf] text-sm font-medium">Continue shopping</Link></div></div></section>;
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
      <h1 className="font-[family-name:var(--font-red-hat)] text-[32px] md:text-[36px] font-semibold">Checkout</h1>
      <p className="mt-2 text-sm text-muted">Mock checkout—do not enter real payment or sensitive information.</p>
      <form onSubmit={submit} noValidate className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-8">
          <fieldset><legend className="text-lg font-semibold">Customer information</legend><div className="mt-4 grid sm:grid-cols-2 gap-4"><Field name="name" label="Full name" /><Field name="email" label="Email" type="email" /></div></fieldset>
          <fieldset><legend className="text-lg font-semibold">Shipping address</legend><div className="mt-4 grid sm:grid-cols-2 gap-4"><div className="sm:col-span-2"><Field name="address" label="Street address" /></div><Field name="city" label="City" /><Field name="postal" label="Postal code" /></div></fieldset>
          {error && <p role="alert" className="text-sm text-error">{error}</p>}
        </div>
        <aside className="h-fit border border-[#c4c6cf] rounded-md bg-white p-6"><h2 className="font-[family-name:var(--font-red-hat)] text-xl font-semibold">Order summary</h2><div className="mt-5 space-y-3">{items.map(({product,quantity}) => <div key={product.id} className="flex justify-between gap-4 text-sm"><span>{product.name} × {quantity}</span><span className="tabular">${(product.price*quantity).toFixed(2)}</span></div>)}</div><div className="mt-5 flex justify-between border-t border-[#c4c6cf] pt-4 font-semibold"><span>Total</span><span className="tabular">${subtotal.toFixed(2)}</span></div><button className="mt-6 h-11 w-full rounded bg-navy text-white text-sm font-medium">Place mock order</button></aside>
      </form>
    </section>
  );
}

function Field({name,label,type="text"}:{name:string;label:string;type?:string}) {
  return <div><label htmlFor={name} className="block mb-2 text-sm font-medium">{label}</label><Input id={name} name={name} type={type} /></div>;
}

function BadgeText() {
  return <span className="inline-flex rounded-full bg-[#e4f1e9] px-3 py-1 text-xs font-medium text-success">Confirmed</span>;
}
