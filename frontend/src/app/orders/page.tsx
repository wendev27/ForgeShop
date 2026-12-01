import Link from "next/link";
import { orders } from "@/features/orders/mock-data";
import { Badge, EmptyState } from "@/components/ui/primitives";

export default function OrdersPage() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
      <h1 className="font-[family-name:var(--font-red-hat)] text-[32px] md:text-[36px] font-semibold">Order history</h1>
      {orders.length ? <div className="mt-8 divide-y divide-[#c4c6cf] border-y border-[#c4c6cf]">{orders.map((order) => <Link key={order.id} href={`/orders/${order.id}`} className="py-5 grid sm:grid-cols-[1fr_160px_120px] gap-4 items-center"><div><p className="font-semibold tabular">{order.number}</p><p className="mt-1 text-sm text-muted">{new Date(order.date).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}</p></div><Badge tone={order.status==="Delivered"?"success":order.status==="Shipped"? "neutral":"warning"}>{order.status}</Badge><p className="tabular sm:text-right font-semibold">${order.total.toFixed(2)}</p></Link>)}</div> : <div className="mt-8"><EmptyState title="No orders yet"><Link href="/products" className="text-navy font-medium">Explore products</Link></EmptyState></div>}
    </section>
  );
}
