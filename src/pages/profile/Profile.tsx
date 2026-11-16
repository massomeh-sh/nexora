import { profileGetSummaryOptions } from "@/api/profileQueries";
import DotsSpinner from "@/UI/DotsSpinner";
import { useQuery } from "@tanstack/react-query";
import { useEffect, type JSX } from "react";
import { toast } from "sonner";
import InProgressOrderIcon from "../../assets/icons/current-order.svg?react";
import DeliveredOrderIcon from "../../assets/icons/delivered-order.svg?react";
import ReturnedOrderIcon from "../../assets/icons/returned-order.svg?react";
import CancelledOrderIcon from "../../assets/icons/cancel-order.svg?react";
import type { SummaryDetails } from "@/types/profileTypes";
import { Link } from "react-router";
import { MdKeyboardArrowLeft } from "react-icons/md";

function ProfilePage(): JSX.Element {
  const { data, isLoading, isError, error } = useQuery(
    profileGetSummaryOptions(),
  );

  const summaryData = data?.summary;

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "خطا در دریافت سفارش ها", {
        id: "orderDetails-error",
      });
    }
  }, [isError, error]);

  if (isLoading) {
    return <DotsSpinner />;
  }

  const summary: SummaryDetails[] = [
    {
      id: 1,
      label: `${summaryData?.ordersInProgress} سفارش `,
      desc: "جاری",
      icon: InProgressOrderIcon,
      query: "current",
    },
    {
      id: 2,
      label: `${summaryData?.ordersDelivered} سفارش `,
      desc: "تحویل شده",
      icon: DeliveredOrderIcon,
      query: "sent",
    },
    {
      id: 3,
      label: `${summaryData?.ordersReturned} سفارش `,
      desc: "مرجوع شده",
      icon: ReturnedOrderIcon,
      query: "returned",
    },
    {
      id: 4,
      label: `${summaryData?.ordersCancelled} سفارش `,
      desc: "کنسل شده",
      icon: CancelledOrderIcon,
      query: "cancelled",
    },
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold border-b-3 border-primary-blue w-fit pb-3">
          سفارش های من
        </h1>
        <Link
          to="orders"
          type="button"
          className="flex text-primary-blue items-center justify-center gap-0.5"
        >
          <span>مشاهده همه</span>
          <MdKeyboardArrowLeft />
        </Link>
      </div>
      <ul className="flex items-center divide-x divide-light-gray">
        {summary.map((s) => {
          const Icon = s.icon;

          return (
            <li key={s.id} className="w-full [&:not(:first-child)>a]:px-10">
              <Link
                to={`orders/?activeTab=${s.query}`}
                className="block flex items-center gap-3 w-full "
              >
                <Icon />
                <p className="flex flex-col gap-1">
                  <span className="text-lg">{s.label}</span>
                  <span className="text-dark-gray text-sm">{s.desc}</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ProfilePage;
