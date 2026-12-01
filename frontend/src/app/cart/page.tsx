"use client";

import Link from "next/link";
import { useCart } from "@/features/cart/cart-context";
import { EmptyState } from "@/components/ui/primitives";

export default function CartPage() {
  const { items, subtotal, setQuantity, remove } = useCart();
  if (!items.length) return <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16"><EmptyState title="Your cart is empty"><Link href="/products" className="text-navy font-medium">Explore products</Link></EmptyState></section>;
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
      <h1 className="font-[family-name:var(--font-red-hat)] text-[32px] md:text-[36px] font-semibold">Shopping cart</h1>
      <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="divide-y divide-[#c4c6cf] border-y border-[#c4c6cf]">
          {items.map(({ product, quantity }) => (
            <article key={product.id} className="py-5 grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr_auto] gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} className="w-24 sm:w-[120px] aspect-[4/5] object-cover rounded border border-[#c4c6cf] bg-well" />
              <div><Link href={`/products/${product.slug}`} className="font-semibold">{product.name}</Link><p className="mt-1 text-sm text-muted">{product.material}</p><p className="mt-3 sm:hidden tabular">${(product.price * quantity).toFixed(2)}</p></div>
              <div className="col-start-2 sm:col-start-auto flex items-end sm:items-center justify-between sm:justify-end gap-4">
                <div className="h-10 inline-grid grid-cols-[40px_44px_40px] border border-[#74777f] rounded overflow-hidden"><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity - 1)}>−</button><output className="inline-flex items-center justify-center tabular border-x border-[#c4c6cf]">{quantity}</output><button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity + 1)}>+</button></div>
                <p className="hidden sm:block w-24 text-right tabular">${(product.price * quantity).toFixed(2)}</p>
                <button type="button" onClick={() => remove(product.id)} className="text-sm text-error underline">Remove</button>
              </div>
            </article>
          ))}
        </div>
        <aside className="h-fit border border-[#c4c6cf] rounded-md bg-white p-6"><h2 className="font-[family-name:var(--font-red-hat)] text-xl font-semibold">Order summary</h2><dl className="mt-5 space-y-3 text-sm"><div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular">${subtotal.toFixed(2)}</dd></div><div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>Calculated at checkout</dd></div><div className="flex justify-between border-t border-[#c4c6cf] pt-4 font-semibold"><dt>Estimated total</dt><dd className="tabular">${subtotal.toFixed(2)}</dd></div></dl><Link href="/checkout" className="mt-6 h-11 w-full inline-flex items-center justify-center rounded bg-navy text-white text-sm font-medium">Proceed to checkout</Link></aside>
      </div>
    </section>
  );
}
