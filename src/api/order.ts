import { apiFetch } from "@/api/apiClient.ts";
import type {
  CancelOrderItemProps,
  CancelOrderItemResponse,
  CreateOrderProps,
  CreateOrderResponse,
  GetMyOrdersResponse,
  GetOrderDetails,
  RateOrderItemResponse,
  RatingOrderItemProps,
} from "@/types/order.ts";

export async function createOrder(
  data: CreateOrderProps,
): Promise<CreateOrderResponse> {
  return apiFetch("/api/orders", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getMyOrder(
  tab: string = "current",
  q: string = "",
): Promise<GetMyOrdersResponse> {
  const params = new URLSearchParams({ tab });
  if (q.trim()) params.set("q", q.trim());
  return apiFetch(`/api/users/me/orders?${params.toString()}`);
}

export async function getOrderDetails(id: string): Promise<GetOrderDetails> {
  return apiFetch(`/api/orders/${id}`);
}

export async function cancelMyOrder(
  orderId: string,
): Promise<{ success: boolean }> {
  return apiFetch(`/api/orders/${orderId}/cancel`, { method: "PUT" });
}

export async function cancelOrderItem({
  orderId,
  itemId,
}: CancelOrderItemProps): Promise<CancelOrderItemResponse> {
  return apiFetch(`/api/orders/${orderId}/items/${itemId}/cancel`, {
    method: "PUT",
  });
}
