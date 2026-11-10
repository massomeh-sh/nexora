import { queryOptions } from "@tanstack/react-query";
import { getMyOrder, getOrderDetails } from "./order";

export const getMyOrdersOptions = (newTab: string) => {
  return queryOptions({
    queryKey: ["myOrders", newTab],
    queryFn: () => getMyOrder(newTab),
  });
};

export const getOrderDetailsOptions = (id: string) => {
  return queryOptions({
    queryKey: ["order-details", id],
    queryFn: () => getOrderDetails(id),
  });
};
