import { products } from "@/features/products/mock-data";
import { ProductCard } from "@/features/products/product-card";

export default function ProductsPage() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="mb-8"><p className="text-xs font-medium uppercase tracking-wider text-muted">Permanent collection</p><h1 className="mt-2 font-[family-name:var(--font-red-hat)] text-[32px] md:text-[36px] font-semibold">All products</h1></div>
      {products.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <p className="text-muted">No products are available.</p>}
    </section>
  );
}
