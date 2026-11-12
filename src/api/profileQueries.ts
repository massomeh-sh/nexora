import { queryOptions } from "@tanstack/react-query";
import { profileGetMe, profileGetSummary } from "./profile";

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
