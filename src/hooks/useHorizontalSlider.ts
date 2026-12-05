import type { Product } from "@/types/product";
import { useCallback, useEffect, useRef, useState } from "react";

const LAST_CARD_WIDTH = 184;

export function useHorizontalSlider(data: Product[]) {
  const offerSliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const hasMoved = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const [showLeftArrow, setShowLeftArrow] = useState<boolean>(false);
  const [showRightArrow, setShowRightArrow] = useState<boolean>(false);

  const updateArrow = useCallback(() => {
    const el = offerSliderRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const isRtl = getComputedStyle(el).direction === "rtl";

    const maxScroll = isRtl ? 0 : scrollWidth - clientWidth;
    const minScroll = isRtl ? -(scrollWidth - clientWidth) : 0;

    const atLeftMost = scrollLeft <= minScroll + 1;
    const atRightMost = scrollLeft >= maxScroll - 1;

    setShowLeftArrow(!atLeftMost);
    setShowRightArrow(!atRightMost);

    const scrollRange = scrollWidth - clientWidth;
    if (scrollRange <= 0) {
      el.style.setProperty("--p", "1");
      return;
    }

    const scrolled = Math.abs(scrollLeft);
    const start = scrollRange - LAST_CARD_WIDTH;
    const passed = scrolled - start;
    const raw = passed / LAST_CARD_WIDTH;
    const progress = Math.min(1, Math.max(0, raw));

    el.style.setProperty("--p", String(progress));
  }, []);

  useEffect(() => {
    updateArrow();
  }, [data, updateArrow]);

  const scrollRight = (): void => {
    offerSliderRef.current?.scrollBy({
      left: 150,
    });
  };

  const scrollLeft = (): void => {
    offerSliderRef.current?.scrollBy({
      left: -150,
    });
  };

  const handlePointerDown = (e: React.PointerEvent): void => {
    const el = offerSliderRef.current;
    if (!el) return;

    isDragging.current = true;
    hasMoved.current = false;
    startX.current = e.clientX;
    scrollLeftStart.current = el.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent): void => {
    if (!isDragging.current) return;
    const el = offerSliderRef.current;
    if (!el) return;

    const move = e.clientX - startX.current;

    if (!hasMoved.current && Math.abs(move) > 5) {
      hasMoved.current = true;
      el.setPointerCapture(e.pointerId);
    }

    if (hasMoved.current) {
      el.scrollLeft = scrollLeftStart.current - move;
    }
  };

  const handlePointerUp = (e: React.PointerEvent): void => {
    isDragging.current = false;
    const el = offerSliderRef.current;
    if (hasMoved.current && el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerCancel = (): void => {
    isDragging.current = false;
    hasMoved.current = false;
  };

  const handleClickCapture = (e: React.MouseEvent): void => {
    if (hasMoved.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return {
    showLeftArrow,
    scrollLeft,
    offerSliderRef,
    updateArrow,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleClickCapture,
    showRightArrow,
    scrollRight,
  };
}
