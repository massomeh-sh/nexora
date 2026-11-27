import { removeAddress } from "@/api/user";
import { keys } from "@/api/queryKeys";
import { useAppSelector } from "@/hooks/useAppSelector";
import { resetDraft } from "@/store/ui/addressDraftSlice";
import { hideConfirmationModal } from "@/store/ui/uiSlice";
import ConfirmationModal from "@/UI/ConfirmationModal";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

function RemoveAddressConfirmationModal() {
  const dispatch = useDispatch();
  const addressDraft = useAppSelector((state) => state.addressDraft.draft);

  const currentConfirmation = useAppSelector(
    (state) => state.ui.confirmationModal,
  );

  const { mutate } = useMutation({
    mutationKey: keys.me.addresses(),
    mutationFn: removeAddress,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      dispatch(hideConfirmationModal());
    },
  });

  const handleRemoveAddress = () => {
    if (!addressDraft._id) return;
    mutate(addressDraft._id);
  };

  const handleClose = () => {
    dispatch(resetDraft());
    dispatch(hideConfirmationModal());
  };

  return (
    <ConfirmationModal
      open={currentConfirmation === "address"}
      title="حذف آدرس"
      message="آیا از حذف این آدرس از لیست آدرس ها اطمینان دارید؟"
      onConfirm={handleRemoveAddress}
      onClose={handleClose}
    ></ConfirmationModal>
  );
}

export default RemoveAddressConfirmationModal;
