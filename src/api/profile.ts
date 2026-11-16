import type {
  DeleteMyReviewResponse,
  ProfileGetMeResponse,
  ProfileGetSummaryResponse,
  ProfileGetWishlistResponse,
  ReviewsResponseByTab,
  ReviewTab,
  UpdateMyReviewProps,
  UpdateMyReviewResponse,
} from "@/types/profileTypes";
import { apiFetch } from "./apiClient";

export async function profileGetMe(): Promise<ProfileGetMeResponse> {
  return apiFetch("/api/users/me");
}

export async function profileGetSummary(): Promise<ProfileGetSummaryResponse> {
  return apiFetch("/api/users/me/summary");
}

export async function profileGetWishlist(
  sort: string,
): Promise<ProfileGetWishlistResponse> {
  return apiFetch(`/api/users/me/wishlist?sort=${sort}`);
}

export async function profileGetReviews<T extends ReviewTab>(
  activeTab: T,
): Promise<ReviewsResponseByTab[T]> {
  return apiFetch(`/api/users/me/reviews?activeTab=${activeTab}`);
}

export async function profileUpdateMyReview({
  reviewId,
  rating,
  comment,
  isAnonymous,
}: UpdateMyReviewProps): Promise<UpdateMyReviewResponse> {
  return apiFetch(`/api/users/me/reviews/${reviewId}`, {
    method: "PUT",
    body: JSON.stringify({ rating, comment, isAnonymous }),
  });
}

export async function profileDeleteMyReview(
  reviewId: string,
): Promise<DeleteMyReviewResponse> {
  return apiFetch(`/api/users/me/reviews/${reviewId}`, {
    method: "DELETE",
  });
}
