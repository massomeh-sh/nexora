import type { Product } from "@/types/product";

export function getDiscountPercent(product: Product): number {
  const price = Number(product.price) || 0;
  const discountPrice = Number(product.discountPrice) || 0;

  if (discountPrice > 0 && discountPrice < price) {
    return Math.round((1 - discountPrice / price) * 100);
  }
  return 0;
}
