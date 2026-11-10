import { profileGetMeOption } from "@/api/profileQueries";
import { queryClient } from "@/routes/router";
import { ensureAuth } from "@/utils/ensureAuth.ts";
import { redirect } from "react-router";

export async function profileLoader() {
  if (!(await ensureAuth())) throw redirect("/login");

  await queryClient.query(profileGetMeOption());

  return null;
}
