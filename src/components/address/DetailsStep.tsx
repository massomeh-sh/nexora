import { IoClose } from "react-icons/io5";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import StaticAddressMap from "./StaticAddressMap";
import { useAppSelector } from "@/hooks/useAppSelector";
import AddAddressForm from "./AddressForm";
import { useDispatch } from "react-redux";
import { setStep } from "@/store/ui/addressDraftSlice";

interface DetailsStepProps {
  onClose: () => void;
}

function DetailsStep({ onClose }: DetailsStepProps) {
  const addressDraft = useAppSelector((state) => state.addressDraft);
  const dispatch = useDispatch();

  return (
    <div className="text-dark-gray flex flex-col h-full">
      <div className="px-5 pt-6 shrink-0 bg-white">
        <h1 className="text-lg font-semibold border-b text-black border-light-gray pb-6">
          {addressDraft.isEditing ? "ویرایش آدرس" : " افزودن آدرس جدید"}
        </h1>
        <button
          onClick={onClose}
          className="cursor-pointer absolute left-4 top-6 text-dark-gray"
        >
          <IoClose size={25} />
        </button>
      </div>

      <div className="flex flex-col gap-3 w-full px-7 py-6 flex-1 min-h-0 overflow-y-auto">
        <StaticAddressMap label="ویرایش موقعیت" />
        <p className="text-sm">آدرس براساس مکان انتخاب شده</p>
        <div className="text-black border border-light-gray p-2 bg-gray-50 rounded-lg text-lg">
          {addressDraft.draft.detail}
        </div>
        <p className="text-sm">
          اگر آدرس نادرست است، می‌توانید از ثبت دستی آدرس استفاده کنید.
        </p>
        <button
          className="w-fit flex items-center cursor-pointer"
          onClick={() => dispatch(setStep("manual"))}
        >
          <span className="text-dark-blue">ثبت دستی آدرس</span>
          <MdOutlineKeyboardArrowLeft size={20} />
        </button>

        <AddAddressForm />
      </div>

      <div className="p-6 border-t bg-white border-light-gray sticky flex justify-end bottom-0 z-[2000] shadow-[0_-1px_2px_rgba(0,0,0,0.08)]">
        <button
          type="submit"
          form="addressForm"
          className="text-white bg-primary-blue p-2 py-3 rounded-lg w-1/4 max-md:w-2/4 cursor-pointer"
        >
          تایید و ادامه
        </button>
      </div>
    </div>
  );
}

export default DetailsStep;
