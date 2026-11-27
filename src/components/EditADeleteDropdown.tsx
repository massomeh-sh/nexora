import { GrEdit } from "react-icons/gr";
import { MdDeleteOutline } from "react-icons/md";
import RemoveAddressConfirmationModal from "./amazingOffers/RemoveAddressConfirmationModal";
import { useDispatch } from "react-redux";
import { showConfirmationModal } from "@/store/ui/uiSlice";
import { updateDraft } from "@/store/ui/addressDraftSlice";
import type { MouseEvent } from "react";

interface EditADeleteDropdownProps {
  onEdit: (e: MouseEvent<HTMLButtonElement>) => void;
  onDelete?: () => void;
  protect?: boolean;
  addressId?: string;
}

function EditADeleteDropdown({
  onEdit,
  onDelete,
  protect,
  addressId,
}: EditADeleteDropdownProps) {
  const dispatch = useDispatch();

  const handleDeleteAddress = () => {
    if (protect) {
      if (!addressId) return;
      dispatch(updateDraft({ _id: addressId }));
      return dispatch(showConfirmationModal("address"));
    }

    if (onDelete) onDelete();
  };

  return (
    <>
      <div className="absolute top-full mt-1 left-2 z-10 shadow-[0_0_4px_0_rgba(0,0,0,0.2)] bg-white w-50 py-2 rounded-lg flex flex-col gap-2">
        <button
          onClick={onEdit}
          type="button"
          className="flex items-center justify-start gap-3 w-full hover:bg-lightest-gray px-4 py-2 cursor-pointer"
        >
          <GrEdit size={18} className="shrink-0" />
          <span className="text-darkest-gray">ویرایش </span>
        </button>
        <button
          onClick={handleDeleteAddress}
          type="button"
          className="w-full hover:bg-lightest-gray flex items-center justify-start gap-2 text-primary-red px-4 py-2 cursor-pointer"
        >
          <MdDeleteOutline size={20} className="shrink-0" />
          <span className="text-darkest-gray">حذف </span>
        </button>
      </div>
      <RemoveAddressConfirmationModal />
    </>
  );
}

export default EditADeleteDropdown;
