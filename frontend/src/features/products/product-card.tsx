"use client";

import Link from "next/link";
import type { Product } from "@/features/types";
import { useCart } from "@/features/cart/cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="group h-full bg-white border border-[#c4c6cf] rounded-md overflow-hidden flex flex-col hover:border-[#74777f] transition-colors">
      <Link href={`/products/${product.slug}`} className="aspect-[4/5] w-full bg-well overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform" />
      </Link>
      <div className="p-4 flex flex-col gap-4 flex-1 justify-between">
        <Link href={`/products/${product.slug}`}>
          <div className="flex items-start justify-between gap-2">
            <div><h3 className="font-semibold">{product.name}</h3><p className="mt-1 text-sm text-muted">{product.material}</p></div>
            <span className="tabular shrink-0">${product.price.toFixed(2)}</span>
          </div>
        </Link>
        <button type="button" disabled={!product.inStock} onClick={() => add(product)} className="h-10 inline-flex items-center justify-center rounded border border-[#c4c6cf] text-sm font-medium hover:bg-navy hover:text-white hover:border-navy disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-ink transition-colors">
          {product.inStock ? "Add to cart" : "Out of stock"}
        </button>
      </div>
    </article>
  );
}
