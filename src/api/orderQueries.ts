import { queryOptions } from "@tanstack/react-query";
import { getMyOrder, getOrderDetails } from "./order";
import { keys } from "./queryKeys";

export const getMyOrdersOptions = (newTab: string, q: string) => {
  return queryOptions({
    queryKey: keys.me.ordersList(newTab, q),
    queryFn: () => getMyOrder(newTab, q),
    meta: {
      ErrorMessage: "خطا در دریافت اطلاعات",
    },
  });
};

export const getOrderDetailsOptions = (id: string) => {
  return queryOptions({
    queryKey: keys.me.orderDetails(id),
    queryFn: () => getOrderDetails(id),
    meta: {
      ErrorMessage: "خطا در دریافت جزعیات سفارش",
    },
  });
};
