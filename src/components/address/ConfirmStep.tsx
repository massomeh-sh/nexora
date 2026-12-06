import { IoClose } from "react-icons/io5";
import StaticAddressMap from "./StaticAddressMap";
import { useAppSelector } from "@/hooks/useAppSelector";
import AddressField from "@/UI/form/AddressField";
import { MdOutlineSignpost } from "react-icons/md";
import { confirmAddressSchema } from "@/schema";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import DotsSpinner from "@/UI/DotsSpinner";
import { useMutation } from "@tanstack/react-query";
import { addNewAddress } from "@/api/user";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { hideModal } from "@/store/ui/uiSlice";
import { resetDraft } from "@/store/ui/addressDraftSlice";
import { updateAddressOptions } from "@/api/profileQueries";
import { keys } from "@/api/queryKeys";

interface ConfirmStepProps {
  onClose: () => void;
}

type ConfirmFormFields = z.infer<typeof confirmAddressSchema>;

function ConfirmStep({ onClose }: ConfirmStepProps) {
  const address = useAppSelector((state) => state.addressDraft);
  const dispatch = useDispatch();

  const addressDraft = address.draft;
  const isEditing = address.isEditing;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ConfirmFormFields>({
    defaultValues: {
      receiverType: "self",
      addressName: address.draft.addressName,
    },
    resolver: zodResolver(confirmAddressSchema),
  });

  const { mutate: mutateNewAddress, isPending: isAddingNewAddress } =
    useMutation({
      mutationKey: keys.me.addresses(),
      mutationFn: addNewAddress,
      meta: { silent: true },
      onError: (error) => {
        toast.error(error.message);
      },
      onSuccess: () => {
        dispatch(resetDraft());
        dispatch(hideModal());
        toast.success("آدرس با موفقیت به لیست آدرس های شما اضافه شد");
      },
    });

  const { mutate: mutateUpdateAddress, isPending: isUpdatingAddress } =
    useMutation({
      ...updateAddressOptions(),
      onError: (error) => {
        toast.error(error.message);
      },
      onSuccess: () => {
        dispatch(resetDraft());
        dispatch(hideModal());
      },
    });

  const receiverType = watch("receiverType");

  const onSubmit: SubmitHandler<ConfirmFormFields> = (data) => {
    const {
      province,
      city,
      detail,
      postalCode,
      position,
      receiverName,
      receiverPhone,
    } = addressDraft;

    const name =
      data.receiverType === "self" ? receiverName : data.receiverName;

    const phone =
      data.receiverType === "self" ? receiverPhone : data.receiverPhone;

    const isDefault = addressDraft.isDefault ?? false;

    if (!province || !city || !detail || !postalCode || !position) {
      toast.error("اطلاعات آدرس ناقص است");
      return;
    }

    if (!name || !phone) {
      toast.error("اطلاعات آدرس ناقص است");
      return;
    }

    const newAddressData = {
      receiverName: name,
      receiverPhone: phone,
      isDefault,
      province,
      city,
      detail,
      postalCode,
      position,
      addressName: data.addressName,
    };

    if (isEditing) {
      mutateUpdateAddress({ ...newAddressData, _id: addressDraft._id ?? "" });
    } else {
      mutateNewAddress(newAddressData);
    }
  };

  const styledRadioSpan = (
    <span className="border-2 border-dark-gray size-5 rounded-full peer-checked:border-dark-blue peer-checked:border-6" />
  );

  const isPending = isAddingNewAddress || isUpdatingAddress;

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 shrink-0 bg-white">
        <h1 className="text-lg font-semibold border-b border-light-gray pb-6">
          تایید اطلاعات آدرس
        </h1>
        <button
          onClick={onClose}
          className="cursor-pointer absolute left-4 top-6 text-dark-gray"
        >
          <IoClose size={25} />
        </button>
      </div>

      <div className="flex-1 h-full overflow-y-auto flex flex-col gap-5 w-full px-7 py-6 ">
        <StaticAddressMap label="موقعیت تحویل سفارش" />
        <div className="flex items-center gap-2 border border-lightest-gray rounded-lg p-5 text-dark-gray mb-2 text-lg">
          <MdOutlineSignpost size={25} />
          {addressDraft.detail}
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          id="confirmAddressForm"
          className="flex flex-col gap-6"
          noValidate
        >
          <AddressField
            {...register("addressName")}
            error={errors.addressName?.message}
            label="نام آدرس"
            id="address-name"
            placeholder="مثال: خانه، محل کار و ..."
          />

          <p>سفارش های این آدرس را چه کسی تحویل میگیرد؟</p>

          <div className="flex items-center flex-wrap gap-y-2 justify-between px-5 ">
            <label className="flex items-center gap-5 w-full">
              <input
                type="radio"
                value="self"
                {...register("receiverType")}
                className="sr-only peer"
              />
              {styledRadioSpan}
              <span>تحویل به خودم</span>
            </label>
            <label className="flex items-center gap-5 w-full">
              <input
                type="radio"
                value="other"
                {...register("receiverType")}
                className="sr-only peer"
              />
              {styledRadioSpan}
              <span>تحویل به شخص دیگر</span>
            </label>
          </div>

          {receiverType === "other" && (
            <div className="grid grid-cols-2 gap-4 mt-3">
              <AddressField
                label="نام و نام خانوادگی"
                id="receiverName"
                {...register("receiverName")}
                error={errors.receiverName?.message}
              />
              <AddressField
                label="شماره همراه"
                id="receiverPhone"
                {...register("receiverPhone")}
                error={errors.receiverPhone?.message}
              />
            </div>
          )}
        </form>
      </div>

      <div className="px-6 py-6 border-t bg-white border-light-gray sticky bottom-0 z-[2000] shadow-[0_-1px_2px_rgba(0,0,0,0.08)] flex items-center justify-between gap-5">
        <button
          type="button"
          onClick={onClose}
          className="w-full border border-primary-blue p-2 py-3 rounded-lg cursor-pointer text-primary-blue"
        >
          انصراف
        </button>
        <button
          disabled={isPending}
          type="submit"
          form="confirmAddressForm"
          className="w-full text-white bg-primary-blue px-2 py-3 rounded-lg cursor-pointer"
        >
          {isPending ? (
            <div className="py-3 px-2">
              <DotsSpinner className="text-light-gray" />
            </div>
          ) : (
            " ذخیره آدرس"
          )}
        </button>
      </div>
    </div>
  );
}

export default ConfirmStep;
