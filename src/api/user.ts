import type {
  AddNewAddressResponse,
  Address,
  DeleteAddressResponse,
  DeleteMyReviewResponse,
  ProfileGetAddressesResponse,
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

export async function updateMe({
  firstName,
  lastName,
  phone,
}: {
  firstName: string;
  lastName: string;
  phone: string;
}) {
  return apiFetch("/api/users/me", {
    method: "PUT",
    body: JSON.stringify({ firstName, lastName, phone }),
  });
}

export async function deleteMe(password: string) {
  return apiFetch("/api/users/me", {
    method: "DELETE",
    body: JSON.stringify({ password }),
  });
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

export async function profileGetAddresses(): Promise<ProfileGetAddressesResponse> {
  return apiFetch("/api/users/me/addresses");
}

export async function addNewAddress(
  newAddress: Omit<Address, "_id">,
): Promise<AddNewAddressResponse> {
  return apiFetch("/api/users/me/addresses", {
    method: "POST",
    body: JSON.stringify(newAddress),
  });
}

export async function updateAddress(updatedAddress: Address) {
  return apiFetch(`/api/users/me/addresses/${updatedAddress._id}`, {
    method: "PUT",
    body: JSON.stringify(updatedAddress),
  });
}

export async function removeAddress(
  addressId: string,
): Promise<DeleteAddressResponse> {
  return apiFetch(`/api/users/me/addresses/${addressId}`, {
    method: "DELETE",
  });
}
