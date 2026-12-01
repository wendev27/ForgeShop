import { products, getProduct } from "./mock-data";

// Frontend-only mock service boundary. Replace these functions with API calls later.
export const productService = {
  list: async () => products,
  getBySlug: async (slug: string) => getProduct(slug),
};
