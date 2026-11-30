import { updateMe } from "@/api/user";
import { useAppSelector } from "./useAppSelector";
import { queryClient } from "@/routes/router";
import { keys } from "@/api/queryKeys";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { setUser } from "@/store/user/userSlice";
import { useForm, type SubmitHandler } from "react-hook-form";
import { editPersonalInfoSchema } from "@/schema";
import type z from "zod";
import { useDispatch } from "react-redux";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import { zodResolver } from "@hookform/resolvers/zod";

type FormField = z.infer<typeof editPersonalInfoSchema>;

interface useEditProfileInfoProps {
  onClose: () => void;
}

function useEditProfileInfo({ onClose }: useEditProfileInfoProps) {
  const userData = useAppSelector((state) => state.user);
  const dispatch = useDispatch();

  const { mutate, isPending } = useMutation({
    mutationFn: updateMe,
    meta: { silent: true },
    onSuccess: async (data) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: keys.me.account() }),
        queryClient.invalidateQueries({ queryKey: keys.me.profile() }),
      ]);
      toast.success("اطلاعات شما با موفقیت ویرایش شد");
      dispatch(
        setUser({
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
        }),
      );
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormField>({
    defaultValues: {
      firstName: userData.firstName ?? "",
      lastName: userData.lastName ?? "",
      phone: phoneNumberFormatter(userData.phone),
    },
    resolver: zodResolver(editPersonalInfoSchema),
  });

  const onSubmit: SubmitHandler<FormField> = (data) => {
    const newUserInfo = {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
    };

    mutate(newUserInfo);
  };

  return {
    isPending,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
  };
}

export default useEditProfileInfo;
