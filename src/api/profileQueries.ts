import { queryOptions } from "@tanstack/react-query";
import {
  profileGetMe,
  profileGetReviews,
  profileGetSummary,
  profileGetWishlist,
} from "./profile";
import type { ReviewTab } from "@/types/profileTypes";

export const profileGetMeOption = () => {
  return queryOptions({
    queryKey: ["profile-get-me"],
    queryFn: profileGetMe,
  });
};

export const profileGetSummaryOptions = () => {
  return queryOptions({
    queryKey: ["profile", "summary"],
    queryFn: profileGetSummary,
  });
};

export const profileGetWishlistOptions = (sort: string) => {
  return queryOptions({
    queryKey: ["wishlist", sort],
    queryFn: () => profileGetWishlist(sort),
  });
};

export const profileGetReviewsOptions = (activeTab: ReviewTab) => {
  return queryOptions({
    queryKey: ["comments", activeTab],
    queryFn: () => profileGetReviews(activeTab),
  });
};
