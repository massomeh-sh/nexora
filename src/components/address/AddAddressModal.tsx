import { useAppSelector } from "@/hooks/useAppSelector";
import { hideModal } from "@/store/ui/uiSlice";
import Modal from "@/UI/modal/Modal";
import { useDispatch } from "react-redux";
import MapStep from "./MapStep";
import DetailsStep from "./DetailsStep";
import ManualStep from "./ManualStep";
import ConfirmStep from "./ConfirmStep";
import { resetDraft } from "@/store/ui/addressDraftSlice";
import ConfirmMapStep from "./ConfirmMapStep";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

function AddAddressModal() {
  const currentModal = useAppSelector((state) => state.ui.currentModal);
  const step = useAppSelector((state) => state.addressDraft.step);
  const dispatch = useDispatch();

  const handleCloseModal = () => {
    dispatch(resetDraft());
    dispatch(hideModal());
  };

  const isOpen = currentModal === "addAddress";

  let currentStep;

  if (step === "map") {
    currentStep = <MapStep onClose={handleCloseModal} />;
  } else if (step === "details") {
    currentStep = <DetailsStep onClose={handleCloseModal} />;
  } else if (step === "confirm") {
    currentStep = <ConfirmStep onClose={handleCloseModal} />;
  } else if (step === "manual") {
    currentStep = <ManualStep onClose={handleCloseModal} />;
  } else {
    currentStep = <ConfirmMapStep onClose={handleCloseModal} />;
  }

  useLockBodyScroll(isOpen);

  return (
    <Modal
      open={isOpen}
      close={handleCloseModal}
      className="w-[40%] m-auto rounded-lg h-[80vh] overflow-hidden! max-2xl:fixed max-2xl:inset-0 max-2xl:w-full! max-2xl:h-dvh! max-2xl:max-h-none max-2xl:max-w-none max-2xl:rounded-none! max-2xl:m-0!"
    >
      {currentStep}
    </Modal>
  );
}

export default AddAddressModal;
