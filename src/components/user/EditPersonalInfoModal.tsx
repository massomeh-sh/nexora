import { useAppSelector } from "@/hooks/useAppSelector";
import { hideModal } from "@/store/ui/uiSlice";
import Modal from "@/UI/modal/Modal";
import { useDispatch } from "react-redux";
import { IoCloseOutline } from "react-icons/io5";
import { TbUserEdit } from "react-icons/tb";
import FloatingLabelInput from "@/UI/form/FloatingLabelInput";
import { FiPhone, FiUser, FiUsers } from "react-icons/fi";
import type z from "zod";
import { editPersonalInfoSchema } from "@/schema";
import { useForm, type SubmitHandler } from "react-hook-form";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { updateMe } from "@/api/user";
import { toast } from "sonner";
import DotsSpinner from "@/UI/DotsSpinner";
import { setUser } from "@/store/user/userSlice";
import { keys } from "@/api/queryKeys";
import { queryClient } from "@/routes/router";
type FormField = z.infer<typeof editPersonalInfoSchema>;

function EditPersonalInfoModal() {
  const currentModal = useAppSelector((state) => state.ui.currentModal);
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
      handleCloseModal();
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

  const handleCloseModal = () => {
    dispatch(hideModal());
  };

  const onSubmit: SubmitHandler<FormField> = (data) => {
    const newUserInfo = {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
    };

    mutate(newUserInfo);
  };

  return (
    <Modal
      open={currentModal === "editPersonalInfo"}
      close={handleCloseModal}
      className="m-auto w-[35%] p-6 rounded-2xl flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="text-primary-blue bg-blue-100 rounded-2xl p-3"
          >
            <TbUserEdit size={25} />
          </span>
          <h1 className="text-[20px] font-semibold">ویرایش اطلاعات</h1>
        </div>
        <button
          type="button"
          aria-label="بستن ویرایش اطلاعات"
          onClick={handleCloseModal}
          className="border-2 p-1 border-gray-400 rounded-full cursor-pointer"
        >
          <IoCloseOutline
            size={25}
            className="active:-translate-y-0.5 transition-transform duration-300"
          />
        </button>
      </div>
      <p className="text-dark-gray">
        اطلاعات شما باید با مدارک هویتی‌تان همخوانی داشته باشد.
      </p>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-x-5 gap-y-6 mt-2"
      >
        <FloatingLabelInput
          autoComplete="given-name"
          {...register("firstName")}
          id="firstName"
          label="نام"
          icon={FiUser}
          error={errors.firstName?.message}
        />
        <FloatingLabelInput
          autoComplete="family-name"
          {...register("lastName")}
          id="lastName"
          label="نام خانوادگی"
          icon={FiUsers}
          error={errors.lastName?.message}
        />
        <FloatingLabelInput
          id="phone"
          autoComplete="tel"
          {...register("phone")}
          label="شماره تماس"
          className="col-span-2"
          icon={FiPhone}
          error={errors.phone?.message}
        />

        <div className="flex items-center gap-4 text-lg mt-2 col-span-2">
          <button
            disabled={isSubmitting || isPending}
            type="submit"
            className="w-2/3 text-white bg-primary-blue px-2 py-3 rounded-lg cursor-pointer active:scale-96 transition-transform duration-300"
          >
            {isPending ? (
              <div className="py-3 px-2">
                <DotsSpinner />
              </div>
            ) : (
              "ذخیره تغییرات"
            )}
          </button>
          <button
            type="button"
            onClick={handleCloseModal}
            className="w-1/3 border border-light-gray px-2 py-3 rounded-lg cursor-pointer active:scale-96 transition-transform duration-300"
          >
            انصراف
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EditPersonalInfoModal;
