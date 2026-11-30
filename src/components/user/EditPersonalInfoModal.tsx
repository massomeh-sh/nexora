import { useAppSelector } from "@/hooks/useAppSelector";
import Modal from "@/UI/modal/Modal";
import { IoCloseOutline } from "react-icons/io5";
import { TbUserEdit } from "react-icons/tb";
import FloatingLabelInput from "@/UI/form/FloatingLabelInput";
import { FiPhone, FiUser, FiUsers } from "react-icons/fi";
import DotsSpinner from "@/UI/DotsSpinner";
import useEditProfileInfo from "@/hooks/useEditProfileInfo";
import { useDispatch } from "react-redux";
import { hideModal } from "@/store/ui/uiSlice";

function EditPersonalInfoModal() {
  const currentModal = useAppSelector((state) => state.ui.currentModal);
  const dispatch = useDispatch();

  const handleCloseModal = () => {
    dispatch(hideModal());
  };

  const { isPending, register, handleSubmit, errors, isSubmitting, onSubmit } =
    useEditProfileInfo({ onClose: handleCloseModal });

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
