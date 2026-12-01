import { notFound } from "next/navigation";
import { products } from "@/features/products/mock-data";
import { AdminProductForm } from "@/features/admin/admin-product-form";

export default async function EditAdminProductPage({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  const product=products.find((item)=>item.id===id);
  if(!product) notFound();
  return <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-12"><p className="text-xs text-muted">Product management</p><h1 className="mt-1 font-[family-name:var(--font-red-hat)] text-[32px] font-semibold">Edit product</h1><AdminProductForm product={product}/></section>;
}
