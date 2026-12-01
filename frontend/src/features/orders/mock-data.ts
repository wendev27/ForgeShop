import type { Order } from "@/features/types";
import { products } from "@/features/products/mock-data";

export const orders: Order[] = [
  { id:"1001", number:"FS-1001", date:"2026-10-18", status:"Delivered", total:110, items:[{product:products[0],quantity:1},{product:products[3],quantity:1}] },
  { id:"1002", number:"FS-1002", date:"2026-11-03", status:"Processing", total:96, items:[{product:products[2],quantity:1}] },
];
