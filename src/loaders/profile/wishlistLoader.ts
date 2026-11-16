import { profileGetWishlistOptions } from "@/api/profileQueries";
import { queryClient } from "@/routes/router";

export async function wishlistLoader() {
  await queryClient.query(profileGetWishlistOptions());
  return null;
}
