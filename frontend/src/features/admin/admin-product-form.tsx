"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/features/types";
import { products } from "@/features/products/mock-data";
import { Input, Select } from "@/components/ui/primitives";

export function AdminProductForm({product}:{product?:Product}) {
  const router=useRouter();
  const [error,setError]=useState("");
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const name=String(data.get("name")||"").trim();
    const price=Number(data.get("price"));
    const material=String(data.get("material")||"").trim();
    if(!name||!material||!Number.isFinite(price)||price<=0){setError("Name, material, and a positive price are required.");return;}
    setError("");
    const slug=product?.slug||name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
    const next:Product={id:product?.id||`p${Date.now()}`,slug,name,price,material,category:String(data.get("category")) as Product["category"],description:String(data.get("description")||"").trim(),image:product?.image||"https://lh3.googleusercontent.com/aida/ALJJyrCwLrGlVHSdaL7zD1hArFxjocvkQ51t5aISpFiXX7zmNopr5MmDh3eQsYtBQVU_YQbJRSDziOw_J7UOYFnS7OwXblNw00t2hzf64-VqwltYua-KQ81jWtaJi1w3Zlnlz8Pzp7vv4fyWmpBBD-tUu9le2uh8hmXzdzyXJIxLgHw7tY5Vwx1Mqulhzbf15xvGWgkKid6uilcwsjbF8OMn2wlpDoRM7wvP09lGmefuWBZCYSbTwc-uXVS-ETnm",inStock:data.get("inStock")==="true"};
    if(product){const index=products.findIndex((item)=>item.id===product.id);if(index>=0)products[index]=next;}else{products.push(next);}
    router.push("/admin/products");
  }
  return (
    <form onSubmit={submit} noValidate className="mt-8 max-w-2xl space-y-5">
      <div><label htmlFor="name" className="block mb-2 text-sm font-medium">Product name</label><Input id="name" name="name" defaultValue={product?.name}/></div>
      <div className="grid sm:grid-cols-2 gap-4"><div><label htmlFor="price" className="block mb-2 text-sm font-medium">Price</label><Input id="price" name="price" type="number" min="0" step="0.01" defaultValue={product?.price}/></div><div><label htmlFor="category" className="block mb-2 text-sm font-medium">Category</label><Select id="category" name="category" defaultValue={product?.category||"Desk"}><option>Desk</option><option>Carry</option><option>Kitchen</option></Select></div></div>
      <div><label htmlFor="material" className="block mb-2 text-sm font-medium">Material</label><Input id="material" name="material" defaultValue={product?.material}/></div>
      <div><label htmlFor="description" className="block mb-2 text-sm font-medium">Description</label><textarea id="description" name="description" defaultValue={product?.description} rows={5} className="w-full rounded border border-[#74777f] bg-white px-3 py-2 text-sm"/></div>
      <div><label htmlFor="inStock" className="block mb-2 text-sm font-medium">Availability</label><Select id="inStock" name="inStock" defaultValue={product ? String(product.inStock) : "true"}><option value="true">In stock</option><option value="false">Unavailable</option></Select></div>
      {error&&<p role="alert" className="text-sm text-error">{error}</p>}
      <div className="flex gap-3"><button className="h-11 rounded bg-navy px-5 text-white text-sm font-medium">{product?"Save changes":"Create product"}</button><button type="button" onClick={()=>router.push("/admin/products")} className="h-11 rounded border border-[#c4c6cf] px-5 text-sm">Cancel</button></div>
    </form>
  );
}
