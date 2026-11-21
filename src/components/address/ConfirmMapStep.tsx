import { useAppSelector } from "@/hooks/useAppSelector";
import { IoClose } from "react-icons/io5";
import { SlLocationPin } from "react-icons/sl";
import { FiEdit3 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { setStep } from "@/store/ui/addressDraftSlice";
import { useEffect, useRef } from "react";
import { useNeshanMap } from "@/hooks/useNeshanMap";
import { CIRCLE_RADIUS } from "@/constants/neshanMap";

interface ManualStepProps {
  onClose: () => void;
}

function ConfirmMapStep({ onClose }: ManualStepProps) {
  const address = useAppSelector((state) => state.addressDraft);
  const dispatch = useDispatch();
  const mapEl = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<any>(null);

  const addressPosition = address.draft.position;

  const addressDraft = address.draft;

  const { mapPosition, mapRef } = useNeshanMap({
    mapEl,
    position: address.draft.position,
  });

  useEffect(() => {
    if (!mapRef.current || !addressPosition) return;
    const circle = window.L.circle(
      [addressPosition?.lat, addressPosition?.lng],
      {
        radius: CIRCLE_RADIUS,
        color: "#2563eb",
        fillColor: "#2563eb",
        fillOpacity: 0.15,
      },
    ).addTo(mapRef.current);

    circleRef.current = circle;

    return () => {
      circle.remove?.();
      circleRef.current = null;
    };
  }, []);

  const isOutside =
    addressPosition && mapPosition
      ? window.L.latLng(mapPosition.lat, mapPosition.lng).distanceTo(
          window.L.latLng(addressPosition.lat, addressPosition.lng),
        ) > CIRCLE_RADIUS
      : false;

  useEffect(() => {
    if (!circleRef.current) return;
    circleRef.current.setStyle({
      color: isOutside ? "#dc2626" : "#2563eb",
      fillColor: isOutside ? "#dc2626" : "#2563eb",
    });
  }, [isOutside]);

  const handleConfirm = () => {
    dispatch(setStep("confirm"));
  };

  return (
    <div className="text-dark-gray flex flex-col gap-5 h-full">
      <div className="px-5 pt-6 shrink-0 bg-white">
        <div className="border-b text-black border-light-gray pb-4">
          <h1 className="text-lg font-semibold">تایید موقعیت مکانی</h1>
          <p className="text-sm text-gray-400 mt-2">
            موقعیت مکانی شما بر اساس آدرس مشخص شده است.
          </p>
        </div>
        <button
          onClick={onClose}
          className="cursor-pointer absolute left-4 top-6 text-dark-gray"
        >
          <IoClose size={25} />
        </button>
      </div>
      <div className="px-5 flex flex-col gap-2">
        <button
          type="button"
          aria-label="ویرایش آدرس"
          onClick={() => dispatch(setStep("manual"))}
          className="w-full border border-lightest-gray rounded-lg flex items-center justify-between p-4 text-dark-gray cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <SlLocationPin size={20} />
            <span>{addressDraft.detail}</span>
          </div>
          <FiEdit3 size={20} />
        </button>
        <div>
          <div className="flex flex-col relative">
            <div ref={mapEl} className="h-[400px] w-full"></div>
            <div className="pointer-events-none z-[1000] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
              <div className="text-white rounded-full bg-primary-blue px-3 py-2 text-xs whitespace-nowrap">
                موقعیت تحویل سفارش
              </div>
              <div className="w-0.5 h-4 bg-primary-blue mx-auto" />
              <div className="w-2 h-[2.5px] bg-primary-blue rounded-2xl mx-auto" />
            </div>
          </div>
        </div>
        <button
          onClick={handleConfirm}
          type="button"
          className={`text-white w-full bg-primary-blue p-2 rounded-lg text-lg cursor-pointer`}
        >
          تایید و ادامه
        </button>
      </div>
    </div>
  );
}

export default ConfirmMapStep;
