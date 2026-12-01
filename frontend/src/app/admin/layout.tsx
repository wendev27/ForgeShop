import Link from "next/link";

export default function AdminLayout({children}:{children:React.ReactNode}) {
  return (
    <div className="border-b border-[#c4c6cf]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-4 flex items-center justify-between border-x border-[#c4c6cf]"><div><p className="text-xs uppercase tracking-wider text-muted">Administration</p><Link href="/admin/products" className="font-[family-name:var(--font-red-hat)] font-semibold">Product management</Link></div><Link href="/" className="text-sm text-muted">View storefront</Link></div>
      {children}
    </div>
  );
}
