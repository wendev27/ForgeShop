"use client";

import { useState } from "react";
import type { Product } from "@/features/types";
import { useCart } from "@/features/cart/cart-context";
import { Badge } from "@/components/ui/primitives";

export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { add } = useCart();
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="w-full aspect-[4/5] object-cover border border-[#c4c6cf] rounded-md bg-well" />
      </div>
      <div className="lg:col-span-5 lg:py-4">
        <p className="text-xs uppercase tracking-wider text-muted">{product.category}</p>
        <h1 className="mt-3 font-[family-name:var(--font-red-hat)] text-[32px] md:text-[36px] font-semibold">{product.name}</h1>
        <p className="mt-3 text-xl tabular">${product.price.toFixed(2)}</p>
        <p className="mt-6 text-base leading-7 text-muted">{product.description}</p>
        <dl className="mt-6 border-y border-[#c4c6cf] py-4 grid grid-cols-[120px_1fr] gap-3 text-sm"><dt className="text-muted">Material</dt><dd>{product.material}</dd><dt className="text-muted">Availability</dt><dd><Badge tone={product.inStock ? "success" : "warning"}>{product.inStock ? "In stock" : "Unavailable"}</Badge></dd></dl>
        <div className="mt-6 flex gap-3">
          <div className="h-11 inline-grid grid-cols-[44px_52px_44px] border border-[#74777f] rounded overflow-hidden">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
            <output className="inline-flex items-center justify-center tabular border-x border-[#c4c6cf]">{quantity}</output>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}>+</button>
          </div>
          <button type="button" disabled={!product.inStock} onClick={() => add(product, quantity)} className="h-11 flex-1 rounded border border-navy bg-navy text-white text-sm font-medium disabled:opacity-50">Add to cart</button>
        </div>
      </div>
    </section>
  );
}
