export type ProductCategory = "Desk" | "Carry" | "Kitchen";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  material: string;
  description: string;
  image: string;
  inStock: boolean;
};

export type CartItem = { product: Product; quantity: number };

export type OrderItem = { product: Product; quantity: number };

export type Order = {
  id: string;
  number: string;
  date: string;
  status: "Processing" | "Shipped" | "Delivered";
  total: number;
  items: OrderItem[];
};
