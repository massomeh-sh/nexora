import { queryOptions } from "@tanstack/react-query";
import { getDeals, getProduct, getRecentlyViewed } from "./products.ts";
import { keys } from "./queryKeys.ts";

export const productQuery = (id: string) => {
  return queryOptions({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
    meta: {
      errorMessage: "خطا در دریافت محصولات",
    },
  });
};

export const getUserHistoryReviewedOptions = (limit?: number) => {
  return queryOptions({
    queryKey: keys.me.historyLimited(limit),
    queryFn: () => getRecentlyViewed(limit),
    meta: {
      errorMessage: "خطا در دریافت اطلاعات",
    },
  });
};

export const getIncredibleOffersOption = (limit?: number) => {
  return queryOptions({
    queryKey: ["deal-products", { limit }],
    queryFn: () => getDeals(limit),
    retry: 2,
  });
};
