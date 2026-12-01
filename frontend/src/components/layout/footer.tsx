import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#c4c6cf] bg-canvas px-4 md:px-6 py-10 md:py-12">
      <div className="max-w-[1280px] mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="font-[family-name:var(--font-red-hat)] text-xl font-medium">ForgeShop</h2>
          <p className="mt-3 text-sm text-muted max-w-xs">Everyday essentials, selected with care and built for repeated use.</p>
        </div>
        <div><h3 className="text-sm font-semibold">Shop</h3><div className="mt-3 flex flex-col gap-2 text-sm text-muted"><Link href="/products">All products</Link><Link href="/cart">Shopping cart</Link></div></div>
        <div><h3 className="text-sm font-semibold">Account</h3><div className="mt-3 flex flex-col gap-2 text-sm text-muted"><Link href="/login">Log in</Link><Link href="/orders">Order history</Link></div></div>
        <div><h3 className="text-sm font-semibold">Contact</h3><p className="mt-3 text-sm text-muted">support@forgeshop.example</p></div>
      </div>
    </footer>
  );
}
