import { mutationOptions, queryOptions } from "@tanstack/react-query";
import {
  profileGetAddresses,
  profileGetMe,
  profileGetReviews,
  profileGetSummary,
  profileGetWishlist,
  updateAddress,
} from "./user";
import type { ReviewTab } from "@/types/profileTypes";
import { getPositionFromAddress } from "./geo";
import { keys } from "./queryKeys";

// PRIVATE
export const profileGetMeOption = () => {
  return queryOptions({
    queryKey: keys.me.account(),
    queryFn: profileGetMe,
    meta: { silent: true },
  });
};

export const profileGetSummaryOptions = () => {
  return queryOptions({
    queryKey: keys.me.summary(),
    queryFn: profileGetSummary,
  });
};

export const profileGetWishlistOptions = (sort: string = "newest") => {
  return queryOptions({
    queryKey: keys.me.wishlistSorted(sort),
    queryFn: () => profileGetWishlist(sort),
  });
};

export const profileGetReviewsOptions = (activeTab: ReviewTab) => {
  return queryOptions({
    queryKey: keys.me.reviewsByTab(activeTab),
    queryFn: () => profileGetReviews(activeTab),
  });
};

export const profileGetAddressesOptions = () => {
  return queryOptions({
    queryKey: keys.me.addresses(),
    queryFn: profileGetAddresses,
    meta: { silent: true },
  });
};

export const updateAddressOptions = () => {
  return mutationOptions({
    mutationKey: keys.me.addresses(),
    mutationFn: updateAddress,
  });
};

export const getPositionFromAddressOptions = (address: string) => {
  return queryOptions({
    queryKey: ["position", address],
    queryFn: () => getPositionFromAddress(address),
  });
};
