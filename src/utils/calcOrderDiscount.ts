import type { OrderItem } from "@/types/order";

export const calcOrderDiscount = (items: OrderItem[]): number => {
  return items.reduce((acc, item) => {
    return acc + Math.max(item.originalPrice - item.price, 0) * item.quantity;
  }, 0);
};
