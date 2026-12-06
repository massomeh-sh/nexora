import { useGetAllProducts } from "@/hooks/useGetAllProducts";
import ProductCardSkeleton from "@/skeleton/ProductCardSkeleton";
import ProductShelfCard from "./ProductShelfCard";
import { useHorizontalSlider } from "@/hooks/useHorizontalSlider";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";
import ViewAllCard from "./ViewAllCard";
import { RiArrowLeftSLine } from "react-icons/ri";
import { Link } from "react-router";

interface ProductShelfProps {
  title: string;
  subtitle: string;
  category: string;
}

function ProductShelf({ title, subtitle, category }: ProductShelfProps) {
  const { data, isLoading } = useGetAllProducts({
    category,
    limit: "8",
  });

  const selectedImages = data?.data.map((p) => p.images?.[0]);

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
  } = useHorizontalSlider(data?.data ?? []);

  return (
    <section className="rounded-2xl lg:bg-white lg:px-6 py-6 max-lg:py-0 max-lg:-ml-6 overflow-hidden relative">
      <div className="mb-6 flex items-center justify-between ">
        <div>
          <h2 className="text-xl font-bold max-lg:text-lg">{title}</h2>
          <p className="mt-2 text-sm text-gray-500 max-lg:text-darkest-gray">
            {subtitle}
          </p>
        </div>

        <Link
          to={`/products?category=${category}`}
          className="text-darkest-gray max-lg:pl-6 max-lg:text-darkest-gray lg:bg-lightest-gray px-2 py-1 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors duration-200 cursor-pointer max-lg:text-sm"
        >
          <span>مشاهده همه</span>
          <RiArrowLeftSLine />
        </Link>
      </div>

      {isLoading ? (
        <ul className="flex gap-4 max-lg:gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <ProductCardSkeleton
              key={i}
              className="rounded-2xl bg-white max-lg:p-3"
            />
          ))}
        </ul>
      ) : (
        <div
          ref={offerSliderRef}
          onScroll={updateArrow}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleClickCapture}
          className="overflow-x-auto scroll-smooth select-none scrollbar-none"
        >
          {showLeftArrow && (
            <button
              onClick={scrollLeft}
              className={`cursor-pointer bg-white border absolute left-4 top-1/2 -translate-y-1/2 z-10 text-gray-500 border-gray-500 rounded-full p-2 ${(data?.data?.length ?? 0 < 7) ? "hidden" : "block"} max-lg:hidden`}
            >
              <HiOutlineChevronLeft size={25} />
            </button>
          )}
          <ul className="flex gap-4 max-lg:gap-3">
            {data?.data.map((p) => (
              <li key={p._id}>
                <ProductShelfCard product={p} />
              </li>
            ))}
            <li className="max-lg:pl-6">
              <ViewAllCard
                images={selectedImages?.slice(0, 3)}
                href={`/products?category=${category}`}
              />
            </li>
          </ul>
        </div>
      )}
      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="cursor-pointer bg-white border absolute right-4 top-1/2 -translate-y-1/2 z-10 text-gray-500 border-gray-500 rounded-full p-2 max-lg:hidden"
        >
          <HiOutlineChevronRight size={25} />
        </button>
      )}
    </section>
  );
}

export default ProductShelf;
