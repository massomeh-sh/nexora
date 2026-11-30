import type { OrderItem } from "@/types/order";
import { priceFormatter } from "@/utils/priceFormatter";
import { CiShop } from "react-icons/ci";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { Link } from "react-router";

interface OrderCardProps {
  order: OrderItem;
  canCancel?: boolean;
  onOpenModal: (orderItemId: string) => void;
}

function OrderItemCard({ order, onOpenModal, canCancel }: OrderCardProps) {
  const discountPrice = order.originalPrice - order.price * order.quantity;

  return (
    <div
      className={`grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-6 ${order.cancelled ? "opacity-60" : ""}`}
    >
      <Link
        to={`/product/${order.name}?product_id=${order.product}`}
        className="w-25 h-25 relative self-center"
      >
        <img
          src={`${import.meta.env.VITE_API_BASE_URL}${order.image}`}
          className="w-full h-full object-cover"
        />
        <span className="absolute -bottom-1 left-1">{order.quantity}</span>
        {order.variantId && (
          <span
            style={{ background: `${order.colorCode}` }}
            className={`absolute bottom-1 -right-1 w-2 h-2 rounded-full`}
          />
        )}
      </Link>

      <div className="flex flex-col gap-10">
        <div className="flex flex-col text-sm">
          <p className="line-clamp-2 text-lg max-md:text-[15px]">
            {order.name}
          </p>
          <p className="flex items-center gap-3 text-dark-gray mt-2">
            <VscWorkspaceTrusted />
            <span>گارانتی اصالت و سلامت فیزیکی کالا</span>
          </p>
          <p className="flex items-center gap-3 text-dark-gray">
            <CiShop />
            <span>{order.brand || "نامشخص"}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {discountPrice > 0 && (
            <p className="flex items-center gap-1 text-sm leading-none text-primary-red">
              <span className="font-semibold">
                {priceFormatter(discountPrice)} تومان
              </span>
              <span className="font-semibold">تخفیف</span>
            </p>
          )}

          <p className="space-x-0.5 text-lg">
            <span className="text-[#000047] font-semibold">
              {priceFormatter(order.price)}
            </span>
            <span className="text-sm">تومان</span>
          </p>
        </div>
      </div>

      {order.cancelled ? (
        <div className="col-span-2 2xl:border-t max-2xl:border-b border-gray-200 py-4">
          <p className="text-end text-sm text-primary-red">
            این کالا لغو شده است
          </p>
        </div>
      ) : (
        canCancel && (
          <div className="col-span-2 border-t border-gray-200 py-4">
            <div className="flex justify-end">
              <button
                onClick={() => onOpenModal(order._id ?? "")}
                className="cursor-pointer text-primary-blue"
              >
                لغو کالا یا مرسوله
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default OrderItemCard;
