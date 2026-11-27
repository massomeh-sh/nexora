import Modal from "../../UI/modal/Modal.tsx";
import { useHashOverlay } from "../../hooks/useHashOverlay.ts";
import StandPoint from "./StandPoint.tsx";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll.ts";
import type { EditableReview } from "@/types/profileTypes.ts";

interface ProductStandPointProps {
  review: EditableReview | undefined;
  open?: boolean;
  onClose?: () => void;
  productId?: string;
}

function ProductStandPoint({
  review,
  open,
  onClose,
  productId,
}: ProductStandPointProps) {
  const { close, isOpen: hashIsOpen } = useHashOverlay("add-comment");

  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const isOpen = open ?? hashIsOpen;
  const handleClose = onClose ?? close;

  useLockBodyScroll(isOpen);

  if (isDesktop) {
    return (
      <>
        <Modal
          open={isOpen}
          close={handleClose}
          className="m-auto w-lg rounded-lg max-lg:hidden"
        >
          <StandPoint
            key={review?._id ?? "new"}
            close={handleClose}
            review={review}
            productId={productId}
          />
        </Modal>
      </>
    );
  }

  return (
    <div
      className={`fixed h-dvh flex flex-col bg-white z-[110] inset-0 transition-all duration-300 ${isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-full opacity-0 pointer-events-none"}`}
    >
      {isOpen && (
        <StandPoint
          key={review?._id ?? "new"}
          close={handleClose}
          review={review}
          productId={productId}
        />
      )}
    </div>
  );
}

export default ProductStandPoint;
