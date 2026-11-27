import { mutationOptions } from "@tanstack/react-query";
import { logout } from "./auth";

export const logoutUserOptions = () => {
  return mutationOptions({
    mutationFn: logout,
  });
};
