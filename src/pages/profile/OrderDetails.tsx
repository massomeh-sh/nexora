import { getOrderDetailsOptions } from "@/api/orderQueries";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { GoArrowRight } from "react-icons/go";
import { dateFormatter } from "@/utils/dateFormatter";
import { phoneNumberFormatter } from "@/utils/phoneNumberFormatter";
import { priceFormatter } from "@/utils/priceFormatter";
import { MdKeyboardArrowDown, MdOutlineCancel } from "react-icons/md";
import { FaCheck } from "react-icons/fa";
import { useEffect, useState } from "react";
import OrderItemCard from "@/components/order/OrderItemCard";
import DotsSpinner from "@/UI/DotsSpinner";
import OrderConfirmationModal from "@/components/order/OrderConfirmationModal";
import { STATUS_LABELS } from "@/constants/orderStatus";
import { calcOrderDiscount } from "@/utils/calcOrderDiscount";
import { toast } from "sonner";

function OrderDetailsPage() {
  const navigate = useNavigate();
  const params = useParams();
  const orderId = params.orderId ?? "";
  const { data, isLoading, isError, error } = useQuery(
    getOrderDetailsOptions(orderId),
  );
  const [showDropDown, setShowDropDown] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState("");

  const handleOpenModal = (orderItemId: string) => {
    setSelectedItemId(orderItemId);
    setOpenConfirmationModal(true);
  };

  const handleCloseModal = () => {
    setOpenConfirmationModal(false);
  };

  const orderDetails = data?.data;

  const discountPrice = calcOrderDiscount(orderDetails?.items ?? []);

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "خطا در دریافت جزعیات سفارش", {
        id: "orderDetails-error",
      });
    }
  }, [isError, error]);

  if (!orderDetails)
    return <p className="text-center">جزعیات سفارش یافت نشد!</p>;

  const hasCancelledItems = (orderDetails.cancelledItemsPrice ?? 0) > 0;

  const shownShipping =
    hasCancelledItems && orderDetails.status !== "cancelled"
      ? (orderDetails.payableShippingPrice ?? orderDetails.shippingPrice)
      : orderDetails.shippingPrice;

  return (
    <section className="-mx-6">
      <div className="flex items-center gap-3 border-b px-8 pb-6 border-light-gray">
        <button
          onClick={() => navigate(-1)}
          aria-label="بازگشت به صفحه قبل"
          className="cursor-pointer"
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
          <div className="flex flex-col gap-5 text-lg mt-5 text-gray-500">
            <div className="flex items-center gap-4 border-b border-light-gray pb-6 px-8">
              <p className="space-x-3">
                <span>کد پیگیری سفارش</span>
                <span className="text-black">
                  {orderDetails.orderNumber ?? orderDetails._id}
                </span>
              </p>

              <span>•</span>

              <button className="space-x-3">
                <span>تاریخ ثبت سفارش</span>
                <span className="text-black">
                  {dateFormatter(orderDetails.createdAt)}
                </span>
              </button>

              <span
                className={`mr-auto rounded-full px-3 py-1 text-sm ${STATUS_LABELS[orderDetails.status]?.className ?? ""}`}
              >
                {STATUS_LABELS[orderDetails.status]?.label ??
                  orderDetails.status}
              </span>
            </div>

            <div className="flex flex-col gap-4 border-b pb-6 border-light-gray px-8">
              <div className="flex items-center gap-4">
                <p className="space-x-3">
                  <span>تحویل گیرنده</span>
                  <span className="text-black">
                    {orderDetails.shippingAddress.fullName}
                  </span>
                </p>

                <span>•</span>

                <p className="space-x-3">
                  <span>شماره موبایل</span>
                  <span className="text-black">
                    {phoneNumberFormatter(
                      orderDetails.shippingAddress.receiverPhone,
                    )}
                  </span>
                </p>
              </div>

              <p className="space-x-3">
                <span>آدرس</span>
                <span className="text-black">
                  {orderDetails.shippingAddress?.address}
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-5 pb-6 border-b border-light-gray px-8">
              <div className="flex items-center gap-4">
                <p className="space-x-3">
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

                <p className="space-x-3">
                  <span>نوع پرداخت</span>
                  <span className="text-black">
                    {orderDetails.paymentMethod}
                  </span>
                </p>

                {orderDetails.status !== "pending" && (
                  <button
                    onClick={() => setShowDropDown((pre) => !pre)}
                    className="text-primary-blue mr-auto font-semibold flex items-center cursor-pointer"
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
                <div className="border border-light-gray rounded-lg p-6 grid grid-cols-[max-content_1fr_1fr] gap-8 text-gray-800">
                  {orderDetails.isPaid && (
                    <FaCheck size={25} className="text-green-400 self-center" />
                  )}
                  {!orderDetails.isPaid && (
                    <MdOutlineCancel
                      size={25}
                      className="text-primary-red self-center"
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
                  <div className="flex gap-6 self-start justify-self-end">
                    <span>{dateFormatter(orderDetails.createdAt)}</span>
                    <span>
                      {priceFormatter(orderDetails.totalPrice)} تومان{" "}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <ul className="mt-8 mx-5 border border-light-gray rounded-lg">
            {orderDetails.items.map((item) => (
              <li
                key={item._id}
                className="px-6 not-last:border-b not-last:border-light-gray pt-8"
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
