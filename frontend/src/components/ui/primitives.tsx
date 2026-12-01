import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes } from "react";

export function Button({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`h-11 inline-flex items-center justify-center px-5 rounded border border-navy bg-navy text-white text-sm font-medium hover:bg-slate disabled:cursor-not-allowed disabled:opacity-50 transition-colors ${className}`} {...props} />;
}

export function SecondaryButton({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`h-11 inline-flex items-center justify-center px-5 rounded border border-[#c4c6cf] bg-white text-ink text-sm font-medium hover:bg-well transition-colors ${className}`} {...props} />;
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="h-11 w-full rounded border border-[#74777f] bg-white px-3 text-sm placeholder:text-[#74777f] focus:border-navy" {...props} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="h-11 w-full rounded border border-[#74777f] bg-white px-3 text-sm" {...props} />;
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "success" | "warning" }) {
  const tones = tone === "success" ? "bg-[#e4f1e9] text-success" : tone === "warning" ? "bg-[#f5e8ca] text-[#8a5a00]" : "bg-well text-ink";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${tones}`}>{children}</span>;
}

export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="border border-[#c4c6cf] rounded-md bg-white px-6 py-14 text-center"><h2 className="font-[family-name:var(--font-red-hat)] text-xl font-semibold">{title}</h2><div className="mt-3 text-sm text-muted">{children}</div></div>;
}
