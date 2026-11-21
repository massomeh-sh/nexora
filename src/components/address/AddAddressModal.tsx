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

function AddAddressModal() {
  const currentModal = useAppSelector((state) => state.ui.currentModal);
  const step = useAppSelector((state) => state.addressDraft.step);
  const dispatch = useDispatch();

  const handleCloseModal = () => {
    dispatch(resetDraft());
    dispatch(hideModal());
  };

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

  return (
    <Modal
      open={currentModal === "addAddress"}
      close={handleCloseModal}
      className="w-[40%] m-auto rounded-lg h-[80vh] overflow-hidden!"
    >
      {currentStep}
    </Modal>
  );
}

export default AddAddressModal;
