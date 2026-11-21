import { mutationOptions, queryOptions } from "@tanstack/react-query";
import {
  profileGetAddresses,
  profileGetMe,
  profileGetReviews,
  profileGetSummary,
  profileGetWishlist,
  updateAddress,
} from "./profile";
import type { ReviewTab } from "@/types/profileTypes";
import { getPositionFromAddress } from "./geo";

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

export const profileGetAddressesOptions = () => {
  return queryOptions({
    queryKey: ["profile", "addresses"],
    queryFn: profileGetAddresses,
  });
};

export const updateAddressOptions = () => {
  return mutationOptions({
    mutationKey: ["profile", "addresses"],
    mutationFn: updateAddress,
  });
};

export const getPositionFromAddressOptions = (address: string) => {
  return queryOptions({
    queryKey: ["position", address],
    queryFn: () => getPositionFromAddress(address),
  });
};
