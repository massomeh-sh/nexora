import store from "@/store";
import { queryClient } from "@/routes/router.tsx";
import { getMe } from "@/api/auth.ts";
import { setUser } from "@/store/user/userSlice.ts";
import { keys } from "@/api/queryKeys";

export async function ensureAuth() {
  if (store.getState().user.isAuthenticated) return true;

  try {
    const user = await queryClient.query({
      queryKey: keys.me.profile(),
      meta: { silent: true },
      queryFn: getMe,
    });
    store.dispatch(setUser(user.data));
    return true;
  } catch {
    return false;
  }
}
