import useEditProfileInfo from "@/hooks/useEditProfileInfo";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useSheetRoute } from "@/hooks/useSheetRoute";
import BottomSheet from "@/UI/BottomSheet";
import BottomSheetHeader from "@/UI/BottomSheetHeader";
import FloatingLabelInput from "@/UI/form/FloatingLabelInput";
import { FiPhone, FiUser, FiUsers } from "react-icons/fi";

function EditProfileBottomSheet() {
  const { isOpen, close } = useSheetRoute("edit-personal-info");

  const { isPending, register, handleSubmit, errors, isSubmitting, onSubmit } =
    useEditProfileInfo({ onClose: close });

  useLockBodyScroll(isOpen);

  const isLoading = isPending || isSubmitting;

  return (
    <BottomSheet
      isExpanded={true}
      close={close}
      isOpen={isOpen}
      header={<BottomSheetHeader close={close} title="ثبت اطلاعات شناسایی" />}
    >
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="p-5 flex flex-col gap-10"
      >
        <p className="text-gray-400 text-[15px]">
          لطفا اطلاعات شناسایی خود را وارد کنید. نام و نام خانوادگی شما باید با
          اطلاعاتی که وارد میکنید همخوانی داشته باشد .
        </p>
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
        <button
          disabled={isLoading}
          type="submit"
          className="bg-primary-blue text-white rounded-lg p-3 cursor-pointer"
        >
          {isLoading ? "درحال ذخیره اطلاعات" : "ذخیره"}
        </button>
      </form>
    </BottomSheet>
  );
}

export default EditProfileBottomSheet;
