import { IoClose } from "react-icons/io5";
import AddressMap from "./AddressMap";
import { useAppSelector } from "@/hooks/useAppSelector";

interface MapStepProps {
  onClose: () => void;
}

function MapStep({ onClose }: MapStepProps) {
  const addressDraft = useAppSelector((state) => state.addressDraft);
  const isEditing = addressDraft.isEditing;

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col p-6 relative shrink-0">
        <button onClick={onClose} className="cursor-pointer">
          <IoClose className="absolute left-4 top-6 text-dark-gray" size={25} />
        </button>
        <div className="border-b-2 border-light-gray pb-6">
          <h1 className="text-lg font-semibold">
            {isEditing ? "ویرایش آدرس" : "انتخاب موقعیت مکانی"}
          </h1>
          <p className="text-gray-400 text-sm mt-3">
            سفارش‌های شما به موقعیتی که انتخاب می‌کنید ارسال می‌شود. لطفاً
            موقعیت مکانی را دقیق انتخاب کنید تا از تأخیر در تحویل جلوگیری شود.
          </p>
        </div>
      </div>
      <div className="px-6 flex-1 min-h-0 flex flex-col">
        <AddressMap key={addressDraft.draft._id ?? "new"} />
      </div>
    </div>
  );
}

export default MapStep;
