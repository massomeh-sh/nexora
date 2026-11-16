import type { Product } from "@/types/product";

export function getFinalPrice(p: Product) {
  if (p.discountPrice > 0) {
    return p.discountPrice;
  } else return p.price;
}
