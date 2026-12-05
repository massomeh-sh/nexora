import { type JSX } from "react";
import ProductCard from "@/components/product/ProductCard.tsx";
import type { Product } from "../../types/product.ts";
import { Link } from "react-router";
import { useHorizontalSlider } from "@/hooks/useHorizontalSlider.ts";
import { FaAngleLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

interface OfferSliderProps {
  dealProducts: Product[];
}

function OfferSlider({ dealProducts }: OfferSliderProps): JSX.Element {
  const {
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
  } = useHorizontalSlider(dealProducts);

  return (
    <div className="relative overflow-hidden">
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          className="cursor-pointer bg-white border absolute left-2 top-1/2 -translate-y-1/2 z-10 text-gray-500 border-gray-500 rounded-full p-2 max-lg:hidden"
        >
          <HiOutlineChevronLeft size={25} />
        </button>
      )}
      <div
        ref={offerSliderRef}
        onScroll={updateArrow}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleClickCapture}
        className="flex gap-2 overflow-x-auto scrollbar-none scroll-smooth select-none"
      >
        {dealProducts.map((product: Product) => (
          <ProductCard key={product._id} product={product} />
        ))}
        <div className="bg-white min-w-[220px] max-lg:min-w-[150px] bg-lightest-gray p-4 max-lg:p-2 flex justify-center items-center ml-3">
          <Link
            to="/incredible-offers"
            className="flex items-center justify-center flex-col gap-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="max-lg:border max-lg:rounded-full"
              fill="none"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M11.7071 4.29289C12.0976 4.68342 12.0976 5.31658 11.7071 5.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L11.7071 18.2929C12.0976 18.6834 12.0976 19.3166 11.7071 19.7071C11.3166 20.0976 10.6834 20.0976 10.2929 19.7071L3.29289 12.7071C3.10536 12.5196 3 12.2652 3 12C3 11.7348 3.10536 11.4804 3.29289 11.2929L10.2929 4.29289C10.6834 3.90237 11.3166 3.90237 11.7071 4.29289Z"
                fill="#000000"
              />
            </svg>
            <p className="max-lg:text-sm">مشاهده همه</p>
          </Link>
        </div>
      </div>
      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="cursor-pointer bg-white absolute right-2 top-1/2 -translate-y-1/2 z-10 text-gray-500 border border-gray-500 rounded-full p-2 max-lg:hidden"
        >
          <HiOutlineChevronRight size={25} />
        </button>
      )}
    </div>
  );
}

export default OfferSlider;
