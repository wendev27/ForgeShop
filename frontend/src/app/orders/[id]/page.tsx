import { notFound } from "next/navigation";
import { orders } from "@/features/orders/mock-data";
import { Badge } from "@/components/ui/primitives";

export default async function OrderDetailPage({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  const order=orders.find((item)=>item.id===id);
  if(!order) notFound();
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
      <p className="text-xs uppercase tracking-wider text-muted">Order details</p><h1 className="mt-2 font-[family-name:var(--font-red-hat)] text-[32px] font-semibold tabular">{order.number}</h1>
      <div className="mt-6 flex items-center gap-4"><Badge tone={order.status==="Delivered"?"success":"warning"}>{order.status}</Badge><p className="text-sm text-muted">{new Date(order.date).toLocaleDateString()}</p></div>
      <div className="mt-8 divide-y divide-[#c4c6cf] border-y border-[#c4c6cf]">
        {order.items.map(({ product, quantity }) => (
          <article key={product.id} className="py-5 grid grid-cols-[96px_1fr_auto] gap-4 items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name} className="w-24 aspect-[4/5] object-cover rounded border border-[#c4c6cf]" />
            <div>
              <h2 className="font-semibold">{product.name}</h2>
              <p className="mt-1 text-sm text-muted">Quantity {quantity}</p>
            </div>
            <p className="tabular">${(product.price * quantity).toFixed(2)}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex justify-end"><dl className="w-full max-w-xs flex justify-between border-t border-[#c4c6cf] pt-4 font-semibold"><dt>Total</dt><dd className="tabular">${order.total.toFixed(2)}</dd></dl></div>
    </section>
  );
}
