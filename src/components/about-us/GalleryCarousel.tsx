import { membersData } from "@/constants/personalData";
import MemberSocialMedia from "./MemberSocialLinks";
import React, { useRef, useState } from "react";

const DRAG_THRESHOLD = 5;

function GalleryCarousel() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const isPointerDown = useRef<boolean>(false);
  const isDragging = useRef<boolean>(false);
  const startX = useRef<number>(0);
  const startScrollLeft = useRef<number>(0);
  const activePointerId = useRef<number | null>(null);
  const preventClick = useRef<boolean>(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (e.button !== 0) return;

    const gallery = e.currentTarget;

    isPointerDown.current = true;
    isDragging.current = false;
    startX.current = e.clientX;
    startScrollLeft.current = gallery.scrollLeft;

    activePointerId.current = e.pointerId;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current) return;
    if (e.pointerType !== "mouse") return;
    if (e.pointerId !== activePointerId.current) return;

    const gallery = e.currentTarget;

    const distance = e.clientX - startX.current;

    if (!isDragging.current) {
      if (Math.abs(distance) < DRAG_THRESHOLD) {
        return;
      }
    }

    isDragging.current = true;
    preventClick.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsGrabbing(true);
    gallery.scrollLeft = startScrollLeft.current - distance;
  };

  const handleStopDragging = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== activePointerId.current) return;

    isPointerDown.current = false;
    isDragging.current = false;
    activePointerId.current = null;
    setIsGrabbing(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (preventClick.current && e.detail !== 0) {
      e.preventDefault();
      e.stopPropagation();

      preventClick.current = false;
    }
  };

  return (
    <div
      ref={galleryRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handleStopDragging}
      onPointerCancel={handleStopDragging}
      onLostPointerCapture={handleStopDragging}
      onClickCapture={handleClickCapture}
      className={`select-none overflow-x-auto [scrollbar-width:none] ${isGrabbing ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory scroll-smooth"}`}
    >
      <ul className="flex items-start gap-3">
        {membersData.map((m) => (
          <li
            key={m.id}
            className="flex flex-col items-center justify-center group shrink-0 w-[calc((100%-36px)/4)] max-md:w-[calc((100%-12px)/2)] snap-start"
          >
            <div className="aspect-[4/3] max-lg:aspect-[4/4] w-full relative overflow-hidden border border-lightest-gray rounded-2xl">
              <img
                draggable={false}
                src={m.image}
                className="object-cover object-[center_10%] rounded-2xl  w-full h-full shrink-0"
              />
              <div className="absolute bottom-0 left-0 max-lg:w-full lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-full lg:scale-0 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:transition-all lg:duration-500">
                <MemberSocialMedia />
              </div>
            </div>
            <h3 className="mt-5 max-lg:mt-2">{m.name}</h3>
            <p className="text-dark-gray text-sm">{m.role}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GalleryCarousel;
