import { setSelectedProduct, showConfirmationModal } from "@/store/ui/uiSlice";
import type { Confirmation } from "@/store/ui/uiTypes";
import type { Product } from "@/types/product";
import DiscountPrice from "@/UI/DiscountPrice";
import { getDiscountPercent } from "@/utils/getDiscountPercent";
import { getFinalPrice } from "@/utils/getFinalPrice";
import { priceFormatter } from "@/utils/priceFormatter";
import { LuShoppingCart } from "react-icons/lu";
import { MdDeleteOutline } from "react-icons/md";
import { useDispatch } from "react-redux";
import CompareIcon from "../../assets/icons/compare.svg?react";
import { addToCompare } from "@/store/compare/compareSlice";
import { useNavigate } from "react-router";
import type React from "react";

interface ProfileCardProps {
  product: Product;
  cardName: Confirmation;
}

function ProfileCard({ product, cardName }: ProfileCardProps) {
  const discountPercent = getDiscountPercent(product);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDeleteItem = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setSelectedProduct(product));
    dispatch(showConfirmationModal(cardName));
  };

  const handleAddToCompare = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    navigate("/compare");
    dispatch(addToCompare(product));
  };

  return (
    <div className="relative flex flex-col max-2xl:grid max-2xl:grid-cols-[max-content_1fr] max-2xl:grid-rows-[max-content_max-content] h-full gap-8 max-md:gap-4 text-gray-800">
      <span className="text-primary-blue text-lg font-semibold absolute -top-9 right-0 px-2">
        فروش ویژه
      </span>
      <div className="self-center w-40 max-md:w-32 h-45">
        <img
          src={`${import.meta.env.VITE_API_BASE_URL}${product.images[0]}`}
          alt={product.name}
          className="w-full h-full object-cover max-2xl:border max-2xl:border-lightest-gray max-2xl:rounded-lg"
        />
      </div>
      <div className="flex-1 flex flex-col  max-2xl:justify-center">
        <h3 className="line-clamp-2 max-2xl:self-start">{product.name}</h3>

        <span className="text-sm min-h-5 text-primary-red max-2xl:hidden">
          {product.stock < 10 && `تنها ${product.stock} در انبار باقی مانده`}
        </span>

        <div className="flex items-center justify-between ">
          {discountPercent > 0 && (
            <span className="bg-primary-red px-2 py-1 text-white text-sm rounded-full">
              {discountPercent}%
            </span>
          )}

          <p className="space-x-1 mr-auto">
            <span className="text-gray-800 font-semibold text-lg">
              {priceFormatter(getFinalPrice(product))}
            </span>
            <span className="text-gray-600">تومان</span>
          </p>
        </div>

        {product.discountPrice > 0 && (
          <div className="self-end">
            {" "}
            <DiscountPrice discount={product.price} />
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 mt-auto row-start-2  col-span-2">
        <button
          type="button"
          onClick={handleDeleteItem}
          className="flex items-center justify-center text-gray-400 border border-gray-400 p-1.5 rounded-lg w-12 cursor-pointer"
        >
          <MdDeleteOutline size={22} />
        </button>

        <button
          type="button"
          className="flex items-center justify-center text-gray-400 border border-gray-400 p-1.5 rounded-lg w-12 cursor-pointer"
          onClick={handleAddToCompare}
        >
          <CompareIcon className="w-5" />
        </button>

        <button className="flex items-center justify-center gap-2 border border-primary-blue text-primary-blue w-full p-1 rounded-lg pointer-events-none max-md:text-sm max-md:py-1.5">
          <LuShoppingCart size={22} />
          <span>اضافه به سبد</span>
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;
