import type { orderTabs } from "@/constants/orderTabs";
import type { ComponentType, SVGProps } from "react";
import type { Position } from "./profileTypes";

export type PaymentMethodValue = "zarinpal" | "cash_on_delivery";

export type OrderTab = keyof typeof orderTabs;
export type OrderTabP = "جاری" | "تحویل شده" | "مرجوع شده" | "لغو شده";

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export interface PaymentMethod {
  value: PaymentMethodValue;
  title: string;
  desc: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  submitLabel: string;
}

export interface OrderItem {
  _id?: string;
  variantId?: string;
  colorCode?: string;
  color?: string;
  product: string;
  name: string;
  brand: string;
  image: string;
  quantity: number;
  originalPrice: number;
  price: number;
  myRating: number;
  reviewed: boolean;
  cancelled: boolean;
  canCancel?: boolean;
}

export interface ShippingAddress {
  fullName: string;
  receiverPhone: string;
  province: string;
  city: string;
  postalCode: string;
  detail: string;
  addressName: string;
  address: string;
}

export interface OrderData {
  _id: string;
  user: string;
  items: OrderItem[];
  position: Position;
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethodValue;
  note: string;
  isPaid: boolean;
  paidAt?: string;
  itemsPrice: number;
  shippingPrice: number;
  totalPrice: number;
  cancelledItemsPrice?: number;
  payablePrice?: number;
  payableShippingPrice?: number;
  status: OrderStatus;
  createdAt: string;
  orderNumber?: number;
}

export interface CreateOrderProps {
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethodValue;
  note?: string;
}

export interface CreateOrderResponse {
  success: boolean;
  data: OrderData;
}

export interface GetMyOrdersResponse {
  success: boolean;
  count: number;
  orders: OrderData[];
}

export interface SummaryDetail {
  id: number;
  label: OrderTabP;
  value: number | undefined;
  query: OrderTab;
}

export interface GetOrderDetails {
  success: boolean;
  data: OrderData;
}

export interface RatingOrderItemProps {
  orderId: string;
  itemId: string;
  rating: number;
}

interface OrderRateData {
  myRating: number;
  productRating: number;
  numReviews: number;
}

export interface RateOrderItemResponse {
  success: boolean;
  data: OrderRateData;
}

export interface CancelOrderItemProps {
  orderId: string;
  itemId: string;
}

export interface CancelOrderItemResponse {
  success: boolean;
}
