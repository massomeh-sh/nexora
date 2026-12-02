import type {
  AddRecentlyViewedResponse,
  CreateProductReviewProps,
  CreateProductReviewResponse,
  GetAllProductsResponse,
  GetProductByIdResponse,
  GetRecentlyViewedResponse,
  ProductsQuery,
  ReactToCommentResponse,
  ReactToProductCommentProps,
  RemoveRecentlyViewedResponse,
} from "../types/product.ts";
import { apiFetch } from "./apiClient.ts";

export async function getDeals(
  limit: number | undefined,
): Promise<GetAllProductsResponse> {
  return apiFetch(`/api/products/deals?limit=${limit}`);
}

export async function getProducts({
  keyword,
  category,
  rating,
  maxPrice,
  minPrice,
  page,
  sort,
  limit,
  deals,
}: ProductsQuery): Promise<GetAllProductsResponse> {
  const params = new URLSearchParams();

  if (keyword) {
    params.set("keyword", keyword);
  }

  if (deals) {
    params.set("deals", "true");
  }

  if (category) {
    params.set("category", category);
  }

  if (rating) {
    params.set("rating", rating);
  }

  if (maxPrice) {
    params.set("maxPrice", maxPrice);
  }

  if (minPrice) {
    params.set("minPrice", minPrice);
  }

  if (page) {
    params.set("page", page);
  }

  if (sort) {
    params.set("sort", sort);
  }

  if (limit) {
    params.set("limit", limit);
  }

  const url = params.size
    ? `/api/products?${params.toString()}`
    : "/api/products";
  return apiFetch(url);
}

export async function getProduct(id: string): Promise<GetProductByIdResponse> {
  return apiFetch(`/api/products/${id}`);
}

export async function reactToProductComment({
  id,
  reviewId,
  type,
}: ReactToProductCommentProps): Promise<ReactToCommentResponse> {
  await new Promise((resolve) => {
    setTimeout(resolve, 500);
  });

  return apiFetch(`/api/products/${id}/reviews/${reviewId}/react`, {
    method: "POST",
    body: JSON.stringify({ type }),
  });
}

export async function createProductReview({
  productId,
  rating,
  comment,
  isAnonymous,
}: CreateProductReviewProps): Promise<CreateProductReviewResponse> {
  return apiFetch(`/api/products/${productId}/reviews`, {
    method: "POST",
    body: JSON.stringify({ rating, comment, isAnonymous }),
  });
}

export async function addRecentlyViewed(
  productId: string,
): Promise<AddRecentlyViewedResponse> {
  return apiFetch(`/api/users/me/recently-viewed/${productId}`, {
    method: "POST",
  });
}

export async function getRecentlyViewed(
  limit: number = 7,
): Promise<GetRecentlyViewedResponse> {
  return apiFetch(`/api/users/me/recently-viewed?limit=${limit}`);
}

export async function removeRecentlyViewed(
  productId: string,
): Promise<RemoveRecentlyViewedResponse> {
  return apiFetch(`/api/users/me/recently-viewed/${productId}`, {
    method: "DELETE",
  });
}
