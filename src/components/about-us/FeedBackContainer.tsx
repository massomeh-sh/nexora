import { useRef, useState } from "react";
import FeedBack from "./FeedBack";
import { feedbacks } from "@/constants/feedbacks";
import type { SwiperDirection } from "@/types/aboutUs";

const SWIPE_THRESHOLD = 100;

interface FeedBackProps {
  activeIndex: number;
  direction: SwiperDirection | null;
  onNext: () => void;
  onPrev: () => void;
  onAnimatedEnd: () => void;
}

function FeedBackContainer({
  activeIndex,
  direction,
  onNext,
  onPrev,
  onAnimatedEnd,
}: FeedBackProps) {
  const startY = useRef<number>(0);
  const isDragging = useRef<boolean>(false);
  const activePointerId = useRef<number | null>(null);

  const [offsetY, setOffsetY] = useState(0);
  const [isGrabbing, setIsGrabbing] = useState<boolean>(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (isDragging.current) return;
    if (direction !== null) return;
    if (feedbacks.length < 2) return;

    startY.current = e.clientY;
    isDragging.current = true;
    activePointerId.current = e.pointerId;

    setIsGrabbing(true);

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    if (e.pointerId !== activePointerId.current) return;
    if (direction !== null) return;

    const distance = e.clientY - startY.current;

    setOffsetY(distance);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    if (e.pointerId !== activePointerId.current) return;

    const distance = e.clientY - startY.current;

    isDragging.current = false;
    activePointerId.current = null;

    setIsGrabbing(false);

    if (direction !== null) return;

    if (distance <= -SWIPE_THRESHOLD) {
      onNext();
    } else if (distance >= SWIPE_THRESHOLD) {
      onPrev();
    } else {
      setOffsetY(0);
    }
  };

  const resetDragging = () => {
    isDragging.current = false;
    activePointerId.current = null;

    setIsGrabbing(false);
    setOffsetY(0);
  };

  const stopDragging = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== activePointerId.current) return;

    resetDragging();
  };

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.propertyName !== "opacity") return;
    if (direction === null) return;

    resetDragging();

    onAnimatedEnd();
  };

  const total = feedbacks.length;

  const isMovingPrev =
    direction === "prev" || (direction === null && offsetY > 0);

  const step = isMovingPrev ? -1 : 1;

  const visibleCards = Array.from(
    { length: Math.min(3, total) },
    (_, index) => feedbacks[(activeIndex + index * step + total) % total],
  );

  const translateY =
    direction === "next" ? -400 : direction === "prev" ? 400 : offsetY;
  const rotation = Math.max(-25, Math.min(25, -translateY / 12));

  return (
    <div className="relative h-80">
      {visibleCards.map((card, index) => {
        const isFront = index === 0;

        return (
          <div
            key={card.id}
            onPointerDown={isFront ? handlePointerDown : undefined}
            onPointerMove={isFront ? handlePointerMove : undefined}
            onPointerUp={isFront ? handlePointerUp : undefined}
            onPointerCancel={isFront ? stopDragging : undefined}
            onLostPointerCapture={isFront ? stopDragging : undefined}
            onDragStart={(e) => e.preventDefault()}
            onTransitionEnd={isFront ? handleTransitionEnd : undefined}
            style={
              isFront
                ? {
                    transform: `translateY(${translateY}px) rotate(${rotation}deg)`,
                    opacity: direction !== null ? 0 : 1,
                  }
                : undefined
            }
            className={`absolute inset-0 bg-white border border-light-gray rounded-2xl shadow-sm p-6 h-64 select-none ${isFront ? "z-30 touch-none" : index === 1 ? "z-20 rotate-2 -translate-y-5 pointer-events-none" : "z-10 scale-95 translate-y-5 -rotate-2 pointer-events-none"} ${isGrabbing && isFront && direction === null ? "transition-none cursor-grabbing" : "transition-[transform,opacity,translate,rotate,scale] duration-500 ease-in-out"} ${isFront && !isGrabbing ? "cursor-grab" : ""}`}
          >
            <FeedBack feedBack={card} />
          </div>
        );
      })}
    </div>
  );
}

export default FeedBackContainer;
