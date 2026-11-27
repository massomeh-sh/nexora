import { profileGetAddressesOptions } from "@/api/profileQueries";
import { queryClient } from "@/routes/router";
import { ensureAuth } from "@/utils/ensureAuth";
import { redirect } from "react-router";

export async function addressesLoader() {
  if (!(await ensureAuth())) throw redirect("/auth");

  await queryClient.query(profileGetAddressesOptions());

  return null;
}
