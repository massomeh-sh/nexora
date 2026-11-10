import { profileGetSummaryOptions } from "@/api/profileQueries";
import { queryClient } from "@/routes/router";

export async function ordersLoader() {
  await queryClient.query(profileGetSummaryOptions());

  return null;
}
