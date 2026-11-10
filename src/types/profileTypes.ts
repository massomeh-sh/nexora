import type { ComponentType, FunctionComponent, SVGProps } from "react";

export interface Address {
  province: string;
  city: string;
  detail: string;
  isDefault: boolean;
  receiverName?: string;
  receiverPhone?: string;
  postalCode?: string;
}

export interface User {
  addresses: Address[];
  createdAt: string;
  email: string;
  isVerified: boolean;
  name: string;
  phone: string;
  role: string;
  updatedAt: string;
  // wishlist:[];
  _id: string;
}

export interface ProfileGetMeResponse {
  success: boolean;
  user: User;
}

export interface ProfileLink {
  id: number;
  label: string;
  icon: ComponentType<SVGProps<SVGElement>>;
  href: string;
  end?: boolean;
}

export interface Summary {
  ordersCancelled: number;
  ordersDelivered: number;
  ordersInProgress: number;
  ordersReturned: number;
  wishlistCount: number;
}

export interface ProfileGetSummaryResponse {
  success: boolean;
  summary: Summary;
}

export interface SummaryDetails {
  id: number;
  label: string;
  desc: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  query: string;
}
