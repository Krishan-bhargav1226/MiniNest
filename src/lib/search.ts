import { products } from "@/data/products";

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    [p.name, p.category, p.collection, ...p.tags].some((field) => field.toLowerCase().includes(q)),
  );
}
