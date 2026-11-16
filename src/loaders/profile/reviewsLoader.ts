import { profileGetReviewsOptions } from "@/api/profileQueries";
import { queryClient } from "@/routes/router";
import type { ReviewTab } from "@/types/profileTypes";
import type { LoaderFunctionArgs } from "react-router";

export async function reviewsLoader({ request }: LoaderFunctionArgs) {
  const tab = new URL(request.url).searchParams.get("activeTab");
  const activeTab = (tab ?? "pending") as ReviewTab;

  await queryClient.query(profileGetReviewsOptions(activeTab));

  return null;
}
