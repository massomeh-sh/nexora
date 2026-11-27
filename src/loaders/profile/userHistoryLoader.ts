import { getUserHistoryReviewedOptions } from "@/api/productQueries";
import { queryClient } from "@/routes/router";

export async function userHistoryLoader() {
  await queryClient.query(getUserHistoryReviewedOptions());

  return null;
}
