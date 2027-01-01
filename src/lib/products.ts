import data from "@/data/products.json";

export type Variant = {
  id: string; title: string; priceCents: number; compareAtCents: number | null;
  sku: string | null; inventory: number; available: boolean;
};
export type Product = {
  id: string; title: string; handle: string; category: string; tags: string[];
  description: string[]; images: string[]; needsCopyReview: boolean; variants: Variant[];
  shipping_weight_lb: number;
};

export const products = data as Product[];
export const categories = Array.from(new Set(products.map((p) => p.category))).sort();
export const getProduct = (handle: string) => products.find((p) => p.handle === handle);
export { money } from "./money";
export const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.priceCents));
export const inStock = (p: Product) => p.variants.some((v) => v.available && v.inventory > 0);
