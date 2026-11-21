import { profileGetAddressesOptions } from "@/api/profileQueries";
import { queryClient } from "@/routes/router";

export async function addressesLoader() {
  await queryClient.query(profileGetAddressesOptions());

  return null;
}
