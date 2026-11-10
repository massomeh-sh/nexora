import { logout } from "@/api/auth";
import { useMutation } from "@tanstack/react-query";

export function useLogout() {
  return useMutation({
    mutationKey: ["logout"],
    mutationFn: logout,
  });
}
