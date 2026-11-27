import { useMutation } from "@tanstack/react-query";
import { removeCartItem } from "../api/cart.ts";
import { ApiError } from "../api/apiClient.ts";
import { toast } from "sonner";
import { keys } from "@/api/queryKeys.ts";

function useRemoveCartItem() {
  return useMutation({
    mutationFn: removeCartItem,
    mutationKey: keys.me.cart(),
    onError: (err) => {
      const error =
        err instanceof ApiError ? err.message : "خطا در حذف محصول از سبد خرید";
      toast.error(error);
    },
  });
}

export default useRemoveCartItem;
