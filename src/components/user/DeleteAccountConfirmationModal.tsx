import { useEffect, type JSX } from "react";
import ConfirmationModal from "../../UI/ConfirmationModal.tsx";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/api/apiClient.ts";
import FormPasswordInput from "@/UI/form/FormPasswordInput.tsx";
import { deleteMe } from "@/api/user.ts";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { queryClient } from "@/routes/router.tsx";
import { useDispatch } from "react-redux";
import { clearCartAtStore, clearLocalCart } from "@/store/cart/cartSlice.ts";
import { clearUser } from "@/store/user/userSlice.ts";
import { keys } from "@/api/queryKeys.ts";

interface DeleteAccountConfirmationModalProps {
  isOpen: boolean;
  closeModal: () => void;
}

interface DeleteAccountForm {
  password: string;
}

function DeleteAccountConfirmationModal({
  isOpen,
  closeModal,
}: DeleteAccountConfirmationModalProps): JSX.Element {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DeleteAccountForm>();

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  const { mutate } = useMutation({
    mutationFn: deleteMe,
    onSuccess: () => {
      closeModal();
      navigate("/", { replace: true });
      queryClient.cancelQueries({ queryKey: keys.me.all });
      queryClient.removeQueries({ queryKey: keys.me.all });

      dispatch(clearCartAtStore());
      dispatch(clearUser());
      dispatch(clearLocalCart());
    },
    onError: (err: ApiError) => {
      toast.error(err.message || "حذف حساب کاربری شما ناموفق بود");
    },
  });

  const onSubmit = (data: DeleteAccountForm) => {
    // mutate(data.password);
    console.log("به دلیل مساعل امنیتی این حساب قابل حذف کردن نبوده.");
  };

  return (
    <ConfirmationModal
      open={isOpen}
      title="حذف حساب کاربری ⚠️"
      message="با حذف حساب، علاقه مندی ها، سبد خرید و آدرس های شما برای همیشه پاک میشوند و قابل برگشت نیست"
      confirmText="حذف حساب"
      children={
        <FormPasswordInput
          label="رمز عبور"
          id="password"
          register={register("password", {
            required: "وارد کردن رمز عبور الزامی است",
          })}
          error={errors.password?.message}
        />
      }
      onConfirm={handleSubmit(onSubmit)}
      onClose={closeModal}
    />
  );
}

export default DeleteAccountConfirmationModal;
