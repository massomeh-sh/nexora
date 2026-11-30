import { getAddressFromPosition } from "@/api/geo";
import { useAppSelector } from "@/hooks/useAppSelector";
import { useNeshanMap } from "@/hooks/useNeshanMap";
import { setStep, updateDraft } from "@/store/ui/addressDraftSlice";
import DotsSpinner from "@/UI/DotsSpinner";
import { useMutation } from "@tanstack/react-query";
import { useRef } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

declare global {
  interface Window {
    L: any;
  }
}

function AddressMap() {
  const address = useAppSelector((state) => state.addressDraft);
  const addressDraft = address.draft;

  const userData = useAppSelector((state) => state.user);
  const mapEl = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();

  const name = `${userData.firstName} ${userData.lastName}`;

  const { mutate: addLocation, isPending } = useMutation({
    mutationFn: getAddressFromPosition,
    onSuccess: (data, variables) => {
      const receiverPhone = userData.phone;

      if (!name || !receiverPhone) {
        toast.error("نام و شماره ی دریافت کننده مشخص نیست");
        return;
      }

      dispatch(
        updateDraft({
          city: data.city,
          province: data.state,
          detail: data.formatted_address,
          position: variables,
          receiverPhone,
          receiverName: name,
        }),
      );

      dispatch(setStep("details"));
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const { mapPosition, center } = useNeshanMap({
    mapEl,
    position: addressDraft.position,
  });

  const positionHasChanged =
    address.isEditing ||
    (mapPosition !== undefined &&
      (Math.abs(mapPosition.lat - center[0]) > 0.0001 ||
        Math.abs(mapPosition.lng - center[1]) > 0.0001));

  const handleAddLocation = () => {
    if (!mapPosition) return;

    addLocation(mapPosition);
  };

  const handleAddAddressManually = () => {
    dispatch(
      updateDraft({
        receiverName: name ?? "امیر",
        receiverPhone: userData.phone ?? "0995580045",
      }),
    );

    dispatch(setStep("manual"));
  };

  return (
    <div className="relative flex flex-col gap-5 h-full">
      <div ref={mapEl} className="h-[400px] w-full shrink-0"></div>
      <div className="pointer-events-none z-[1000] absolute top-1/2 max-2xl:top-1/3 left-1/2 -translate-x-1/2 -translate-y-full">
        <div className="text-white rounded-full bg-primary-blue px-3 py-2 text-xs whitespace-nowrap">
          موقعیت تحویل سفارش
        </div>
        <div className="w-0.5 h-4 bg-primary-blue mx-auto" />
        <div className="w-2 h-[2.5px] bg-primary-blue rounded-2xl mx-auto" />
      </div>
      <div className="flex items-center justify-between gap-3 text-lg mt-auto pb-6">
        <button
          onClick={handleAddAddressManually}
          type="button"
          className="w-full p-3 border border-primary-blue rounded-lg text-primary-blue cursor-pointer"
        >
          ثبت دستی آدرس
        </button>
        <button
          type="button"
          disabled={isPending || !positionHasChanged}
          onClick={handleAddLocation}
          className={`w-full p-3 ${positionHasChanged ? "bg-primary-blue" : "bg-light-gray"} rounded-lg text-white cursor-pointer`}
        >
          {isPending ? (
            <div className="p-3">
              <DotsSpinner className="bg-light-gray" />
            </div>
          ) : (
            "ثبت موقعیت مکانی"
          )}
        </button>
      </div>
    </div>
  );
}

export default AddressMap;
