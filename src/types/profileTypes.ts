import type { ComponentType, FunctionComponent, SVGProps } from "react";
import type { Product } from "./product";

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

export interface ProfileGetWishlistResponse {
  success: boolean;
  wishlist: Product[];
}

export type ReviewTab = "pending" | "comments" | "questions";

export interface PendingReviewItem {
  productId: string;
  productName: string;
  productImage: string | null;
}

export interface MyCommentItem {
  _id: string;
  productId: string;
  productName: string;
  productImage?: string;
  rating: number;
  comment: string;
  isAnonymous: boolean;
  likes: number;
  dislikes: number;
  createdAt: string;
}

export interface MyQuestionItem {
  _id: string;
  productId: string;
  productName: string;
  productImage?: string;
  question: string;
  answer?: string;
  createdAt: string;
}

interface ReviewsResponseBase<T extends ReviewTab, I> {
  success: boolean;
  activeTab: T;
  count: number;
  items: I[];
}

export type PendingReviewsResponse = ReviewsResponseBase<
  "pending",
  PendingReviewItem
>;
export type MyCommentsResponse = ReviewsResponseBase<"comments", MyCommentItem>;

export type MyQuestionsResponse = ReviewsResponseBase<
  "questions",
  MyQuestionItem
>;

export type MyReviewsResponse =
  | PendingReviewsResponse
  | MyCommentsResponse
  | MyQuestionsResponse;

export interface ReviewsResponseByTab {
  pending: PendingReviewsResponse;
  comments: MyCommentsResponse;
  questions: MyQuestionsResponse;
}

export interface ReviewTabDetail {
  id: number;
  label: string;
  query: ReviewTab;
  emptyMessage: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
}

export interface UpdateMyReviewProps {
  reviewId: string;
  rating: number;
  comment: string;
  isAnonymous: boolean;
}

export interface UpdateMyReviewResponse {
  success: boolean;
  review: MyCommentItem;
}

export interface DeleteMyReviewResponse {
  success: boolean;
  message: string;
  reviewId: string;
}
