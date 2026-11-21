import { useAppSelector } from "@/hooks/useAppSelector";
import { setStep } from "@/store/ui/addressDraftSlice";
import { useEffect, useRef } from "react";
import { MdOutlineEditLocation } from "react-icons/md";
import { useDispatch } from "react-redux";

interface StaticAddressMapProps {
  label: string;
}

function StaticAddressMap({ label }: StaticAddressMapProps) {
  const dispatch = useDispatch();
  const addressDraft = useAppSelector((state) => state.addressDraft.draft);
  const mapRef = useRef<any>(null);
  const mapEl = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mapRef.current) return;
    if (!addressDraft.position) return;

    const map = new window.L.Map(mapEl.current, {
      key: import.meta.env.VITE_NESHAN_WEB_KEY,
      maptype: "standard-day",
      poi: false,
      traffic: false,
      center: [addressDraft.position?.lat, addressDraft.position?.lng],
      zoom: 16,
      dragging: false,
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      keyboard: false,
    });

    mapRef.current = map;

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(mapEl.current!);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, [addressDraft.position]);

  return (
    <button
      type="button"
      onClick={() => dispatch(setStep("map"))}
      aria-label="ویرایش آدرس از روی نقشه"
      className="relative cursor-pointer z-[500]"
    >
      <div ref={mapEl} className="h-[180px] w-full rounded-lg"></div>
      <div className="absolute top-1/2 left-1/2 z-[1000] -translate-x-1/2 -translate-y-full">
        <div className="flex items-center gap-1 text-white rounded-full bg-primary-blue px-3 py-2 text-xs whitespace-nowrap">
          <span>
            <MdOutlineEditLocation size={18} />
          </span>
          {label}
        </div>
        <div className="w-0.5 h-4 bg-primary-blue mx-auto" />
        <div className="w-2 h-[2.5px] bg-primary-blue rounded-2xl mx-auto" />
      </div>
    </button>
  );
}

export default StaticAddressMap;
