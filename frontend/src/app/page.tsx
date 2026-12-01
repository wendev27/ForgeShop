import Link from "next/link";
import { products } from "@/features/products/mock-data";
import { ProductCard } from "@/features/products/product-card";

export default function Home() {
  return (
    <>
      <section className="border-b border-[#c4c6cf]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-20 lg:py-24 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <h1 className="font-[family-name:var(--font-red-hat)] text-[32px] sm:text-[52px] leading-[38px] sm:leading-[58px] font-semibold tracking-tight text-balance">Everyday essentials. Built to last.</h1>
            <p className="text-base md:text-[17px] leading-7 text-muted max-w-xl">A focused collection of desk tools, stoneware, and daily carry goods—crafted from honest materials for quiet, reliable use.</p>
            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3">
              <Link href="/products" className="h-12 inline-flex items-center justify-center px-6 rounded bg-navy text-white text-sm font-medium">Explore products</Link>
              <Link href="#brand-story" className="h-12 inline-flex items-center justify-center px-6 rounded border border-[#c4c6cf] bg-white text-sm font-medium">Discover ForgeShop</Link>
            </div>
          </div>
          <div className="lg:col-span-7 rounded-md overflow-hidden border border-[#c4c6cf] bg-well aspect-[4/3]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDp_gb1SoYCGgFJ55snudh7nV0O-wdFDStjqe43lmikR47wfJHoRMQ_iykL0QhV0r6X3tiBlNLsbIDNqeJ9LKRvXB5J5hX-vu6tgEIQPBVH6Q28zKXM6GSzzlSN3cuNz7XXUhELswkkU13f1xPrFZMyTdYjrS0SSMvA1W_CAd6ksBJp-sK9k3jSDJQbDODHnkwWN0ryUoLNEJHL5uZIZdDsDd6256cePWJXxFlp3dxBlWpNfBvNbuZSUA" alt="Curated ForgeShop desk essentials on pale stone" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section id="featured-products" className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div><h2 className="font-[family-name:var(--font-red-hat)] text-[26px] md:text-[36px] leading-tight font-semibold">Featured products</h2><p className="mt-2 text-sm text-muted">Four core pieces from our permanent collection.</p></div>
          <Link href="/products" className="hidden sm:inline text-sm font-medium text-navy">View full catalog →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{products.slice(0,4).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section id="brand-story" className="border-y border-[#c4c6cf]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-20 grid lg:grid-cols-2 gap-8 items-center">
          <div className="rounded-md overflow-hidden border border-[#c4c6cf] aspect-[4/3] bg-well">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBjch-0OUNpJDrRwIwWALecHqFpxz9hHDYWmVxGNtAJWzz1y-sARvJ4WvHDMnpHWmK-Btv7CsPrkJntnCSvA7wn60y2YKXV8viKSeCHvUlgcsYLhuvJZf04WP2NEnHEnyNs3LaaQGb2GT2aJlcHjW_3fBPu-rQy4XDr7MG69vhqafqkCvriYHmhzsNz_XT2uqToU1zHhsipQDHICoCEuUJzavKWUM6njIlEoWh451uynIuBz_QGocxUETQ5KDQ" alt="ForgeShop materials and prototypes in the studio" className="w-full h-full object-cover" />
          </div>
          <div className="lg:px-8"><p className="text-xs font-medium uppercase tracking-wider text-muted">Our approach</p><h2 className="mt-3 font-[family-name:var(--font-red-hat)] text-[32px] md:text-[36px] font-semibold">Fewer objects. Better choices.</h2><p className="mt-5 text-base leading-7 text-muted">We choose useful forms, honest materials, and restrained finishes. The collection is small by design, making room for objects that earn a place in daily life.</p></div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-20 grid sm:grid-cols-3 gap-8">
        {[["Thoughtfully selected products","Durable materials and practical forms."],["Simple shopping experience","Clear information and easy returns."],["Secure mock checkout","No real payment details are collected."]].map(([title, text]) => <div key={title} className="border-t border-navy pt-5"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-muted">{text}</p></div>)}
      </section>
    </>
  );
}
