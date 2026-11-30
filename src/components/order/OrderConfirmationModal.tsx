import type { JSX } from "react";
import ConfirmationModal from "../../UI/ConfirmationModal.tsx";
import { useMutation } from "@tanstack/react-query";
import { cancelOrderItem } from "@/api/order.ts";
import { toast } from "sonner";
import type { ApiError } from "@/api/apiClient.ts";
import { keys } from "@/api/queryKeys.ts";
import { queryClient } from "@/routes/router.tsx";

interface OrderConfirmationModalProps {
  orderId: string;
  itemId: string;
  isOpen: boolean;
  closeModal: () => void;
}

function OrderConfirmationModal({
  orderId,
  itemId,
  isOpen,
  closeModal,
}: OrderConfirmationModalProps): JSX.Element {
  const { mutate } = useMutation({
    mutationKey: keys.me.orders(),
    mutationFn: cancelOrderItem,
    onSuccess: () => {
      toast.success("سفارش لغو شد");
      queryClient.invalidateQueries({ queryKey: keys.me.summary() });
    },
    onError: (err: ApiError) => {
      toast.error(err.message || "لغو سفارش انجام نشد");
    },
  });

  const cancelOrder = () => {
    mutate({ orderId, itemId });
    closeModal();
  };

  return (
    <ConfirmationModal
      open={isOpen}
      title="لغو مرسوله"
      message="آیا از لغو این مرسوله اطمینان دارید؟"
      confirmText="لغو مرسوله"
      onConfirm={cancelOrder}
      onClose={closeModal}
    />
  );
}

export default OrderConfirmationModal;
