import { updateAddressOptions } from "@/api/profileQueries";
import EditADeleteDropdown from "@/components/EditADeleteDropdown";
import { useAppSelector } from "@/hooks/useAppSelector";
import { resetDraft, startEditing } from "@/store/ui/addressDraftSlice";
import { hideModal } from "@/store/ui/uiSlice";
import type { Address } from "@/types/profileTypes";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import { useMutation } from "@tanstack/react-query";
import type { KeyboardEvent, MouseEvent as ReactMouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

interface MyAddressProps {
  addressDetails: Address;
  showAddAddressModal: () => void;
}

function MyAddress({ addressDetails, showAddAddressModal }: MyAddressProps) {
  const dispatch = useDispatch();
  const [showDropDown, setShowDropDown] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const currentConfirmationModal = useAppSelector(
    (state) => state.ui.confirmationModal,
  );

  console.log(addressDetails);

  const { mutate: mutateUpdateAddress } = useMutation({
    ...updateAddressOptions(),
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      dispatch(resetDraft());
      dispatch(hideModal());
    },
  });

  useEffect(() => {
    if (!showDropDown || currentConfirmationModal === "address") return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowDropDown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef, showDropDown, currentConfirmationModal]);

  const handleEditAddress = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dispatch(startEditing(addressDetails));
    showAddAddressModal();
  };

  const handleUpdateAddress = () => {
    mutateUpdateAddress({ ...addressDetails, isDefault: true });
  };

  const handleClick = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleUpdateAddress();
    }
  };

  return (
    <div
      onClick={handleUpdateAddress}
      tabIndex={0}
      role="button"
      onKeyDown={handleClick}
      className={`grid grid-cols-[auto_1fr_auto] items-start justify-baseline gap-4 border ${addressDetails.isDefault ? "border-dark-gray " : "border-light-gray"} rounded-lg py-4 px-6`}
    >
      <CiLocationOn size={25} className="text-primary-blue" />
      <div className="flex flex-col gap-1 text-dark-gray">
        <p className="text-dark-blue">{addressDetails.addressName}</p>
        <p>{addressDetails.detail}</p>
        <p className="flex items-center gap-1">
          <span>کد پستی: </span>
          <span>{addressDetails.postalCode}</span>
        </p>
        <p className="flex items-center gap-1">
          <span>گیرنده:</span>
          <span className="flex gap-2">
            <span className="leading-7">{addressDetails.receiverName}</span>
            <span>|</span>
            <span>
              {phoneNumberFormatter(addressDetails.receiverPhone ?? "")}
            </span>
          </span>
        </p>
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        ref={menuRef}
        className="relative"
      >
        <button
          onClick={() => setShowDropDown((pre) => !pre)}
          aria-label="گزینه های بیشتر"
          className="cursor-pointer"
        >
          <BsThreeDotsVertical />
        </button>
        {showDropDown && (
          <EditADeleteDropdown
            protect={true}
            onEdit={handleEditAddress}
            addressId={addressDetails._id ?? ""}
          />
        )}
      </div>
    </div>
  );
}

export default MyAddress;
