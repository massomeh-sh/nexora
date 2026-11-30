import type { OrderData } from "@/types/order";
import { dateFormatter } from "@/utils/dateFormatter";
import { priceFormatter } from "@/utils/priceFormatter";
import type { IconType } from "react-icons/lib";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link } from "react-router";

interface OrderSummaryCardProps {
  order: OrderData;
  icon: IconType;
  title: string;
  className: string;
  discountPrice: number;
}

function OrderSummaryCard({
  order,
  icon,
  title,
  className,
  discountPrice,
}: OrderSummaryCardProps) {
  const Icon = icon;

  return (
    <Link
      dir="rtl"
      to={`${order._id}`}
      className="flex flex-col 2xl:border border-light-gray p-6 2xl:rounded-lg"
    >
      <div className="flex flex-col gap-5 2xl:border-b 2xl:border-light-gray 2xl:pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon size={22} className={`${className} max-2xl:text-dark-gray`} />
            <p className="text-lg">{title}</p>
          </div>
          <MdKeyboardArrowLeft size={25} />
        </div>
        <div className="flex items-center gap-3 text-gray-500 text-[16px] max-2xl:hidden">
          <p>{dateFormatter(order.createdAt)}</p>
          <span>&#8226;</span>
          <p className="space-x-2">
            <span>کد سفارش</span>
            <span className="text-black font-semibold">
              {order.orderNumber ?? order._id}
            </span>
          </p>
          <span>&#8226;</span>
          <p className="space-x-2">
            <span>مبلغ</span>
            <span className="text-black font-semibold">
              {priceFormatter(order.totalPrice)} تومان{" "}
            </span>
          </p>
          {discountPrice > 0 && (
            <>
              <span>&#8226;</span>
              <p className="space-x-2">
                <span>تخفیف</span>
                <span className="text-black font-semibold">
                  {priceFormatter(discountPrice)} تومان{" "}
                </span>
              </p>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 text-sm 2xl:hidden">
          <p className="space-x-2">
            <span className="text-gray-400">کد سفارش</span>
            <span>{order.orderNumber ?? order._id}</span>
          </p>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">
              {dateFormatter(order.createdAt)}
            </span>
            <span>
              {priceFormatter(!order.isPaid ? 0 : order.totalPrice)} تومان
            </span>
          </div>
        </div>
      </div>

      <ul className="mt-5 flex gap-2 flex-wrap max-2xl:gap-6">
        {order.items.map((o) => (
          <li key={o._id} className="w-20 h-20 max-2xl:w-10 max-2xl:h-10">
            <img
              src={`${import.meta.env.VITE_API_BASE_URL}${o.image}`}
              className="w-full h-full object-cover max-2xl:border-light-gray 2xl:border 2xl:border-lightest-gray 2xl:rounded-2xl 2xl:shadow-raised"
            />
          </li>
        ))}
      </ul>
      {order.status === "pending" &&
        !order.isPaid &&
        order.paymentMethod === "zarinpal" && (
          <button className="self-end px-4 py-2 cursor-pointer rounded-lg text-white bg-primary-blue max-2xl:text-sm">
            پرداخت
          </button>
        )}
    </Link>
  );
}

export default OrderSummaryCard;
