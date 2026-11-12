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

  console.log(order);

  return (
    <Link
      to={`${order._id}`}
      className="flex flex-col border  border-light-gray rounded-lg p-5"
    >
      <div className="flex flex-col gap-5 border-b border-light-gray">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon size={22} className={className} />
            <p className="text-lg">{title}</p>
          </div>
          <MdKeyboardArrowLeft size={25} />
        </div>
        <div className="flex items-center gap-3 text-gray-500 text-[16px]">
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
      </div>

      <ul className="mt-5 flex gap-2 flex-wrap">
        {order.items.map((o) => (
          <li key={o._id} className="w-20 h-20">
            <img
              src={`${import.meta.env.VITE_API_BASE_URL}${o.image}`}
              className="w-full h-full object-cover border border-lightest-gray rounded-2xl shadow-raised"
            />
          </li>
        ))}
      </ul>
      {order.status === "pending" &&
        !order.isPaid &&
        order.paymentMethod === "zarinpal" && (
          <button className="self-end px-4 py-2 cursor-pointer rounded-lg text-white bg-primary-blue">
            پرداخت
          </button>
        )}
    </Link>
  );
}

export default OrderSummaryCard;
