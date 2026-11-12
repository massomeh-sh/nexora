import { queryOptions } from "@tanstack/react-query";
import { getMyOrder, getOrderDetails } from "./order";

export const getMyOrdersOptions = (newTab: string, q: string) => {
  return queryOptions({
    queryKey: ["profile", "orders", newTab, q],
    queryFn: () => getMyOrder(newTab, q),
  });
};

export const getOrderDetailsOptions = (id: string) => {
  return queryOptions({
    queryKey: ["profile", "order-details", id],
    queryFn: () => getOrderDetails(id),
  });
};
