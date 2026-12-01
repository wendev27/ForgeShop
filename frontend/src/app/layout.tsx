import type { Metadata } from "next";
import { Commissioner, Red_Hat_Display, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/features/cart/cart-context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const instant = false;

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
});
const redHat = Red_Hat_Display({
  variable: "--font-red-hat",
  subsets: ["latin"],
});
const sourceCode = Source_Code_Pro({
  variable: "--font-source-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ForgeShop — Everyday essentials",
  description: "Thoughtfully selected desk tools, stoneware, and daily carry goods.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${commissioner.variable} ${redHat.variable} ${sourceCode.variable}`}>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
