import { getOrderDetailsOptions } from "@/api/orderQueries";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { GoArrowRight } from "react-icons/go";
import { dateFormatter } from "@/utils/dateFormatter";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import { priceFormatter } from "@/utils/priceFormatter";
import { MdKeyboardArrowDown, MdOutlineCancel } from "react-icons/md";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";
import OrderItemCard from "@/components/order/OrderItemCard";
import DotsSpinner from "@/UI/DotsSpinner";
import OrderConfirmationModal from "@/components/order/OrderConfirmationModal";
import { STATUS_LABELS } from "@/constants/orderStatus";
import { calcOrderDiscount } from "@/utils/calcOrderDiscount";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

function OrderDetailsPage() {
  const navigate = useNavigate();
  const params = useParams();
  const orderId = params.orderId ?? "";
  const { data, isLoading } = useQuery(getOrderDetailsOptions(orderId));
  const [showDropDown, setShowDropDown] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState("");

  useLockBodyScroll();

  const handleOpenModal = (orderItemId: string) => {
    setSelectedItemId(orderItemId);
    setOpenConfirmationModal(true);
  };

  const handleCloseModal = () => {
    setOpenConfirmationModal(false);
  };

  const orderDetails = data?.data;

  const discountPrice = calcOrderDiscount(orderDetails?.items ?? []);

  if (!orderDetails)
    return <p className="text-center">جزعیات سفارش یافت نشد!</p>;

  const hasCancelledItems = (orderDetails.cancelledItemsPrice ?? 0) > 0;

  const shownShipping =
    hasCancelledItems && orderDetails.status !== "cancelled"
      ? (orderDetails.payableShippingPrice ?? orderDetails.shippingPrice)
      : orderDetails.shippingPrice;

  return (
    <section
      dir="ltr"
      className="h-full 2xl:-mx-6 max-2xl:overflow-y-auto scrollbar-auto max-2xl:fixed max-2xl:inset-0 max-2xl:z-[102] max-2xl:bg-white"
    >
      <div
        dir="rtl"
        className="flex items-center gap-2 border-b px-6 pb-6 border-light-gray max-2xl:pt-6"
      >
        <button
          onClick={() => navigate(-1)}
          aria-label="بازگشت به صفحه قبل"
          className="cursor-pointer 2xl:hidden"
        >
          <GoArrowRight size={25} />
        </button>
        <h1 className="text-lg font-semibold">جزعیات سفارش</h1>
      </div>
      {isLoading ? (
        <div className="mt-5">
          <DotsSpinner />
        </div>
      ) : (
        <>
          <div
            dir="rtl"
            className="flex flex-col gap-5 text-lg max-md:text-sm mt-5 text-gray-500"
          >
            <div className="flex items-center max-2xl:flex-col max-2xl:items-start gap-4 border-b border-light-gray pb-6 px-6">
              <p className="flex items-center gap-3 max-2xl:justify-between max-2xl:w-full">
                <span>کد پیگیری سفارش</span>
                <span className="text-black">
                  {orderDetails.orderNumber ?? orderDetails._id}
                </span>
              </p>

              <span className="max-2xl:hidden">•</span>

              <button className="flex items-center gap-3 max-2xl:justify-between max-2xl:w-full">
                <span>تاریخ ثبت سفارش</span>
                <span className="text-black">
                  {dateFormatter(orderDetails.createdAt)}
                </span>
              </button>

              <span
                className={`max-2xl:hidden mr-auto rounded-full px-3 py-1 text-sm ${STATUS_LABELS[orderDetails.status]?.className ?? ""}`}
              >
                {STATUS_LABELS[orderDetails.status]?.label ??
                  orderDetails.status}
              </span>
            </div>

            <div className="flex flex-col gap-4 border-b pb-6 border-light-gray px-6">
              <div className="flex items-center max-2xl:flex-col max-2xl:items-start  gap-4">
                <p className="flex items-center gap-3 max-2xl:justify-between max-2xl:w-full">
                  <span>تحویل گیرنده</span>
                  <span className="text-black">
                    {orderDetails.shippingAddress.fullName}
                  </span>
                </p>

                <span className="max-2xl:hidden">•</span>

                <p className="flex items-center gap-3 max-2xl:justify-between max-2xl:w-full">
                  <span>شماره موبایل</span>
                  <span className="text-black">
                    {phoneNumberFormatter(
                      orderDetails.shippingAddress.receiverPhone,
                    )}
                  </span>
                </p>
              </div>

              <p className="flex items-start gap-3 max-2xl:flex-col">
                <span>آدرس</span>
                <span className="text-black">
                  {orderDetails.shippingAddress?.address}
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-5 pb-6 border-b border-light-gray px-6 ">
              <div className="flex items-center max-2xl:flex-col max-2xl:items-start gap-4">
                <p className="flex items-center gap-3 max-2xl:justify-between max-2xl:w-full">
                  <span>مبلغ</span>
                  <span className="text-black">
                    {priceFormatter(orderDetails.totalPrice)} تومان{" "}
                  </span>
                </p>

                {orderDetails.status !== "cancelled" && (
                  <>
                    <span>•</span>
                    <p className="space-x-3">
                      <span>سود شما از خرید</span>
                      <span className="text-black">
                        {priceFormatter(discountPrice)} تومان{" "}
                      </span>
                    </p>
                  </>
                )}

                <p className="flex items-center gap-3 max-2xl:justify-between max-2xl:w-full">
                  <span>نوع پرداخت</span>
                  <span className="text-black">
                    {orderDetails.paymentMethod}
                  </span>
                </p>

                {orderDetails.status !== "pending" && (
                  <button
                    onClick={() => setShowDropDown((pre) => !pre)}
                    className="text-primary-blue mr-auto font-semibold flex items-center cursor-pointer max-2xl:mx-auto max-2xl:py-4"
                  >
                    <span>تاریخچه تراکنش ها </span>
                    <MdKeyboardArrowDown
                      size={23}
                      className={`transition-transform duration-300 ${showDropDown ? "rotate-180" : ""}`}
                    />
                  </button>
                )}
              </div>

              <p className="space-x-3">
                <span>هزینه ارسال (براساس حجم و وزن)</span>
                <span className="text-black">
                  {shownShipping === 0
                    ? "رایگان"
                    : `${priceFormatter(shownShipping)} تومان`}
                </span>
              </p>

              {(orderDetails.cancelledItemsPrice ?? 0) > 0 && (
                <div className="flex flex-col gap-2 rounded-lg bg-light-gray p-4">
                  <p className="space-x-3">
                    <span>مبلغ کالاهای لغوشده</span>
                    <span className="text-primary-red">
                      {priceFormatter(orderDetails.cancelledItemsPrice ?? 0)}{" "}
                      تومان
                    </span>
                  </p>
                  <p className="space-x-3">
                    <span>مبلغ قابل پرداخت</span>
                    <span className="text-black">
                      {priceFormatter(orderDetails.payablePrice ?? 0)} تومان
                    </span>
                  </p>
                </div>
              )}

              {showDropDown && (
                <div className="border border-light-gray rounded-lg p-6 grid grid-cols-[max-content_1fr_1fr] max-md:grid-cols-[max-content_1fr] gap-8 max-md:gap-4 text-gray-800">
                  {orderDetails.isPaid && (
                    <FaCheck size={25} className="text-green-400 self-center" />
                  )}
                  {!orderDetails.isPaid && (
                    <MdOutlineCancel
                      size={25}
                      className="text-primary-red self-center max-md:self-start"
                    />
                  )}
                  <div className="flex flex-col gap-1 justify-self-start">
                    <p>
                      {orderDetails.isPaid
                        ? "مبلغ کالاهای سفارش - پرداخت موفق"
                        : "مبلغ کالاهای سفارش - پرداخت ناموفق"}
                    </p>
                    <p className="space-x-3">
                      <span className="text-gray-500">درگاه</span>
                      <span>{orderDetails.paymentMethod}</span>
                    </p>
                  </div>
                  <div className="flex gap-6 self-start justify-self-end max-md:col-start-2">
                    <span>{dateFormatter(orderDetails.createdAt)}</span>
                    <span>
                      {priceFormatter(orderDetails.totalPrice)} تومان{" "}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <ul
            dir="rtl"
            className="mt-8 2xl:mx-6 2xl:border border-light-gray rounded-lg"
          >
            {orderDetails.items.map((item) => (
              <li
                key={item._id}
                className="px-6 max-2xl:px-4 2xl:not-last:border-b not-last:border-light-gray 2xl:pt-8"
              >
                <OrderItemCard
                  canCancel={item.canCancel}
                  order={item}
                  onOpenModal={handleOpenModal}
                />
              </li>
            ))}
          </ul>
          <OrderConfirmationModal
            orderId={orderId}
            itemId={selectedItemId}
            isOpen={openConfirmationModal}
            closeModal={handleCloseModal}
          />
        </>
      )}
    </section>
  );
}

export default OrderDetailsPage;
