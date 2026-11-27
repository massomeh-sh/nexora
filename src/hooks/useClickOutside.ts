import { useEffect, useRef } from "react";

function useClickOutside<T extends HTMLElement = HTMLDivElement>(
  callback: () => void,
) {
  const dropdownRef = useRef<T>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [callback]);

  return dropdownRef;
}

export default useClickOutside;
