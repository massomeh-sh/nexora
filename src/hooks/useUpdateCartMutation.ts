import { useMutation } from "@tanstack/react-query";
import { updateCartItem } from "../api/cart.ts";
import type { CartResponse } from "../types/cart.ts";
import { queryClient } from "../routes/router.tsx";
import { keys } from "@/api/queryKeys.ts";

function useUpdateCartMutation() {
  return useMutation({
    mutationKey: keys.me.cart(),
    mutationFn: updateCartItem,
    onMutate: async ({ itemId, quantity }) => {
      await queryClient.cancelQueries({ queryKey: keys.me.cart() });

      const previousCart = queryClient.getQueryData<CartResponse>(
        keys.me.cart(),
      );

      queryClient.setQueryData<CartResponse>(keys.me.cart(), (old) => {
        if (!old) return old;

        return {
          ...old,
          data: {
            ...old.data,
            items: old.data.items.map((item) =>
              item._id === itemId ? { ...item, quantity } : item,
            ),
          },
        };
      });
      return { previousCart };
    },
    onError: (_err, _variable, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(keys.me.cart(), context.previousCart);
      }
    },
  });
}

export default useUpdateCartMutation;
