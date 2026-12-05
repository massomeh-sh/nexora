import type { Product } from "@/types/product";
import DiscountPrice from "@/UI/DiscountPrice";
import { priceFormatter } from "@/utils/priceFormatter";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

interface ProductShelfCard {
  product: Product;
}

function ProductShelfCard({ product }: ProductShelfCard) {
  const hasDiscount = product.discountPercent > 0;

  return (
    <Link
      to={`/product/${product.name}?product_id=${product._id}`}
      className="block relative rounded-2xl border max-lg:bg-white border-lightest-gray overflow-hidden w-46 max-lg:w-42"
    >
      <span className="absolute top-1/2 right-2 bg-white border border-light-gray px-2 text-sm rounded-full flex items-center gap-1">
        <FaStar className="text-yellow-400" size={12} />
        <span>{product.rating.toFixed(1)}</span>
      </span>
      <div className="h-52 w-full">
        <img
          src={`${import.meta.env.VITE_API_BASE_URL}${product.images[0]}`}
          className="w-full h-full object-cover border-b border-lightest-gray"
        />
      </div>
      <div className="flex flex-col gap-5 px-3 pb-2">
        <p className="line-clamp-2 min-h-15 text-darkest-gray mt-3">
          {product.name}
        </p>
        <div
          className={`self-end flex items-center gap-2 ${hasDiscount ? "opacity-100" : "opacity-0"}`}
        >
          <DiscountPrice
            discount={Number(product.price)}
            className="text-dark-gray"
          />
          <span className="text-white bg-primary-red text-sm h-6 px-1.5 rounded-full">
            {product.discountPercent}%
          </span>
        </div>

        <p className="self-end -mt-6 space-x-1">
          <span className="text-lg">
            {priceFormatter(
              hasDiscount ? product.discountPrice : product.price,
            )}
          </span>
          <span className="text-sm">تومان</span>
        </p>
      </div>
    </Link>
  );
}

export default ProductShelfCard;
