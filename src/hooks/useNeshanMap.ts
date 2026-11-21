import { DEFAULTCENTER } from "../constants/neshanMap";
import React, { useEffect, useRef, useState } from "react";

interface useNeshanMapProps {
  mapEl: React.RefObject<HTMLDivElement | null>;
  position?: { lat: number; lng: number };
}

export function useNeshanMap({ mapEl, position }: useNeshanMapProps) {
  const mapRef = useRef<any>(null);
  const [center] = useState<[number, number]>(() =>
    position ? [position.lat, position.lng] : DEFAULTCENTER,
  );
  const [mapPosition, setMapPostion] = useState<
    | {
        lat: number;
        lng: number;
      }
    | undefined
  >(position ?? undefined);

  useEffect(() => {
    if (mapRef.current) return;

    const map = new window.L.Map(mapEl.current, {
      key: import.meta.env.VITE_NESHAN_WEB_KEY,
      maptype: "standard-day",
      poi: false,
      traffic: false,
      center,
      zoom: 13,
    });
    mapRef.current = map;

    map.setView(center, 13);

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(mapEl.current!);

    map.on("moveend", () => {
      const c = map.getCenter();
      setMapPostion({ lat: c.lat, lng: c.lng });
    });

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return { mapPosition, center, mapRef };
}
