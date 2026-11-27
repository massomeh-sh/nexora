import { ApiError } from "@/api/apiClient";
import { logoutUserOptions } from "@/api/authQueries";
import { keys } from "@/api/queryKeys";
import { useAppSelector } from "@/hooks/useAppSelector";
import { queryClient } from "@/routes/router";
import { clearCartAtStore } from "@/store/cart/cartSlice";
import { hideConfirmationModal } from "@/store/ui/uiSlice";
import { clearUser } from "@/store/user/userSlice";
import { clearLocalWishlist } from "@/store/wishlist/wishlistSlice";
import ConfirmationModal from "@/UI/ConfirmationModal";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "sonner";

function LogoutConfirmationModal() {
  const current = useAppSelector((state) => state.ui.confirmationModal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { mutateAsync } = useMutation(logoutUserOptions());

  const handleLogout = async () => {
    try {
      await mutateAsync();
      dispatch(hideConfirmationModal());
      navigate("/", { replace: true });
      queryClient.cancelQueries({ queryKey: keys.me.all });
      queryClient.removeQueries({ queryKey: keys.me.all });

      dispatch(clearCartAtStore());
      dispatch(clearUser());
      dispatch(clearLocalWishlist());
    } catch (error) {
      const errorMessage =
        error instanceof ApiError ? error.message : "خطایی رخ داد";
      toast.error(errorMessage);
    }
  };

  return (
    <ConfirmationModal
      open={current === "logout"}
      title="خروج از حساب کاربری"
      message="آیا مطمعن هستید میخواهید از حساب کاربری خود خارج شوید؟"
      confirmText="خروج"
      onConfirm={handleLogout}
      onClose={() => dispatch(hideConfirmationModal())}
    />
  );
}

export default LogoutConfirmationModal;
