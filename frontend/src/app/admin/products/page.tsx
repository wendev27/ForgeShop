"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { products } from "@/features/products/mock-data";
import { Badge, EmptyState } from "@/components/ui/primitives";

export default function AdminProductsPage() {
  const [refresh,setRefresh]=useState(0);
  const router=useRouter();
  function remove(id:string,name:string) {
    if(!window.confirm(`Delete ${name}?`))return;
    const index=products.findIndex((product)=>product.id===id);
    if(index>=0)products.splice(index,1);
    setRefresh((value)=>value+1);
  }
  void refresh;
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-12">
      <div className="flex items-end justify-between gap-4"><div><p className="text-xs text-muted">Local frontend data</p><h1 className="mt-1 font-[family-name:var(--font-red-hat)] text-[32px] font-semibold">Products</h1></div><Link href="/admin/products/new" className="h-11 inline-flex items-center justify-center rounded bg-navy px-5 text-white text-sm font-medium">Add product</Link></div>
      {products.length?<div className="mt-8 overflow-x-auto border-y border-[#c4c6cf]"><table className="w-full min-w-[680px] text-sm"><thead className="bg-well text-left"><tr><th className="p-3">Product</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Status</th><th className="p-3 text-right">Actions</th></tr></thead><tbody>{products.map((product)=><tr key={product.id} className="border-t border-[#c4c6cf]"><td className="p-3 font-medium">{product.name}</td><td className="p-3 text-muted">{product.category}</td><td className="p-3 tabular">${product.price.toFixed(2)}</td><td className="p-3"><Badge tone={product.inStock?"success":"warning"}>{product.inStock?"In stock":"Unavailable"}</Badge></td><td className="p-3"><div className="flex justify-end gap-3"><button type="button" onClick={()=>router.push(`/admin/products/${product.id}`)} className="underline">Edit</button><button type="button" onClick={()=>remove(product.id,product.name)} className="text-error underline">Delete</button></div></td></tr>)}</tbody></table></div>:<div className="mt-8"><EmptyState title="No products"><Link href="/admin/products/new" className="text-navy font-medium">Create your first product</Link></EmptyState></div>}
    </section>
  );
}
