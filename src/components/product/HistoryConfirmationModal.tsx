import type { JSX } from "react";
import {
  hideConfirmationModal,
  setSelectedProduct,
} from "../../store/ui/uiSlice.ts";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../../hooks/useAppSelector.ts";
import { removeLocalFromWishlist } from "../../store/wishlist/wishlistSlice.ts";
import ConfirmationModal from "../../UI/ConfirmationModal.tsx";
import { useMutation } from "@tanstack/react-query";
import { removeRecentlyViewed } from "@/api/products.ts";
import { keys } from "@/api/queryKeys.ts";

function HistoryConfirmationModal(): JSX.Element {
  const isOpenModal = useAppSelector((state) => state.ui.confirmationModal);
  const dispatch = useDispatch();
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  const selectedProduct = useAppSelector((state) => state.ui.selectedProduct);

  const { mutate } = useMutation({
    mutationKey: keys.me.history(),
    mutationFn: removeRecentlyViewed,
  });

  const closeModal = () => {
    dispatch(hideConfirmationModal());
    dispatch(setSelectedProduct(null));
  };

  const deleteItem = () => {
    if (!selectedProduct) return;
    if (isAuthenticated) {
      mutate(selectedProduct._id);
    } else {
      dispatch(removeLocalFromWishlist(selectedProduct._id));
    }
    dispatch(hideConfirmationModal());
  };

  return (
    <ConfirmationModal
      open={isOpenModal === "history"}
      title="حذف از بازدید های اخیر"
      message={`آیا از حذف ${selectedProduct?.name} از بازدید های اخیر اطمینان دارید؟`}
      confirmText="حذف کالا"
      onConfirm={deleteItem}
      onClose={closeModal}
    />
  );
}

export default HistoryConfirmationModal;
